package entity

import "gorm.io/gorm"

type ProductLocation struct {
	gorm.Model

	Quantity 	int `valid:"required~Quantity is required,greaterzero~Quantity must be greater than 0"`

	LocationID 	uint	
	Location   	Location `gorm:"foreignKey:LocationID"`

	ProductID 	uint
	Product   	Product `gorm:"foreignKey:ProductID"`
}
