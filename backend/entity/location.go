package entity

import "gorm.io/gorm"

type Location struct {
	gorm.Model

	Shelf int `valid:"required~Shelf is required,greaterzero~Shelf must be greater than 0"`
	Block int `valid:"required~Block is required,greaterzero~Block must be greater than 0"`

	WarehousesID uint    
	Warehouses   Warehouses `gorm:"foreignKey:WarehousesID"`

	ZoneID uint 
	Zone   Zone `gorm:"foreignKey:ZoneID"`

	LocationStatusID uint 
	LocationStatus   LocationStatus `gorm:"foreignKey:LocationStatusID"`

	EmployeeID uint
	Employee   Employee `gorm:"foreignKey:EmployeeID"`

	ProductLocation[] ProductLocation `gorm:"foreignKey:LocationID"`

}
