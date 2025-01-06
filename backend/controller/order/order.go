package order

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
)

func GetOrder(c *gin.Context) {
	var orders []entity.Order
	db := config.DB()

	// ดึงข้อมูล
	results := db.Preload("OrderItem").
		Preload("OrderStatus").
		Preload("Employee").
		Preload("Shipment").
		Preload("Customer").Find(&orders)

	// ถ้ามี error
	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, orders)
}

func GetProduct(c *gin.Context) {
	var products []entity.Product
	db := config.DB()

	// ดึงข้อมูล Product พร้อมกับข้อมูลที่เกี่ยวข้อง
	results := db.Preload("Category").
		Preload("Employee").
		Preload("Supplier").
		Find(&products)

	// ถ้ามี error
	if results.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": results.Error.Error(),
		})
		return
	}

	// ส่งข้อมูล Product กลับไปในรูป JSON
	c.JSON(http.StatusOK, products)
}

func GetCustomers(c *gin.Context) {

	var customer []entity.Customer
	db := config.DB()

	results := db.Preload("Gender").Find(&customer)
	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	c.JSON(http.StatusOK, customer)

}
func GetOrderById(c *gin.Context) {
	var order entity.Order
	id := c.Param("id") // ดึงค่า ID จาก URL parameter
	db := config.DB()   // เรียกใช้ฐานข้อมูล

	// ใช้ Preload ดึงข้อมูล
	result := db.Preload("OrderItem").Preload("OrderStatus").Preload("Employee").
		Preload("Shipment").Preload("Customer").First(&order, id)

	// ถ้ามี error
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, order)
}

func CreateOrder(c *gin.Context) {
	var order entity.Order

	// ตรวจสอบข้อมูลจาก JSON Payload
	if err := c.ShouldBindJSON(&order); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	db := config.DB()

	// ตรวจสอบว่ามี Employee ที่ใช้ได้หรือไม่
	var employee entity.Employee
	db.First(&employee, order.EmployeeID)
	if employee.ID == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Employee not found"})
		return
	}

	// ตรวจสอบว่ามี Customer ที่ใช้ได้หรือไม่
	var customer entity.Customer
	db.First(&customer, order.CustomerID)
	if customer.ID == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Customer not found"})
		return
	}

	// สร้าง Order
	newOrder := entity.Order{
		Number:        order.Number,
		Price:         order.Price,
		OrderStatusID: 1, // ค่าเริ่มต้น pending ไม่มี shipment id เพราะว่า ตอนสร้างจะยังไม่รู้ว่าต้องจัดส่งโดยการส่งครั้งไหน
		EmployeeID:    order.EmployeeID,
		CustomerID:    order.CustomerID,
	}

	// บันทึก Order
	if err := db.Create(&newOrder).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	// บันทึก OrderItem ที่เกี่ยวข้องทั้งหมด
	for _, item := range order.OrderItem {
		item.OrderID = newOrder.ID // เชื่อมโยง OrderID ให้กับ OrderItem
		if err := db.Create(&item).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Order created successfully",
		"data":    newOrder,
	})
}

func UpdateOrderShipment(c *gin.Context) {
	orderID := c.Param("id")
	var order entity.Order

	db := config.DB()

	// ตรวจสอบการค้นหาข้อมูล Order ตาม ID
	if err := db.First(&order, orderID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Order not found"})
		return
	}

	// ตรวจสอบข้อมูล ShipmentID ที่ได้รับมา
	var shipment entity.Shipment
	if err := db.First(&shipment, order.ShipmentID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Shipment not found"})
		return
	}

	// อัพเดต ShipmentID
	order.ShipmentID = shipment.ID
	if err := db.Save(&order).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Shipment updated successfully", "data": order})
}

func GetOrderStatus(c *gin.Context) {
	db := config.DB()
	var orderStatus []entity.OrderStatus
	db.Find(&orderStatus)

	c.JSON(http.StatusOK, &orderStatus)
}
