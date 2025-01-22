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

	t.Run(`Number is required`, func(t *testing.T) {
		order := entity.Order{
			Number:        "", // ผิดตรงนี้
			Price:         1000.00,
			OrderStatusID: 1,
			EmployeeID:    1,
			ShipmentID:    new(uint), // สร้าง pointer ไปยัง uint
			CustomerID:    1,
		}
		*order.ShipmentID = 1 // กำหนดค่า 1 ให้กับ pointer

		ok, err := govalidator.ValidateStruct(order)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Number is required"))
	})

	t.Run(`invalid number format`, func(t *testing.T) {
		order := entity.Order{
			Number:        "O0000000001", // ผิดตรงนี้
			Price:         1000.00,
			OrderStatusID: 1,
			EmployeeID:    1,
			ShipmentID:    new(uint), // สร้าง pointer ไปยัง uint
			CustomerID:    1,
		}
		*order.ShipmentID = 1 // กำหนดค่า 1 ให้กับ pointer

		ok, err := govalidator.ValidateStruct(order)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring(fmt.Sprintf("Number: %s does not validate as matches(^[O]\\d{7}$)", order.Number)))
	})

	t.Run(`negative price value`, func(t *testing.T) {
		order := entity.Order{
			Number:        "O0000001",
			Price:         -100, // ผิดตรงนี้
			OrderStatusID: 1,
			EmployeeID:    1,
			ShipmentID:    new(uint), // สร้าง pointer ไปยัง uint
			CustomerID:    1,
		}
		*order.ShipmentID = 1 // กำหนดค่า 1 ให้กับ pointer

		ok, err := govalidator.ValidateStruct(order)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Price cannot be negative."))
	})

	t.Run(`price is required`, func(t *testing.T) {
		order := entity.Order{
			Number:        "O0000001",
			Price:         0, // ผิดตรงนี้
			OrderStatusID: 1,
			EmployeeID:    1,
			ShipmentID:    new(uint), // สร้าง pointer ไปยัง uint
			CustomerID:    1,
		}
		*order.ShipmentID = 1 // กำหนดค่า 1 ให้กับ pointer

		ok, err := govalidator.ValidateStruct(order)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Price is required"))
	})

	t.Run(`OrderStatusID is required`, func(t *testing.T) {
		order := entity.Order{
			Number:        "O0000001",
			Price:         100.00,
			OrderStatusID: 0, // ผิดตรงนี้
			EmployeeID:    1,
			ShipmentID:    new(uint), // สร้าง pointer ไปยัง uint
			CustomerID:    1,
		}
		*order.ShipmentID = 1 // กำหนดค่า 1 ให้กับ pointer

		ok, err := govalidator.ValidateStruct(order)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("OrderStatusID is required"))
	})

	t.Run(`EmployeeID is required`, func(t *testing.T) {
		order := entity.Order{
			Number:        "O0000001",
			Price:         100.00,
			OrderStatusID: 2,
			EmployeeID:    0,         // ผิดตรงนี้
			ShipmentID:    new(uint), // สร้าง pointer ไปยัง uint
			CustomerID:    1,
		}
		*order.ShipmentID = 1 // กำหนดค่า 1 ให้กับ pointer

		ok, err := govalidator.ValidateStruct(order)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("EmployeeID is required"))
	})

	t.Run(`CustomerID is required`, func(t *testing.T) {
		order := entity.Order{
			Number:        "O0000001",
			Price:         100.00,
			OrderStatusID: 2,
			EmployeeID:    3,
			ShipmentID:    new(uint), // สร้าง pointer ไปยัง uint
			CustomerID:    0,         // ผิดตรงนี้
		}
		*order.ShipmentID = 1 // กำหนดค่า 1 ให้กับ pointer

		ok, err := govalidator.ValidateStruct(order)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("CustomerID is required"))
	})

	t.Run("Valid Order", func(t *testing.T) {
		order := entity.Order{
			Number:        "O0000001",
			Price:         100.00,
			OrderStatusID: 2,
			EmployeeID:    3,
			ShipmentID:    new(uint), // สร้าง pointer ไปยัง uint
			CustomerID:    1,         
		}
		*order.ShipmentID = 1 // กำหนดค่า 1 ให้กับ pointer

		ok, err := govalidator.ValidateStruct(order)
		
		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
}

func TestBill(t *testing.T) {

	govalidator.CustomTypeTagMap.Set("greaterzerofloat", govalidator.CustomTypeValidator(func(i interface{}, context interface{}) bool {
		num, ok := i.(float32)
		if !ok {
			return false
		}
		return num > 0
	}))

	g := NewGomegaWithT(t)
	t.Run(`negative amount value`, func(t *testing.T) {
		bill := entity.Bill{
			Amount:     -100, //ผิดตรงนี้
			OrderID:    1,
			CustomerID: 2,
		}

		ok, err := govalidator.ValidateStruct(bill)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Amount cannot be negative."))
	})

	t.Run(`amount is required`, func(t *testing.T) {
		bill := entity.Bill{
			Amount:     0, //ผิดตรงนี้
			OrderID:    1,
			CustomerID: 2,
		}

		ok, err := govalidator.ValidateStruct(bill)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Amount is required"))
	})
}
