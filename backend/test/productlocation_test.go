package test

import (
	"testing"
	"github.com/sut67/team15/entity"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestProductLocation(t *testing.T) {

	govalidator.CustomTypeTagMap.Set("greaterzero", govalidator.CustomTypeValidator(func(i interface{}, context interface{}) bool {
		num, ok := i.(int)
		if !ok {
			return false
		}
		return num > 0
	}))

	g := NewGomegaWithT(t)

	t.Run(`Quantity is required`, func(t *testing.T) {
		ls := entity.ProductLocation{
			Quantity: 0, //ผิดตรงนี้
			LocationID: 1,
			ProductID: 1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(ContainSubstring("Quantity is required"))
	})

	t.Run(`Quantity must be greater than 0`, func(t *testing.T) {
		ls := entity.ProductLocation{
			Quantity: -1, //ผิดตรงนี้
			LocationID: 1,
			ProductID: 1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(ContainSubstring("Quantity must be greater than 0"))
	})

	t.Run(`LocationID is required`, func(t *testing.T) {
		ls := entity.ProductLocation{
			Quantity: 1,
			LocationID: 0, //ผิดตรงนี้
			ProductID: 1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(ContainSubstring("LocationID is required"))
	})

	t.Run(`ProductID is required`, func(t *testing.T) {
		ls := entity.ProductLocation{
			Quantity: 1,
			LocationID: 1,
			ProductID: 0, //ผิดตรงนี้
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(ContainSubstring("ProductID is required"))
	})

	// t.Run(`Sucessfully!`, func(t *testing.T) {
	// 	ls := entity.ProductLocation{
	// 		Quantity: 1, 
	// 		Location: entity.Location{
	// 			Shelf: 1, 
	// 			Block: 1,
	// 			ZoneID: 1,
	// 			LocationStatusID: 1,
	// 			EmployeeID: 1,
	// 		},
	// 		ProductID: 1,
	// 	}

	// 	ok, err := govalidator.ValidateStruct(ls)

	// 	g.Expect(ok).To(BeTrue())
	// 	g.Expect(err).To(BeNil())

	// })

}
