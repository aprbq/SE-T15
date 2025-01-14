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

func CreateShipment(c *gin.Context) {
	var shipment entity.Shipment

	// Bind JSON request body to shipment struct
	if err := c.ShouldBindJSON(&shipment); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// ตรวจสอบว่า DeliveryDate ถูกส่งมาหรือไม่ หากไม่ส่งมา ให้เป็น NULL
	if shipment.DeliveryDate.IsZero() {
		shipment.DeliveryDate = time.Time{} // Set to NULL (zero value for time.Time)
	}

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
	if err := db.Order("created_at desc").First(&shipment).Error; err != nil {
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

	// ตรวจสอบว่าข้อมูล JSON ที่ส่งมาถูกต้องหรือไม่
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// Log ข้อมูลที่รับมาจาก client
	fmt.Println("Received input:", input)

	// เชื่อมต่อกับฐานข้อมูล
	db := config.DB()

	// ค้นหา Order ตาม OrderID
	var shipment entity.Shipment
	if err := db.Where("id = ?", shipmentID).First(&shipment).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Shipment not found"})
		return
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
