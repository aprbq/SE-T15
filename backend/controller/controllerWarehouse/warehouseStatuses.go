package controllerwarehouse

import (
	"net/http"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetAllWarehouseStatuses(c *gin.Context) {
	db := config.DB()
	var warehouseStatuses []entity.WarehouseStatuses
	db.Find(&warehouseStatuses)
	c.JSON(http.StatusOK, &warehouseStatuses)
}
