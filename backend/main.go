package main

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/controller"
	"github.com/sut67/team15/middleware"
)

const PORT = "8080"

func main() {

	config.ConnectionDB()
	config.SetupDatabase()

	r := gin.Default()
	r.Use(CORSMiddleware())

	// เสิร์ฟไฟล์ static สำหรับ avatar
	r.Static("/uploads", "../backend/uploads")

	// r.POST("/signup", controller.SignUpEmployees)
	r.POST("/signin", controller.SignInEmployees)

	router := r.Group("/")
	{
		router.Use(middleware.Authorizes())
	}

	r.GET("/", func(c *gin.Context) {

		c.String(http.StatusOK, "API RUNNING... PORT: %s", PORT)

	})
	r.Run("localhost:" + PORT)

}

func CORSMiddleware() gin.HandlerFunc {

	return func(c *gin.Context) {

		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE, PATCH")

		if c.Request.Method == "OPTIONS" {

			c.AbortWithStatus(204)
			return

		}
		c.Next()
	}
}
