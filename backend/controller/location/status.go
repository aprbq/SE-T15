package location

import (
	"net/http"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetAllStatus(c *gin.Context) {
    var status []entity.LocationStatus
    db := config.DB()

    db.Find(&status)

    c.JSON(http.StatusOK, &status)
}