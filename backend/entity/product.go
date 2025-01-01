package entity

import (
	"gorm.io/gorm"
)

type Product struct {
	gorm.Model

	ProductName     string `valid:"required~Product Name is required" gorm:"not null"` 
	ProductPrice    float32 `valid:"required~Product Price must be greater than 0" gorm:"not null"`

	CategoryID uint	`valid:"required~Category is required"`
	Category   Category `gorm:"foreignKey:CategoryID"`

	OrderItem []OrderItem `valid:"-" gorm:"foreignKey:ProductID"`

	EmployeeID *uint
	Employee   Employee `valid:"-" gorm:"foriegnKey:EmployeeID"`

	ProductLocation []ProductLocation `valid:"-" gorm:"foreignKey:ProductID"`

	Trasaction []Trasaction `valid:"-" gorm:"foreignKey:ProductID"`

	SupplierID uint	//`valid:"required~Supplier is required"`
	Supplier   Supplier `gorm:"foreignKey:SupplierID"`
}
