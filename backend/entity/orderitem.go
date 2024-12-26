package entity

import (
	"gorm.io/gorm"
)

type OrderItem struct {
	gorm.Model
	Quantity int     `valid:"required~Quantity is required,greaterzeroint~Quantity must be greater than zero."`
	Price    float32 `valid:"required~Price is required,greaterzerofloat~Price cannot be negative."`

	OrderID uint  `valid:"required~Order is required"`
	Order   Order `gorm:"foriegnKey:OrderID"`

	ProductID uint    `valid:"required~Product is required"`
	Product   Product `gorm:"foriegnKey:ProductID"`
}
