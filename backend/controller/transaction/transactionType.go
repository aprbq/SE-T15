package transaction

import (
	"net/http"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetTransactionType(c *gin.Context) {
	var transactionType []entity.TransactionType

	db := config.DB()

	db.Find(&transactionType)

	c.JSON(http.StatusOK, &transactionType)
}
