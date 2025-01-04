package entity

import (
	"gorm.io/gorm"
)

type Bill struct {
	gorm.Model
	Amount float32 `valid:"required~Amount is required,greaterzerofloat~Amount cannot be negative."`

	OrderID uint
	Order   Order `gorm:"foriegnKey:OrderID"`

	CustomerID uint
	Customer   Customer `gorm:"foriegnKey:CustomerID"`
}
