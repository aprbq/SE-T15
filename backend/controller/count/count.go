package count

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
)

func GetAllCounts(c *gin.Context) {
	var counts []entity.InventoryCounts
	db := config.DB()
	results := db.Preload("ProductName").Preload("WarehouseName").Find(&counts)
	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	c.JSON(http.StatusOK, counts)

}

func GetCount(c *gin.Context) {
	ID := c.Param("id")
	var count entity.InventoryCounts
	db := config.DB()
	results := db.Preload("ProductName").Preload("WarehouseName").First(&count, ID)
	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	if count.ID == 0 {
		c.JSON(http.StatusNoContent, gin.H{})
		return
	}
	c.JSON(http.StatusOK, count)
}

func CreateCount(c *gin.Context) {
	var count entity.InventoryCounts

	if err := c.ShouldBindJSON(&count); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
		return
	}

	// เช็คว่า ProductID นี้มีใน InventoryCounts หรือยัง
	var existingCount entity.InventoryCounts
	if err := config.DB().Where("product_id = ?", count.ProductID).First(&existingCount).Error; err == nil {
		// ถ้ามีข้อมูลแล้ว หมายความว่า ProductID นี้ถูกสร้างแล้ว
		c.JSON(http.StatusConflict, gin.H{"error": "Product already exists in the inventory"})
		return
	}

	// ถ้าไม่มีข้อมูล, ให้ทำการสร้าง
	db := config.DB()
	if result := db.Create(&count); result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Count created successfully",
		"data":    count,
	})
}

func DeleteCount(c *gin.Context) {
	id := c.Param("id")
	db := config.DB()
	if tx := db.Exec("DELETE FROM inventory_counts WHERE id = ?", id); tx.RowsAffected == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "id not found"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Deleted successful"})
}

func GetAvailableProducts(c *gin.Context) {
	var products []entity.Product

	db := config.DB()

	// Query เพื่อดึงข้อมูลสินค้าเฉพาะที่ยังไม่ถูกใช้งานใน InventoryCounts
	result := db.Raw(`
        SELECT * FROM products WHERE id NOT IN (SELECT product_id FROM inventory_counts)
    `).Scan(&products)

	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, &products)
}

func UpdateCount(c *gin.Context) {
	var count entity.InventoryCounts
	CountID := c.Param("id")
	db := config.DB()
	result := db.First(&count, CountID)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "id not found"})
		return
	}
	if err := c.ShouldBindJSON(&count); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
		return
	}
	result = db.Save(&count)
	if result.Error != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Updated successful"})
}
