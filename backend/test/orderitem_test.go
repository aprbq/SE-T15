package test

import (
	"testing"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
	"github.com/sut67/team15/entity"
)

func TestOrderItem(t *testing.T) {

	govalidator.CustomTypeTagMap.Set("greaterzeroint", govalidator.CustomTypeValidator(func(i interface{}, context interface{}) bool {
		num, ok := i.(int)
		if !ok {
			return false
		}
		return num > 0
	}))

	govalidator.CustomTypeTagMap.Set("greaterzerofloat", govalidator.CustomTypeValidator(func(i interface{}, context interface{}) bool {
		num, ok := i.(float32)
		if !ok {
			return false
		}
		return num > 0
	}))

	g := NewGomegaWithT(t)
	//ผ่านแล้ว
	t.Run(`quantity is negative`, func(t *testing.T) {
		orderItem := entity.OrderItem{
			Quantity:  -10, //ผิดตรงนี้
			Price:     1000.00,
			OrderID:   1,
			ProductID: 1,
		}

		ok, err := govalidator.ValidateStruct(orderItem)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Quantity must be greater than zero."))
	})

	//ผ่านแล้ว
	t.Run(`price is required`, func(t *testing.T) {
		orderItem := entity.OrderItem{
			Quantity:  100,
			Price:     0, //ผิดตรงนี้
			OrderID:   1,
			ProductID: 1,
		}

		ok, err := govalidator.ValidateStruct(orderItem)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Price is required"))
	})

	//ผ่านแล้ว
	t.Run(`quantity is required`, func(t *testing.T) {
		orderItem := entity.OrderItem{
			Quantity:  0, //ผิดตรงนี้
			Price:     1000.00,
			OrderID:   1,
			ProductID: 1,
		}

		ok, err := govalidator.ValidateStruct(orderItem)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Quantity is required"))
	})
}
