package entity

import "gorm.io/gorm"

type Location struct {
	gorm.Model

	Shelf int `valid:"required~Shelf is required,range(1|3)~Shelf must be between 1 and 3"`
	Block int `valid:"required~Block is required,range(1|10)~Block must be between 1 and 10"`

	WarehousesID uint       `valid:"required~WarehousesID is required"`
	Warehouses   Warehouses `gorm:"foreignKey:WarehousesID" valid:"-"`

	ZoneID uint `valid:"required~ZoneID is required"`
	Zone   Zone `gorm:"foreignKey:ZoneID" valid:"-"`

	LocationStatusID uint           `valid:"required~LocationStatusID is required"`
	LocationStatus   LocationStatus `gorm:"foreignKey:LocationStatusID" valid:"-"`

	EmployeeID uint     `valid:"required~EmployeeID is required"`
	Employee   Employee `gorm:"foreignKey:EmployeeID" valid:"-"`

	ProductLocation []ProductLocation `gorm:"foreignKey:LocationID"`
}
