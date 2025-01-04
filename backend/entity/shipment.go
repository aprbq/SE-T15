package entity

import (
	"time"

	"gorm.io/gorm"
)

type Shipment struct {
	gorm.Model
	Number       string    `valid:"required~NumberShipment is required, matches(^[S]\\d{7}$)"`
	DeliveryDate time.Time `valid:"required~Deliverydate is required"`
	Quantity     int       `valid:"required~Quantity is required,greaterzeroint~Quantity must be greater than zero."`

	ShipStatusID uint
	ShipStatus   ShipStatus `gorm:"foriegnKey:ShipStatusID"`

	EmployeeID uint
	Employee   Employee `gorm:"foriegnKey:EmployeeID"`

	Order []Order `gorm:"foreignKey:ShipmentID"`
}
