package transaction

import (
	"net/http"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetAllTransaction(c *gin.Context) {
	var transaction []entity.Transaction

	db := config.DB()
	result := db.Find(&transaction)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, &transaction)
}

func GetTransactionByID(c *gin.Context) {
	ID := c.Param("id")
	var transaction entity.Transaction
	db := config.DB()
	results := db.First(&transaction, ID)

	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	if transaction.ID == 0 {
		c.JSON(http.StatusNoContent, gin.H{})
		return
	}
	c.JSON(http.StatusOK, transaction)
}

func CreateTransaction(c *gin.Context) {
	var transaction entity.Transaction

	if err := c.ShouldBindJSON(&transaction); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	db := config.DB() 

	if transaction.ProductID == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid product ID"})
		return
	}

	var product entity.Product
	if err := db.First(&product, transaction.ProductID).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Product not found"})
		return
	}

	
	t := entity.Transaction{
		Quantity:  transaction.Quantity,
		TransactionDate: transaction.TransactionDate,
		ProductID:   transaction.ProductID,
		TransactionTypeID: transaction.TransactionTypeID,
	}

	// บันทึก Transaction ลงในฐานข้อมูล
	if err := db.Create(&t).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Created success", "data": t})
}

// func UpdateTrasaction(c *gin.Context) {
//     var transaction entity.Transaction
//     transactionID := c.Param("id")
//     db := config.DB()

//     result := db.First(&transaction, transactionID)
//     if result.Error != nil {
//         c.JSON(http.StatusNotFound, gin.H{"error": "id not found"})
//         return
//     }
//     if err := c.ShouldBindJSON(&transaction); err != nil {
//         c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
//         return
//     }
//     result = db.Save(&transaction)
//     if result.Error != nil {
//         c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request"})
//         return
//     }
//     c.JSON(http.StatusOK, gin.H{"message": "Updated successful"})
// }

func UpdateTransaction(c *gin.Context) {
	var existingTransaction entity.Transaction
	transactionID := c.Param("id")
	db := config.DB()

	// ค้นหา Transaction เดิม
	if err := db.First(&existingTransaction, transactionID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Transaction not found"})
		return
	}

	// รับข้อมูลใหม่
	var updatedTransaction entity.Transaction
	if err := c.ShouldBindJSON(&updatedTransaction); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid payload"})
		return
	}

	// ตรวจสอบค่าที่เปลี่ยน
	existingTransaction.Quantity = updatedTransaction.Quantity
	existingTransaction.TransactionDate = updatedTransaction.TransactionDate
	existingTransaction.ProductID = updatedTransaction.ProductID
	existingTransaction.TransactionTypeID = updatedTransaction.TransactionTypeID

	// บันทึกการเปลี่ยนแปลง
	if err := db.Save(&existingTransaction).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update transaction"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Transaction updated successfully", "data": existingTransaction})
}
