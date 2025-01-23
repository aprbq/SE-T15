package controller

import (
	"net/http"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetProduct(c *gin.Context) {
	var products []entity.Product

	// ใช้ Preload เพื่อดึงข้อมูล Supplier ที่เชื่อมโยงกับ Product
	db := config.DB()
	result := db.Preload("Supplier").Find(&products) // Preload("Supplier") จะดึงข้อมูล Supplier ที่เชื่อมโยงกับ Product ออกมา
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	// ส่งผลลัพธ์กลับไปยัง client
	c.JSON(http.StatusOK, &products)
}

func GetProductByID(c *gin.Context) {
	ID := c.Param("id")
	var product entity.Product
	db := config.DB()
	results := db.First(&product, ID)

	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	if product.ID == 0 {
		c.JSON(http.StatusNoContent, gin.H{})
		return
	}
	c.JSON(http.StatusOK, product)
}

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


func DeleteProduct(c *gin.Context) { //ลบข้อมูลตาม id
	id := c.Param("id")
	db := config.DB()
	if tx := db.Exec("DELETE FROM products WHERE id = ?", id); tx.RowsAffected == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "id not found"})
		return
	}

	if tx := db.Exec("DELETE FROM inventory_counts WHERE product_id = ?", id); tx.RowsAffected == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "id not found56566"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Deleted successful"})
}

func DeleteAllProducts(c *gin.Context) {
	db := config.DB()
	// ลบข้อมูลทั้งหมดในตาราง Product
	if err := db.Exec("DELETE FROM products").Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "All products deleted successfully"})
}

// func UpdateProduct(c *gin.Context) {
// 	var productOLD entity.Product
// 	productID := c.Param("id")
// 	db := config.DB()

// 	// ค้นหา Transaction เดิม
// 	if err := db.First(&productOLD, productID).Error; err != nil {
// 		c.JSON(http.StatusNotFound, gin.H{"error": "Product not found"})
// 		return
// 	}

// 	// รับข้อมูลใหม่
// 	var updatedProduct entity.Product
// 	if err := c.ShouldBindJSON(&updatedProduct); err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid payload"})
// 		return
// 	}

// 	// ตรวจสอบค่าที่เปลี่ยน
// 	productOLD.ProductName = updatedProduct.ProductName
// 	productOLD.ProductPrice = updatedProduct.ProductPrice
// 	productOLD.CategoryID = updatedProduct.CategoryID
// 	productOLD.SupplierID = updatedProduct.SupplierID

// 	// บันทึกการเปลี่ยนแปลง
// 	if err := db.Save(&productOLD).Error; err != nil {
// 		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update Product"})
// 		return
// 	}

// 	c.JSON(http.StatusOK, gin.H{"message": "Product updated successfully", "data": productOLD})
// }

// UpdateProduct function
// func UpdateProduct(c *gin.Context) {
//     var productOLD entity.Product
//     productID := c.Param("id")
//     db := config.DB()

//     // ค้นหา Product เดิม
//     if err := db.First(&productOLD, productID).Error; err != nil {
//         c.JSON(http.StatusNotFound, gin.H{"error": "Product not found"})
//         return
//     }

//     // รับข้อมูลใหม่
//     var updatedProduct entity.Product
//     if err := c.ShouldBindJSON(&updatedProduct); err != nil {
//         c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid payload"})
//         return
//     }

//     // ตรวจสอบค่าที่เปลี่ยน
//     productOLD.ProductName = updatedProduct.ProductName
//     productOLD.ProductPrice = updatedProduct.ProductPrice
//     productOLD.CategoryID = updatedProduct.CategoryID
//     productOLD.SupplierID = updatedProduct.SupplierID
//     //productOLD.EmployeeID = updatedProduct.EmployeeID // บันทึก EmployeeID

//     // บันทึกการเปลี่ยนแปลง
//     if err := db.Save(&productOLD).Error; err != nil {
//         c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update Product"})
//         return
//     }

//     c.JSON(http.StatusOK, gin.H{"message": "Product updated successfully", "data": productOLD})
// }


func UpdateProduct(c *gin.Context) {
	var productOLD entity.Product
	productID := c.Param("id")
	db := config.DB()

	// ค้นหา Product เดิม
	if err := db.First(&productOLD, productID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Product not found"})
		return
	}

	// รับข้อมูลใหม่
	var updatedProduct entity.Product
	if err := c.ShouldBindJSON(&updatedProduct); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid payload"})
		return
	}

	// อัปเดตค่าต่าง ๆ
	productOLD.ProductName = updatedProduct.ProductName
	productOLD.ProductPrice = updatedProduct.ProductPrice
	productOLD.CategoryID = updatedProduct.CategoryID
	productOLD.SupplierID = updatedProduct.SupplierID

	// บันทึกการเปลี่ยนแปลง
	if err := db.Save(&productOLD).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update product"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Product updated successfully", "data": productOLD})
}
