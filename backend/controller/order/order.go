package order

import (
	"fmt"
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

	// พิมพ์ข้อมูลที่ได้รับจาก request เพื่อดูว่าเป็นอะไร
	fmt.Printf("Received Order: %+v\n", order)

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
		Price:         order.Price, // ใช้ราคาจากที่คำนวณแล้วใน Frontend
		OrderStatusID: 1,           // ค่าเริ่มต้น pending
		EmployeeID:    order.EmployeeID,
		CustomerID:    order.CustomerID,
	}

	// บันทึก Order
	if err := db.Create(&newOrder).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	// บันทึก OrderItem ที่เกี่ยวข้องทั้งหมด
	for _, item := range order.OrderItem { // ใช้ OrderItem จาก Payload
		item.OrderID = newOrder.ID // เชื่อมโยงกับ OrderID ที่สร้างใหม่
		if err := db.Create(&item).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
	}

	newBill := entity.Bill{
		Amount:     order.Price, // ใช้จำนวนเงินที่คำนวณจาก OrderItem
		OrderID:    newOrder.ID,
		CustomerID: order.CustomerID,
	}

	// บันทึก Bill
	if err := db.Create(&newBill).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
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

func GetLatestOrder(c *gin.Context) {
	db := config.DB()

	// ดึงข้อมูล Order ล่าสุด โดยเรียงจากมากไปน้อยตามเวลาการสร้าง (created_at)
	var order entity.Order
	if err := db.Order("created_at desc").First(&order).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Order not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Latest order retrieved successfully",
		"data":    order,
	})
}

func DeleteOrderItem(OrderID uint) error {
	db := config.DB()

	if err := db.Where("order_id = ?", OrderID).Delete(&entity.OrderItem{}).Error; err != nil {
		return err
	}

	return nil
}

func DeleteBill(OrderID uint) error {
	db := config.DB()

	if err := db.Where("order_id = ?", OrderID).Delete(&entity.Bill{}).Error; err != nil {
		return err
	}

	return nil
}

func DeleteOrderByID(c *gin.Context) {
	var order entity.Order
	orderID := c.Param("id")

	// ค้นหาข้อมูล
	db := config.DB()
	db.First(&order, orderID)
	if order.ID == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "order not found"})
		return
	}

	// ลบ order_id ที่เกี่ยวข้องใน orderitem
	if err := DeleteOrderItem(order.ID); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to delete orderitem"})
		return
	}
	// ลบ order_id ที่เกี่ยวข้องใน bill
	if err := DeleteBill(order.ID); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to delete bill"})
		return
	}

	// ลบ order
	if err := db.Delete(&order).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Order deleted successfully"})
}

type UpdateOrderItemRequest struct {
	OrderID    uint `json:"order_id"`
	OrderItems []struct {
		ProductID uint    `json:"product_id"`
		Quantity  int     `json:"quantity"`
		Price     float64 `json:"price"`
	} `json:"order_items"`
}

// UpdateOrderItems อัปเดตข้อมูลในตาราง orderitem
func UpdateOrderItems(c *gin.Context) {
	var req UpdateOrderItemRequest

	// ตรวจสอบและแปลง JSON
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request payload", "details": err.Error()})
		return
	}

	// ตรวจสอบว่า order_id ถูกส่งมา
	if req.OrderID == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Order ID is required"})
		return
	}

	// เริ่ม Transaction โดยใช้ db จาก config
	db := config.DB()
	tx := db.Begin()

	// วนลูปเพื่ออัปเดต orderitem
	for _, item := range req.OrderItems {
		// ค้นหา orderitem ที่ต้องการอัปเดต
		var orderItem entity.OrderItem
		if err := tx.Where("order_id = ? AND product_id = ?", req.OrderID, item.ProductID).First(&orderItem).Error; err != nil {
			tx.Rollback()
			c.JSON(http.StatusNotFound, gin.H{
				"error":      "Order item not found",
				"product_id": item.ProductID,
			})
			return
		}

		// อัปเดตข้อมูล
		orderItem.Quantity = item.Quantity
		orderItem.Price = float32(item.Price)

		// บันทึกข้อมูลลงฐานข้อมูล
		if err := tx.Save(&orderItem).Error; err != nil {
			tx.Rollback()
			c.JSON(http.StatusInternalServerError, gin.H{
				"error":      "Failed to update order item",
				"product_id": item.ProductID,
			})
			return
		}
	}

	// Commit Transaction เมื่ออัปเดตสำเร็จ
	if err := tx.Commit().Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to commit transaction"})
		return
	}

	// ส่งข้อมูลกลับเมื่ออัปเดตสำเร็จ
	c.JSON(http.StatusOK, gin.H{"message": "Order items updated successfully"})
}

func UpdateOrderitemByOrderId(c *gin.Context) {
	orderID := c.Param("id") // ดึง OrderID จาก URL parameter

	var input struct {
		OrderItem []entity.OrderItem `json:"OrderItem"`
	} // ใช้ struct สำหรับรับข้อมูลจาก JSON

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	db := config.DB()
	totalPrice := float32(0)
	// อัปเดตข้อมูลทีละรายการ
	for _, item := range input.OrderItem {
		var orderItem entity.OrderItem

		// ตรวจสอบว่า OrderItem มีอยู่ในฐานข้อมูล
		if err := db.Where("order_id = ? AND product_id = ?", orderID, item.ProductID).First(&orderItem).Error; err != nil {
			c.JSON(http.StatusNotFound, gin.H{"error": "OrderItem not found for ProductID " + fmt.Sprint(item.ProductID)})
			return
		}

		// อัปเดตฟิลด์
		orderItem.Price = item.Price
		orderItem.Quantity = item.Quantity
		totalPrice += item.Price
		// บันทึกข้อมูล
		if err := db.Save(&orderItem).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update OrderItem for ProductID " + fmt.Sprint(item.ProductID)})
			return
		}
	}

	// คำนวณราคารวมใหม่ของ Order
	var order entity.Order
	if err := db.Preload("OrderItem").Where("id = ?", orderID).First(&order).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Order not found"})
		return
	}

	// อัปเดตราคารวมในตาราง Order
	order.Price = totalPrice
	if err := db.Save(&order).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update order price"})
		return
	}

	// อัปเดตหรือสร้าง Bill
	var bill entity.Bill
	if err := db.Where("order_id = ?", orderID).First(&bill).Error; err != nil {
		// หากไม่มี Bill ให้สร้างใหม่
		bill = entity.Bill{
			Amount:     totalPrice,
			OrderID:    order.ID,
			CustomerID: order.CustomerID,
		}
		if err := db.Create(&bill).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create bill"})
			return
		}
	} else {
		// หากมี Bill แล้ว ให้แก้ไข
		bill.Amount = totalPrice
		if err := db.Save(&bill).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update bill"})
			return
		}
	}

	c.JSON(http.StatusOK, gin.H{
		"message":     "Order items, total price, and bill updated successfully",
		"order_id":    order.ID,
		"total_price": totalPrice,
		"bill_id":     bill.ID,
		"bill_amount": bill.Amount,
	})
}

func UpdateOrder(c *gin.Context) {
	var Order entity.Order
	OrderID := c.Param("id")
	db := config.DB()

	result := db.First(&Order, OrderID)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "id not found"})
		return
	}
	if err := c.ShouldBindJSON(&Order); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
		return
	}
	result = db.Save(&Order)
	if result.Error != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Updated successful"})
}

func UpdateOrderStatus(c *gin.Context) {
	orderID := c.Param("id") // ดึง OrderID จาก URL parameter

	// Struct สำหรับรับข้อมูล JSON
	var input struct {
		OrderStatusID uint `json:"order_status_id" binding:"required"` // รับค่า status ใหม่
	}

	// ตรวจสอบว่าข้อมูล JSON ที่ส่งมาถูกต้องหรือไม่
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// เชื่อมต่อกับฐานข้อมูล
	db := config.DB()

	// ค้นหา Order ตาม OrderID
	var order entity.Order
	if err := db.Where("id = ?", orderID).First(&order).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Order not found"})
		return
	}

	// อัปเดตสถานะของ Order
	order.OrderStatusID = input.OrderStatusID
	if err := db.Save(&order).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update order status"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message":      "Order status updated successfully",
		"order_id":     order.ID,
		"order_status": order.OrderStatusID,
	})
}
