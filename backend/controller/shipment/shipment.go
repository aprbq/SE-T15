package shipment

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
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
