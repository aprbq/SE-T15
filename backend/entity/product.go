package entity

import (
	"gorm.io/gorm"
)

type Product struct {
	gorm.Model

	ProductName     string `valid:"required~Product Name is required" gorm:"not null"` 
	ProductPrice    float64 `valid:"required~Product Price must be greater than 0" gorm:"not null"`

	CategoryID uint	
	Category   Category `valid:"required~Category is required" gorm:"foreignKey:CategoryID"`

	OrderItem []OrderItem `valid:"-" gorm:"foreignKey:ProductID"`

	EmployeeID *uint
	Employee   Employee `valid:"-" gorm:"foreignKey:EmployeeID"`

	ProductLocation []ProductLocation `valid:"-" gorm:"foreignKey:ProductID"`

	Trasaction []Transaction `valid:"-" gorm:"foreignKey:ProductID"`

	SupplierID uint	//`valid:"required~Supplier is required"`
	Supplier   Supplier `gorm:"foreignKey:SupplierID"`
}
