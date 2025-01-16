package shipment

import (
	"fmt"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"gorm.io/gorm"
)

func GetShipment(c *gin.Context) {
	var shipments []entity.Shipment
	db := config.DB()

	// ดึงข้อมูลจาก Shipment พร้อม preload ตารางที่เกี่ยวข้อง
	results := db.Preload("ShipStatus").
		Preload("Employee").
		Preload("Order").
		Find(&shipments)

	// ตรวจสอบ error
	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}

	// ส่งข้อมูลกลับในรูป JSON
	c.JSON(http.StatusOK, shipments)
}

func GetShipmentStatus(c *gin.Context) {
	db := config.DB()
	var shipStatus []entity.ShipStatus
	db.Find(&shipStatus)

	c.JSON(http.StatusOK, &shipStatus)
}

func DeleteShipmentStatusById(c *gin.Context) {
	db := config.DB()
	id := c.Param("id") // รับ ID จาก URL Parameters

	// ตรวจสอบว่า ShipmentStatus มีอยู่จริงหรือไม่
	var shipStatus entity.ShipStatus
	if err := db.First(&shipStatus, id).Error; err != nil {
		// ถ้าไม่เจอ ให้ส่งสถานะ 404 และข้อความแสดงข้อผิดพลาดกลับไป
		c.JSON(http.StatusNotFound, gin.H{"error": "ShipmentStatus not found"})
		return
	}

	// ลบ ShipmentStatus แบบ Hard Delete
	if err := db.Unscoped().Delete(&shipStatus).Error; err != nil {
		// ถ้ามีข้อผิดพลาดระหว่างการลบ ส่งสถานะ 500 และข้อความแสดงข้อผิดพลาดกลับไป
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete ShipmentStatus"})
		return
	}

	// ส่งข้อความสำเร็จกลับไป
	c.JSON(http.StatusOK, gin.H{"message": "ShipmentStatus permanently deleted"})
}

func GetOrdersWithStatusAndNoShipment(c *gin.Context) {
	var orders []entity.Order
	db := config.DB()

	// ดึงข้อมูลตามเงื่อนไข OrderStatusID = 3 และ ShipmentID = NULL
	results := db.Session(&gorm.Session{NewDB: true}).
		Where("order_status_id = ? AND shipment_id IS NULL", 3).
		Preload("OrderItem").
		Preload("OrderStatus").
		Preload("Employee").
		Preload("Shipment").
		Preload("Customer").
		Find(&orders)

	// ตรวจสอบ error
	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}

	// ส่งข้อมูลกลับในรูปแบบ JSON
	c.JSON(http.StatusOK, orders)
}

func GetOrderByShipmentId(c *gin.Context) {
	var orders []entity.Order

	// รับค่า shipment_id จาก URL parameter
	shipmentID := c.Param("id")
	if shipmentID == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Shipment ID is required"})
		return
	}

	// เชื่อมต่อฐานข้อมูล
	db := config.DB()

	// ดึงข้อมูล Order ที่มี ShipmentID ตรงกับ shipment_id ที่รับมา พร้อมข้อมูลที่เกี่ยวข้อง
	result := db.Preload("OrderItem").Preload("OrderStatus").Preload("Employee").
		Preload("Shipment").Preload("Customer").Where("shipment_id = ?", shipmentID).Find(&orders)

	// ถ้ามี error หรือไม่พบข้อมูล
	if result.Error != nil || len(orders) == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Orders not found for the given shipment ID", "message": result.Error.Error()})
		return
	}

	// ส่งข้อมูลกลับในรูปแบบ JSON
	c.JSON(http.StatusOK, gin.H{"orders": orders})
}

func CreateShipment(c *gin.Context) {
	var shipment entity.Shipment

	// Bind JSON request body to shipment struct
	if err := c.ShouldBindJSON(&shipment); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// ตรวจสอบว่า DeliveryDate ถูกส่งมาหรือไม่ หากไม่ส่งมา ให้เป็น NULL
	shipment.DeliveryDate = time.Time{} // Set to NULL (zero value for time.Time)

	// Validate the data (ตัวอย่าง: ตรวจสอบว่า Number และ Quantity ถูกต้อง)
	if shipment.Number == "" || shipment.Quantity <= 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid shipment data"})
		return
	}

	// Begin a transaction
	db := config.DB()

	// Save the shipment
	if err := db.Create(&shipment).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create shipment", "details": err.Error()})
		return
	}

	//Update orders' shipment ID (assuming orders are part of the shipment)
	for _, order := range shipment.Order {
		order.ShipmentID = &shipment.ID
		if err := db.Save(&order).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to associate orders with shipment", "details": err.Error()})
			return
		}
	}

	// Return the created shipment with the associated orders
	c.JSON(http.StatusOK, gin.H{"shipment": shipment})
}

func GetLatestShipment(c *gin.Context) {
	db := config.DB()

	// ดึงข้อมูล Shipment ล่าสุด โดยเรียงจากมากไปน้อยตามเวลาการสร้าง (created_at)
	var shipment entity.Shipment
	if err := db.Unscoped().Order("created_at desc").First(&shipment).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Shipment not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Latest shipment retrieved successfully",
		"data":    shipment,
	})
}

func UpdateShipmentStatus(c *gin.Context) {
	shipmentID := c.Param("id") // ดึง OrderID จาก URL parameter

	// Struct สำหรับรับข้อมูล JSON
	var input entity.Shipment // ใช้โครงสร้างเดียวกับ Order
	fmt.Println("input backend:", input)
	// ตรวจสอบว่าข้อมูล JSON ที่ส่งมาถูกต้องหรือไม่
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// เชื่อมต่อกับฐานข้อมูล
	db := config.DB()

	// ค้นหา Order ตาม OrderID
	var shipment entity.Shipment
	if err := db.Where("id = ?", shipmentID).First(&shipment).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Shipment not found"})
		return
	}

	if input.ShipStatusID == 3 {
		shipment.DeliveryDate = time.Now()
	}
	// Log ข้อมูลที่ได้จากฐานข้อมูล
	fmt.Println("Found Shipment:", shipment)

	// อัปเดตสถานะของ Order
	shipment.ShipStatusID = input.ShipStatusID
	if err := db.Save(&shipment).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update shipment status"})
		return
	}

	// Log ข้อมูลหลังจากที่ได้ทำการอัปเดต
	fmt.Println("Updated Shipment:", shipment)

	c.JSON(http.StatusOK, gin.H{
		"message":      "Shipment status updated successfully",
		"order_id":     shipment.ID,
		"order_status": shipment.ShipStatusID,
	})
}

func DeleteShipment(c *gin.Context) {
	// Get shipment ID from the URL
	shipmentID := c.Param("id")

	db := config.DB()

	// Check if shipment exists
	var shipment entity.Shipment
	if err := db.First(&shipment, shipmentID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "shipment not found"})
		return
	}

	// Set shipment_id to NULL in orders linked to this shipment
	if err := db.Model(&entity.Order{}).Where("shipment_id = ?", shipmentID).Update("shipment_id", nil).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to update orders"})
		return
	}

	// Delete the shipment
	if err := db.Delete(&shipment).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to delete shipment"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Shipment deleted successfully"})
}

func CountShipmentByStatus(c *gin.Context) {
	type StatusCount struct {
		ShipStatusID uint  `json:"ship_status_id"` // ID ของสถานะ
		Count        int64 `json:"count"`          // จำนวน Shipment ในสถานะนั้น
	}

	var statusCounts []StatusCount
	db := config.DB() // ดึงการตั้งค่า DB จาก config

	// Query สำหรับนับ Shipment ตามสถานะ
	if err := db.Table("shipments").
		Select("ship_status_id, COUNT(*) as count").
		Group("ship_status_id").
		Scan(&statusCounts).Error; err != nil {
		// ส่ง error ถ้าการ Query ล้มเหลว
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// ส่งข้อมูลในรูปแบบ JSON
	c.JSON(http.StatusOK, gin.H{"data": statusCounts})
}
