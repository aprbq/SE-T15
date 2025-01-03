package entity

import (
	"gorm.io/gorm"
)

type TransactionType struct {
	gorm.Model

	TransactionTypeName string `gorm:"unique;not null"` // เพิ่ม unique เพื่อป้องกันข้อมูลซ้ำ

	Transactions []Transaction `gorm:"foreignKey:TransactionTypeID"` // เปลี่ยนชื่อฟิลด์จาก `TransactionType` เป็น `Transactions`
}
