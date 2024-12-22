package entity

import (
	"time"

	"gorm.io/gorm"
)

type Trasaction struct {
	gorm.Model
	quantity int    `gorm:"not null"`
	
	transaction_date   time.Time `gorm:"not null"`
	
	ProductID uint
	Product   Product `gorm:"foreignKey:ProductID"`
}
