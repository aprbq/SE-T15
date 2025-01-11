package entity

import (
	"gorm.io/gorm"
)

type Order struct {
	gorm.Model
	Number string  `valid:"required~Number is required, matches(^[O]\\d{7}$)"`
	Price  float32 `valid:"required~Price is required,greaterzerofloat~Price cannot be negative."`

	OrderItem []OrderItem `gorm:"foreignKey:OrderID"`

	OrderStatusID uint
	OrderStatus   OrderStatus `gorm:"foreignKey:OrderStatusID"`

	EmployeeID uint
	Employee   Employee `gorm:"foreignKey:EmployeeID"`

	ShipmentID *uint    `gorm:"default:NULL"`
	Shipment   Shipment `gorm:"foreignKey:ShipmentID"`

	CustomerID uint
	Customer   Customer `gorm:"foreignKey:CustomerID"`
}
