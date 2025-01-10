package entity

import "gorm.io/gorm"

type ProductLocation struct {
	gorm.Model

	Quantity 	int `valid:"required~Quantity is required,greaterzero~Quantity must be greater than 0"`

	LocationID 	uint	`valid:"required~LocationID is required"`						
	Location   	Location `gorm:"foreignKey:LocationID" valid:"-"`

	ProductID 	uint	`valid:"required~ProductID is required"`
	Product   	Product `gorm:"foreignKey:ProductID" valid:"-"`
}
