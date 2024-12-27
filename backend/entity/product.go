package entity

import (
	"gorm.io/gorm"
)

type Product struct {
	gorm.Model

	ProductName     string `gorm:"not null"`
	ProductPrice    float32 `gorm:"not null"`

	OrderItem []OrderItem `gorm:"foreignKey:ProductID"`

	EmployeeID *uint
	Employee   Employee `gorm:"foriegnKey:EmployeeID"`

	CategoryID uint
	Category   Category `gorm:"foreignKey:CategoryID"`

	ProductLocation []ProductLocation `gorm:"foreignKey:ProductID"`

	Trasaction []Trasaction `gorm:"foreignKey:ProductID"`
}
