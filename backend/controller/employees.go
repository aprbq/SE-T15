package controller

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/sut67/team15/config"
	"github.com/sut67/team15/entity"
	"gorm.io/gorm"
)

func GetListEmployees(c *gin.Context) {

	var employees []entity.Employee
	db := config.DB()

	results := db.Preload("Gender").Preload("Position").Preload("Warehouse").Find(&employees)
	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	c.JSON(http.StatusOK, employees)

}

func GetEmployees(c *gin.Context) {

	ID := c.Param("id")

	var employees entity.Employee
	db := config.DB()

	results := db.Preload("Gender").Preload("Positions").Preload("Warehouse").First(&employees, ID)
	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	if employees.ID == 0 {
		c.JSON(http.StatusNoContent, gin.H{})
		return
	}
	c.JSON(http.StatusOK, employees)

}

func UpdateEmployees(c *gin.Context) {

	id := c.Param("id")
	db := config.DB()
	// Find existing employee
	var employee entity.Employee
	if err := db.First(&employee, id).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, gin.H{"error": "Employee not found"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Database error"})
		return
	}

	// Bind JSON input to Employee struct
	var input entity.Employee
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Update employee fields
	employee.E_FirstName = input.E_FirstName
	employee.E_LastName = input.E_LastName
	employee.Avatar = input.Avatar
	employee.Number = input.Number
	employee.Email = input.Email
	employee.Address = input.Address
	employee.AccessLevel = input.AccessLevel
	employee.GenderID = input.GenderID
	employee.PositionID = input.PositionID
	employee.WarehouseID = input.WarehouseID

	// Save changes to database
	if err := db.Save(&employee).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update employee"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Employee updated successfully", "employee": employee})
}

func DeleteEmployees(c *gin.Context) {

	// Retrieve employee ID from URL parameter
	id := c.Param("id")
	db := config.DB()
	// Find existing employee
	var employee entity.Employee
	if err := db.First(&employee, id).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, gin.H{"error": "Employee not found"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Database error"})
		return
	}

	// Delete employee from database
	if err := db.Delete(&employee).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete employee"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Employee deleted successfully"})
}

func SignUpEmployees(c *gin.Context) {
	var employee entity.Employee

	// Bind JSON input to the Employee struct
	if err := c.ShouldBindJSON(&employee); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	db := config.DB()

	// Validate Gender
	var gender entity.Genders
	db.First(&gender, employee.GenderID)
	if gender.ID == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "gender not found"})
		return
	}

	// Validate Position
	var position entity.Positions
	db.First(&position, employee.PositionID)
	if position.ID == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "position not found"})
		return
	}

	// Validate Warehouse
	var warehouse entity.Warehouses
	db.First(&warehouse, employee.WarehouseID)
	if warehouse.ID == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "warehouse not found"})
		return
	}

	// Hash the password
	hashedPassword, _ := config.HashPassword(employee.Password)

	// Create a new Employee instance
	emp := entity.Employee{
		E_FirstName: employee.E_FirstName,
		E_LastName:  employee.E_LastName,
		Avatar:      employee.Avatar,
		Number:      employee.Number,
		Email:       employee.Email,
		Password:    hashedPassword,
		Address:     employee.Address,
		StartDate:   employee.StartDate,
		AccessLevel: employee.AccessLevel,
		GenderID:    employee.GenderID,
		Gender:      gender,
		PositionID:  employee.PositionID,
		Position:    position,
		WarehouseID: employee.WarehouseID,
		Warehouse:   warehouse,
	}

	// Save the employee to the database
	if err := db.Create(&emp).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Return a successful response
	c.JSON(http.StatusCreated, gin.H{"message": "Employee created successfully", "data": emp})
}
