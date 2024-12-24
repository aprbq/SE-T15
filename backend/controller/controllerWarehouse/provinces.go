package controllerwarehouse

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
)

func GetAllProvinces(c *gin.Context) {
	db := config.DB()
	var provinces []entity.Provinces
	db.Find(&provinces)
	c.JSON(http.StatusOK, &provinces)
}
