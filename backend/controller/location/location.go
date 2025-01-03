package location

import (
	"net/http"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetAllLocation(c *gin.Context) {
	var location []entity.Location
	db := config.DB()
	results := db.Preload("LocationStatus").Preload("Zone").Preload("Warehouses").Preload("ProductLocation.Product").Find(&location)

	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	c.JSON(http.StatusOK, location)
}

func GetLocation(c *gin.Context) {
	ID := c.Param("id")
	var location entity.Location
	db := config.DB()
	results := db.Preload("LocationStatus").Preload("Zone").Preload("Warehouses").Preload("ProductLocation.Product").First(&location, ID)

	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	if location.ID == 0 {
		c.JSON(http.StatusNoContent, gin.H{})
		return
	}
	c.JSON(http.StatusOK, location)
}

func CreateLocation(c *gin.Context) {
	var location entity.Location

	if err := c.ShouldBindJSON(&location); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	db := config.DB()

	var zone entity.Zone
	if err := db.First(&zone, location.ZoneID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "zone not found"})
		return
	}

	var status entity.LocationStatus
	if err := db.First(&status, location.LocationStatusID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "status not found"})
		return
	}

	var warehouses entity.Warehouses
	if err := db.First(&warehouses, location.WarehousesID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "warehouse not found"})
		return
	}

	var employee entity.Employee
	if err := db.First(&employee, location.EmployeeID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "employee not found"})
		return
	}

	newLocation := entity.Location{
		Shelf:            location.Shelf,
		Block:            location.Block,
		ZoneID:           location.ZoneID,
		Zone:             zone,
		WarehousesID:     location.WarehousesID,
		Warehouses:       warehouses,
		LocationStatusID: location.LocationStatusID,
		LocationStatus:   status,
		EmployeeID: 	  location.EmployeeID,
		Employee:   	  employee,
	}

	if err := db.Create(&newLocation).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Created success", "data": newLocation.ID})
}

func UpdateLocation(c *gin.Context) {
    var Location entity.Location
    LocationID := c.Param("id")
    db := config.DB()

    result := db.First(&Location, LocationID)
    if result.Error != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "id not found"})
        return
    }
    if err := c.ShouldBindJSON(&Location); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
        return
    }
    result = db.Save(&Location)
    if result.Error != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request"})
        return
    }
    c.JSON(http.StatusOK, gin.H{"message": "Updated successful"})
}

func DeleteFK(promotionID uint) error {
	db := config.DB()
	
	if err := db.Where("location_id = ?", promotionID).Delete(&entity.ProductLocation{}).Error; err != nil {
		return err
	}

	return nil
}

func DeleteLocation(c *gin.Context) {
    var location entity.Location
	locationID := c.Param("id")

	// ค้นหาข้อมูล
	db := config.DB()
	db.First(&location, locationID)
	if location.ID == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "location not found"})
		return
	}

	// ลบเงื่อนไขที่เกี่ยวข้อง
	if err := DeleteFK(location.ID); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to delete product location"})
		return
	}

	// ลบ location
	if err := db.Delete(&location).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Location deleted successfully"})
}