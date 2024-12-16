package entity

import "gorm.io/gorm"

type ProductLocation struct {
	gorm.Model

	Quantity int

	LocationID *uint
	Location   Location `gorm:"foreignKey:LocationID"`
}
