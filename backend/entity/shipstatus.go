package entity

import (
	"gorm.io/gorm"
)

type ShipStatus struct {
	gorm.Model
	ShipName string

	Shipment []Shipment `gorm:"foreignKey:ShipStatusID"`
}
