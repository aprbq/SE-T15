package supplier

import (
	"net/http"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetAllSupplier(c *gin.Context) {
	var supplier []entity.Supplier
	db := config.DB()

	db.Find(&supplier)
	c.JSON(http.StatusOK, supplier)
}

func GetSupplier(c *gin.Context) {
	ID := c.Param("id")
	var supplier entity.Supplier
	db := config.DB()
	results := db.First(&supplier, ID)

	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	if supplier.ID == 0 {
		c.JSON(http.StatusNoContent, gin.H{})
		return
	}
	c.JSON(http.StatusOK, supplier)
}

func CreateSupplier(c *gin.Context) {
	var supplier entity.Supplier

	if err := c.ShouldBindJSON(&supplier); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	db := config.DB()

	var employee entity.Employee
	if err := db.First(&employee, supplier.EmployeeID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "employee not found"})
		return
	}

	newSupplier := entity.Supplier{

		SupplierName:		supplier.SupplierName,
		ContactName:		supplier.ContactName,
		SupplierAddress:	supplier.SupplierAddress,
		SupplierTel:		supplier.SupplierTel,
		SupplierEmail:		supplier.SupplierEmail,
		EmployeeID: 	  	supplier.EmployeeID,
		Employee:   	  	employee,
	}

	if err := db.Create(&newSupplier).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Created success", "data": newSupplier.ID})
}

func UpdateSupplier(c *gin.Context) {
    var supplier entity.Supplier
    supplierID := c.Param("id")
    db := config.DB()

    result := db.First(&supplier, supplierID)
    if result.Error != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "id not found"})
        return
    }
    if err := c.ShouldBindJSON(&supplier); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
        return
    }
    result = db.Save(&supplier)
    if result.Error != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request"})
        return
    }
    c.JSON(http.StatusOK, gin.H{"message": "Updated successful"})
}

func DeleteSupplier(c *gin.Context) {
    var supplier entity.Supplier
	supplierID := c.Param("id")

	// ค้นหาข้อมูล
	db := config.DB()
	db.First(&supplier, supplierID)
	if supplier.ID == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "supplier not found"})
		return
	}

	// ลบ location
	if err := db.Delete(&supplier).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Supplier deleted successfully"})
}