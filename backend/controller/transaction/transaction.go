package controller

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
		Transaction_date: transaction.Transaction_date,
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