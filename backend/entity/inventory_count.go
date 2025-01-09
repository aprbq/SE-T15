package entity

import "gorm.io/gorm"

type InventoryCounts struct {
	gorm.Model
	ProductID       uint        `valid:"required~Product is required" `
	ProductName     Product     `gorm:"foreignKey:ProductID" valid:"-"` // เพิ่ม valid:"-"
	WarehouseID     uint        `valid:"required~Warehouse is required"`
	WarehouseName   Warehouses  `gorm:"foreignKey:WarehouseID" json:"warehouse_name" valid:"-"` // เพิ่ม valid:"-"
	CountedQuantity uint        `valid:"required~CountedQuantity is required" json:"counted_quantity"`
	Remark          *string     `json:"remark"`
	TransactionID   uint        `valid:"required~Transaction is required"`
	Transaction     Transaction `gorm:"foreignKey:TransactionID" valid:"-"` // เพิ่ม valid:"-"
	// เพิ่มฟิลด์เพื่อเชื่อมกับ TransactionTypeID
	TransactionTypeID uint            // ไม่บันทึกใน InventoryCounts โดยตรง
	TransactionType   TransactionType `gorm:"foreignKey:TransactionTypeID"  valid:"-"`
}
