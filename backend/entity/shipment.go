package entity

import (
	"time"

	"gorm.io/gorm"
)

type Shipment struct {
	gorm.Model
	Number       string    `gorm:"uniqueIndex" valid:"required~NumberShipment is required, matches(^[S]\\d{7}$)"`
	DeliveryDate time.Time `valid:"required~Deliverydate is required"`
	Quantity     int       `valid:"required~Quantity is required,greaterzeroint~Quantity must be greater than zero."`

	ShipStatusID uint       `valid:"required~ShipStatusID is required"`
	ShipStatus   ShipStatus `gorm:"foriegnKey:ShipStatusID" valid:"-"`

	EmployeeID uint     `valid:"required~EmployeeID is required"`
	Employee   Employee `gorm:"foriegnKey:EmployeeID" valid:"-"`

	Order []Order `gorm:"foreignKey:ShipmentID"`
}
