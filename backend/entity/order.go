package entity

import (
	"gorm.io/gorm"
)

type Order struct {
	gorm.Model
	Number string  `gorm:"uniqueIndex"  valid:"required~Number is required, matches(^[O]\\d{7}$)"`
	Price  float32 `valid:"required~Price is required,greaterzerofloat~Price cannot be negative."`

	OrderItem []OrderItem `gorm:"foreignKey:OrderID"`

	OrderStatusID uint        `valid:"required~OrderStatusID is required"`
	OrderStatus   OrderStatus `gorm:"foreignKey:OrderStatusID" valid:"-"`

	EmployeeID uint     `valid:"required~EmployeeID is required"`
	Employee   Employee `gorm:"foreignKey:EmployeeID" valid:"-"`

	ShipmentID *uint    `gorm:"default:NULL"`
	Shipment   Shipment `gorm:"foreignKey:ShipmentID" valid:"-"` 

	CustomerID uint     `valid:"required~CustomerID is required"`
	Customer   Customer `gorm:"foreignKey:CustomerID" valid:"-"`
}
