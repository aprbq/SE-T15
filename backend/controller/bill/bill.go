package bill

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
)

func GetBillByOrderID(c *gin.Context) {
	var bill entity.Bill
	db := config.DB()
	orderID := c.Param("id")

	// ดึงข้อมูล Bill โดยมีการ Preload ข้อมูลที่เกี่ยวข้องกับ Employee และ Customer
	if err := db.Preload("Order.Employee").Preload("Customer").First(&bill, "order_id = ?", orderID).Error; err != nil {
		log.Println("Error:", err)
		c.JSON(http.StatusNotFound, gin.H{"error": "Bill not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"bill":     bill,
		"employee": bill.Order.Employee,
		"customer": bill.Customer,
	})
}
