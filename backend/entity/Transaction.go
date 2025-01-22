package entity

import (
	"time"

	"gorm.io/gorm"
)

type Transaction struct {
	gorm.Model

	Quantity        int       `valid:"required~Quantity is required,range(1|20000)~Quantity exceeds maximum allowed value" gorm:"not null"`
	TransactionDate time.Time `valid:"required~Transaction Date is required" gorm:"not null"`

	ProductID uint	`valid:"required~Transaction Product is required"`
	Product   Product `gorm:"foreignKey:ProductID"`


	EmployeeID uint
	Employee   Employee `gorm:"foreignKey:EmployeeID"`


	TransactionTypeID uint	`valid:"required~Transaction Type is required" gorm:"not null"`
	TransactionType   TransactionType `gorm:"foreignKey:TransactionTypeID"`
}
