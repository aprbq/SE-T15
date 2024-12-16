package entity

import (
	"gorm.io/gorm"
)

type Genders struct {
	gorm.Model
	Gender string

	Employees []Employee `gorm:"foreignKey:GenderID"`
}
