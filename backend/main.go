package main

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"github.com/sut67/team15/config"
	"github.com/sut67/team15/controller"
	"github.com/sut67/team15/controller/bill"
	"github.com/sut67/team15/controller/count"
	"github.com/sut67/team15/controller/location"
	"github.com/sut67/team15/controller/order"
	"github.com/sut67/team15/controller/shipment"
	"github.com/sut67/team15/controller/supplier"
	"github.com/sut67/team15/controller/transaction"
	"github.com/sut67/team15/controller/warehouse"
	"github.com/sut67/team15/middleware"
)

const PORT = "8000"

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
		//Employee
		router.POST("/signup_employee", controller.SignUpEmployees)
		router.PUT("/user/:id", controller.UpdateEmployees)
		router.GET("/users", controller.GetListEmployees)
		router.GET("/user/:id", controller.GetEmployees)
		router.DELETE("/user/:id", controller.DeleteEmployees)
		//Customer
		router.POST("/customer", controller.CreateCustomer)
		router.PUT("/customer/:id", controller.UpdateCustomers)
		router.GET("/customers", controller.GetListCustomers)
		router.GET("/customer/:id", controller.GetCustomers)
		router.DELETE("/customer/:id", controller.DeleteCustomers)
		//Gender
		router.GET("/genders", controller.GetListGenders)
		//Position
		router.GET("/positions", controller.GetListPositions)
		// Warehouse Route
		router.PUT("/warehouse/:id", warehouse.UpdateWarehouse)
		router.GET("/warehouses", warehouse.GetAllWarehouses)
		router.GET("/warehouse/:id", warehouse.GetWarehouse)
		router.DELETE("/warehouse/:id", warehouse.DeleteWarehouse)
		router.GET("/available-warehouses", warehouse.GetAvailableWarehouses)

		router.GET("/counts", count.GetAllCounts)
		router.PUT("/count/:id", count.UpdateCount)
		router.GET("/count/:id", count.GetCount)
		router.DELETE("/counts/:id", count.DeleteCount)
		router.GET("/available-product", count.GetAvailableProducts)

		router.GET("/bill/:id", bill.GetBillByOrderID)
		router.GET("/order", order.GetOrder)
		router.PUT("/orderitem/:id", order.UpdateOrderitemByOrderId)
		router.PUT("/orderstatus/:id", order.UpdateOrderStatus)
		router.PUT("/order/:id", order.UpdateOrder)
		router.GET("/orderlatest", order.GetLatestOrder)
		router.GET("/customerorder", order.GetCustomers)
		router.GET("/productorder", order.GetProduct)
		router.GET("/orderstatus", order.GetOrderStatus)
		router.GET("/order/:id", order.GetOrderById)
		router.POST("/order", order.CreateOrder)
		router.DELETE("/order/:id", order.DeleteOrderByID)
		router.DELETE("/shipmentstatus/:id", shipment.DeleteShipmentStatusById)
		router.GET("/shipment", shipment.GetShipment)
		router.GET("/shipmentstatus", shipment.GetShipmentStatus)
		router.GET("/shipmentorder", shipment.GetOrdersWithStatusAndNoShipment)
		router.GET("/shipmentcount", shipment.CountShipmentByStatus)
		router.GET("/shipmentlatest", shipment.GetLatestShipment)
		router.GET("/shipmentorder/:id", shipment.GetOrderByShipmentId)
		router.POST("/createshipment", shipment.CreateShipment)
		router.PUT("/shipmentstatus/:id", shipment.UpdateShipmentStatus)
		router.DELETE("/shipment/:id", shipment.DeleteShipment)

		router.GET("/location", location.GetAllLocation)
		router.GET("/productlocation", location.GetAllProductLocation)
		router.GET("/location/:id", location.GetLocation)
		router.GET("/productlocation/:id", location.GetProductLocationByLocationId)
		router.POST("/location", location.CreateLocation)
		router.POST("/productlocation", location.CreateProductLocation)
		router.PUT("/location/:id", location.UpdateLocation)
		router.PUT("/productlocation/:id", location.UpdateProductLocationByLocationId)
		router.DELETE("/location/:id", location.DeleteLocation)
		router.DELETE("/productlocation/:id", location.DeleteProductLocationByLocationId)

		router.GET("/locationstatus", location.GetAllStatus)
		router.GET("/zone", location.GetAllZone)

		router.GET("/supplier", supplier.GetAllSupplier)
		router.GET("/supplier/:id", supplier.GetSupplier)
		router.POST("/supplier", supplier.CreateSupplier)
		router.PUT("/supplier/:id", supplier.UpdateSupplier)
		router.DELETE("/supplier/:id", supplier.DeleteSupplier)
	}
	r.GET("/category", controller.GetCategory)
	r.GET("/product", controller.GetProduct)
	r.GET("/product/:id", controller.GetProductByID)
	r.POST("/product", controller.CreateProduct)
	r.DELETE("/product/:id", controller.DeleteProduct)
	r.PUT("/product/:id", controller.UpdateProduct)
	r.DELETE("/product", controller.DeleteAllProducts)


	r.GET("/transaction", transaction.GetAllTransaction)
	r.POST("/transaction", transaction.CreateTransaction)
	r.PUT("/transaction/:id", transaction.UpdateTransaction)
	r.GET("/transactiontype", transaction.GetTransactionType)
	r.GET("/transaction/:id", transaction.GetTransactionByID)

	r.POST("/count-create", count.CreateCount)

	r.POST("/warehouses-create", warehouse.CreateWarehouse)
	r.GET("/warehouseTypes", warehouse.GetAllWarehouseTypes)
	r.GET("/warehouseStatuses", warehouse.GetAllWarehouseStatuses)
	r.GET("/provinces", warehouse.GetAllProvinces)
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
