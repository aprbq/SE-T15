package test

import (
	"fmt"
	"testing"
	"time"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
	"github.com/sut67/team15/entity"
)

func TestShipment(t *testing.T) {
	g := NewGomegaWithT(t)

	// Register custom validator
	govalidator.CustomTypeTagMap.Set("greaterzeroint", govalidator.CustomTypeValidator(func(i interface{}, context interface{}) bool {
		num, ok := i.(int)
		if !ok {
			return false
		}
		return num > 0
	}))

	t.Run(`NumberShipment is required`, func(t *testing.T) {
		shipment := entity.Shipment{
			Number:       "", // ผิดตรงนี้
			Quantity:     10,
			ShipStatusID: 1,
			EmployeeID:   1,
		}

		ok, err := govalidator.ValidateStruct(shipment)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("NumberShipment is required"))
	})

	t.Run(`invalid number format`, func(t *testing.T) {
		shipment := entity.Shipment{
			Number:       "S0000000001", // ผิดตรงนี้ ต้องขึ้นต้นด้วย S
			DeliveryDate: time.Now(),
			Quantity:     10,
			ShipStatusID: 1,
			EmployeeID:   1,
		}

		ok, err := govalidator.ValidateStruct(shipment)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring(fmt.Sprintf("Number: %s does not validate as matches(^[S]\\d{7}$)", shipment.Number)))
	})

	t.Run(`negative quantity value`, func(t *testing.T) {
		shipment := entity.Shipment{
			Number:       "S1234567",
			DeliveryDate: time.Now(),
			Quantity:     -5, // ผิดตรงนี้
			ShipStatusID: 1,
			EmployeeID:   1,
		}

		ok, err := govalidator.ValidateStruct(shipment)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Quantity must be greater than zero"))
	})

	t.Run(`Quantity is required`, func(t *testing.T) {
		shipment := entity.Shipment{
			Number:       "S0000001",
			Quantity:     0, // ผิดตรงนี้
			ShipStatusID: 1,
			EmployeeID:   1,
		}

		ok, err := govalidator.ValidateStruct(shipment)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Quantity is required"))
	})

	t.Run(`delivery date is required`, func(t *testing.T) {
		shipment := entity.Shipment{
			Number:       "S1234567",
			Quantity:     10,
			ShipStatusID: 1,
			EmployeeID:   1,
		}

		ok, err := govalidator.ValidateStruct(shipment)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Deliverydate is required"))
	})

	t.Run(`ShipStatusID is required`, func(t *testing.T) {
		shipment := entity.Shipment{
			Number:       "S0000001",
			Quantity:     10,
			ShipStatusID: 0, // ผิดตรงนี้
			EmployeeID:   1,
		}

		ok, err := govalidator.ValidateStruct(shipment)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("ShipStatusID is required"))
	})

	t.Run(`EmployeeID is required`, func(t *testing.T) {
		shipment := entity.Shipment{
			Number:       "S0000001",
			Quantity:     10,
			ShipStatusID: 2,
			EmployeeID:   0, // ผิดตรงนี้
		}

		ok, err := govalidator.ValidateStruct(shipment)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("EmployeeID is required"))
	})
}
