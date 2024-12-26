package test

import (
	"fmt"
	"testing"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
	"github.com/sut67/team15/entity"
)

func TestOrder(t *testing.T) {

	govalidator.CustomTypeTagMap.Set("greaterzerofloat", govalidator.CustomTypeValidator(func(i interface{}, context interface{}) bool {
		num, ok := i.(float32)
		if !ok {
			return false
		}
		return num > 0
	}))

	g := NewGomegaWithT(t)
	// ผ่านแล้ว
	t.Run(`all valid`, func(t *testing.T) {
		order := entity.Order{
			Number:        "O0000001",
			Price:         1000.00,
			OrderStatusID: 1,
			EmployeeID:    1,
			ShipmentID:    1,
			CustomerID:    1,
		}

		ok, err := govalidator.ValidateStruct(order)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})

	//ผ่านแล้ว
	t.Run(`invalid number format`, func(t *testing.T) {
		order := entity.Order{
			Number:        "O00000001", //ผิดตรงนี้
			Price:         1000.00,
			OrderStatusID: 1,
			EmployeeID:    1,
			ShipmentID:    1,
			CustomerID:    1,
		}

		ok, err := govalidator.ValidateStruct(order)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal(fmt.Sprintf("Number: %s does not validate as matches(^[O]\\d{7}$)", order.Number)))
	})

	//ผ่านแล้ว
	t.Run(`negative price value`, func(t *testing.T) {
		order := entity.Order{
			Number:        "O0000001",
			Price:         -100, //ผิดตรงนี้
			OrderStatusID: 1,
			EmployeeID:    1,
			ShipmentID:    1,
			CustomerID:    1,
		}

		ok, err := govalidator.ValidateStruct(order)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("Price cannot be negative."))
	})

}
