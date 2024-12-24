package location

import (
	"net/http"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"github.com/gin-gonic/gin"
)

func GetAllZone(c *gin.Context) {
    var zone []entity.Zone
    db := config.DB()

    db.Find(&zone)

    c.JSON(http.StatusOK, &zone)
}

