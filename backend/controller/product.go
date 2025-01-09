package controller

import (
	"net/http"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetProduct(c *gin.Context) {
	var product []entity.Product

	db := config.DB()
	result := db.Find(&product)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, &product)
}

// func CreateProduct(c *gin.Context) {
// 	var product entity.Product

// 	// bind เข้าตัวแปร product
// 	if err := c.ShouldBindJSON(&product); err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
// 		return
// 	}

// 	db := config.DB()

// 	// ตรวจสอบว่า CategoryID มีอยู่ในฐานข้อมูลหรือไม่
// 	var category entity.Category
// 	if err := db.First(&category, product.CategoryID).Error; err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{"error": "Category not found"})
// 		return
// 	}

// 	// ตรวจสอบว่า EmployeeID มีอยู่ในฐานข้อมูลหรือไม่
// 	// var employee entity.Employee
// 	// if err := db.First(&employee, product.EmployeeID).Error; err != nil {
// 	// 	c.JSON(http.StatusBadRequest, gin.H{"error": "Employee not found"})
// 	// 	return
// 	// }

// 	// ตรวจสอบว่า SellerID มีอยู่ในฐานข้อมูลหรือไม่ (ถ้าต้องการใช้ Seller)
// 	/*var seller entity.Seller
// 	if err := db.First(&seller, product.SellerID).Error; err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{"error": "Seller not found"})
// 		return
// 	}*/

// 	// สร้าง Product พร้อมกับข้อมูล Employee และ Category
// 	p := entity.Product{
// 		ProductName:  product.ProductName,
// 		ProductPrice: product.ProductPrice,
// 		CategoryID:   product.CategoryID,
// 		//EmployeeID:   product.EmployeeID,
// 		//SellerID:     seller.ID, // ถ้าใช้ SellerID
// 	}

// 	// บันทึก Product
// 	if err := db.Create(&p).Error; err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
// 		return
// 	}

// 	// ส่ง Response กลับไปที่ Frontend
// 	c.JSON(http.StatusCreated, gin.H{"message": "Created success", "data": p})
// }

func CreateProduct(c *gin.Context) {
	var product entity.Product

	// bind เข้าตัวแปร product
	if err := c.ShouldBindJSON(&product); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// เชื่อมต่อกับฐานข้อมูลผ่าน config.DB()
	db := config.DB() // ตรวจสอบให้แน่ใจว่าฟังก์ชัน config.DB() เชื่อมต่อกับฐานข้อมูลได้

	// ตรวจสอบว่า CategoryID มีอยู่ในฐานข้อมูลหรือไม่
	if product.CategoryID == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid category ID"})
		return
	}

	var category entity.Category
	if err := db.First(&category, product.CategoryID).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Category not found"})
		return
	}

	if product.SupplierID == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid Supplier ID"})
		return
	}

	var supplier entity.Supplier
	if err := db.First(&supplier, product.SupplierID).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Supplier not found"})
		return
	}

	if product.EmployeeID == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid Employee ID"})
		return
	}

	var employee entity.Employee
	if err := db.First(&employee, product.EmployeeID).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Employee not found"})
		return
	}

	


	// สร้าง Product
	p := entity.Product{
		ProductName:  product.ProductName,
		ProductPrice: product.ProductPrice,
		CategoryID:   product.CategoryID,
		EmployeeID: product.EmployeeID,
		SupplierID: product.SupplierID,
	}

	// บันทึก Product ลงในฐานข้อมูล
	if err := db.Create(&p).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Created success", "data": p})
}


// func DeleteProduct(c *gin.Context) { //ลบข้อมูลตาม id
// 	id := c.Param("id")
// 	db := config.DB()
// 	if tx := db.Exec("DELETE FROM products WHERE id = ?", id); tx.RowsAffected == 0 {
// 		c.JSON(http.StatusBadRequest, gin.H{"error": "id not found"})
// 		return
// 	}
// 	c.JSON(http.StatusOK, gin.H{"message": "Deleted successful"})
// }

func DeleteAllProducts(c *gin.Context) {
	db := config.DB()

	// ลบข้อมูลทั้งหมดในตาราง Product
	if err := db.Exec("DELETE FROM products").Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "All products deleted successfully"})
}