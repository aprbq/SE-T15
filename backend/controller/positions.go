package controller

import (
	"net/http"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetListPositions(c *gin.Context) {
	var positions []entity.Positions

	db := config.DB()
	db.Find(&positions)
	c.JSON(http.StatusOK, &positions)
}
