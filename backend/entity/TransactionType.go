package entity

import (
	"gorm.io/gorm"
)

type TransactionType struct {
	gorm.Model

	TransactionTypeName string 

	Trasaction []Transaction `gorm:"foreignKey:TrasactionTypeID"`
}
