package location

import (
	"net/http"
	
	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetAllProductLocation(c *gin.Context) {
	var ProductLocation []entity.ProductLocation
	db := config.DB()
	results := db.Preload("Location").Preload("Product").Find(&ProductLocation)

	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	c.JSON(http.StatusOK, ProductLocation)
}

func GetProductLocation(c *gin.Context) {
	ID := c.Param("id")
	var ProductLocation entity.ProductLocation
	db := config.DB()
	results := db.Preload("Location").Preload("Product").First(&ProductLocation, ID)

	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	if ProductLocation.ID == 0 {
		c.JSON(http.StatusNoContent, gin.H{})
		return
	}
	c.JSON(http.StatusOK, ProductLocation)
}

func GetProductLocationByLocationId(c *gin.Context) {
	locationID := c.Param("id")  // ดึง LocationID จาก URL parameter
	var productLocation entity.ProductLocation  // ใช้ entity แทน models
	db := config.DB()
	// ค้นหาข้อมูลจากฐานข้อมูลที่มี LocationID ตรงกัน
	if err := db.Where("location_id = ?", locationID).First(&productLocation).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ProductLocation not found"})
		return
	}
	// ส่งข้อมูลกลับ
	c.JSON(http.StatusOK, productLocation)
}

func GetProductLocationByProductId(c *gin.Context) {
    productID := c.Param("id")  // ดึง ProductID จาก URL parameter
    var productLocation entity.ProductLocation  // ใช้ entity แทน models
    db := config.DB()

    // ค้นหาข้อมูลจากฐานข้อมูลที่มี ProductID ตรงกัน
    if err := db.Where("product_id = ?", productID).First(&productLocation).Error; err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "ProductLocation not found"})
        return
    }

    // ส่งข้อมูลกลับ
    c.JSON(http.StatusOK, productLocation)
}

func CreateProductLocation(c *gin.Context) {
	var ProductLocation entity.ProductLocation

	if err := c.ShouldBindJSON(&ProductLocation); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	db := config.DB()



	var product entity.Product
	if err := db.First(&product, ProductLocation.ProductID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "product not found"})
		return
	}

	var location entity.Location
	if err := db.First(&location, ProductLocation.LocationID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "location not found"})
		return
	}

	newProductLocation := entity.ProductLocation{
		Quantity:           ProductLocation.Quantity,
		ProductID: 			ProductLocation.ProductID,
		Product:   			product,
		LocationID: 	  	ProductLocation.LocationID,
		Location:   	  	location,
	}

	if err := db.Create(&newProductLocation).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Created success", "data": newProductLocation.ID})
}

func UpdateProductLocation(c *gin.Context) {
    var ProductLocation entity.ProductLocation
    ProductLocationID := c.Param("id")
    db := config.DB()

    result := db.First(&ProductLocation, ProductLocationID)
    if result.Error != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "id not found"})
        return
    }
    if err := c.ShouldBindJSON(&ProductLocation); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
        return
    }
    result = db.Save(&ProductLocation)
    if result.Error != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request"})
        return
    }
    c.JSON(http.StatusOK, gin.H{"message": "Updated successful"})
}

func UpdateProductLocationByLocationId(c *gin.Context) {
    locationID := c.Param("id") // ดึง LocationID จาก URL parameter

    var input entity.ProductLocation // ตัวแปรสำหรับรับค่าจาก request
    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
        return
    }

    db := config.DB()

    var productLocation entity.ProductLocation
    // ค้นหา ProductLocation ที่มี LocationID ตรงกัน
    if err := db.Where("location_id = ?", locationID).First(&productLocation).Error; err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "ProductLocation not found"})
        return
    }

    // อัปเดตฟิลด์ใน productLocation ด้วยค่าจาก input
    productLocation.ProductID = input.ProductID
    productLocation.Quantity = input.Quantity

    // บันทึกข้อมูลลงฐานข้อมูล
    if err := db.Save(&productLocation).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update ProductLocation"})
        return
    }

    // ส่งข้อมูลที่อัปเดตกลับไป
    c.JSON(http.StatusOK, gin.H{"message": "ProductLocation updated successfully", "data": productLocation})
}

func DeleteProductLocationByLocationId(c *gin.Context) {
    locationID := c.Param("id") // ดึง LocationID จาก URL parameter

    var productLocation entity.ProductLocation

    db := config.DB()

    // ค้นหา ProductLocation ที่มี LocationID ตรงกัน
    if err := db.Where("location_id = ?", locationID).First(&productLocation).Error; err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "ProductLocation not found"})
        return
    }

    // ลบ ProductLocation
    if err := db.Delete(&productLocation).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete ProductLocation"})
        return
    }

    c.JSON(http.StatusOK, gin.H{"message": "ProductLocation deleted successfully"})
}
