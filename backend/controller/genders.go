package controller

import (
	"net/http"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetListGenders(c *gin.Context) {
	var genders []entity.Genders

	db := config.DB()
	db.Find(&genders)
	c.JSON(http.StatusOK, &genders)
}
