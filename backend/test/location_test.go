package test

import (
	"testing"
	"github.com/sut67/team15/entity"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestLocation(t *testing.T) {

	govalidator.CustomTypeTagMap.Set("greaterzero", govalidator.CustomTypeValidator(func(i interface{}, context interface{}) bool {
		num, ok := i.(int)
		if !ok {
			return false
		}
		return num > 0
	}))

	g := NewGomegaWithT(t)

	t.Run(`Shelf is required`, func(t *testing.T) {
		ls := entity.Location{
			Shelf: 0, //ผิดตรงนี้
			Block: 1,
			ZoneID: 1,
			LocationStatusID: 1,
			EmployeeID: 1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(ContainSubstring("Shelf is required"))
	})

	t.Run(`Block is required`, func(t *testing.T) {
		ls := entity.Location{
			Shelf: 1, 
			Block: 0,//ผิดตรงนี้
			ZoneID: 1,
			LocationStatusID: 1,
			EmployeeID: 1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(ContainSubstring("Block is required"))
	})

	t.Run(`Shelf must be greater than 0`, func(t *testing.T) {
		ls := entity.Location{
			Shelf: -1, //ผิดตรงนี้
			Block: 1,
			ZoneID: 1,
			LocationStatusID: 1,
			EmployeeID: 1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(ContainSubstring("Shelf must be greater than 0"))
	})

	t.Run(`Block must be greater than 0`, func(t *testing.T) {
		ls := entity.Location{
			Shelf: 1, 
			Block: -1,//ผิดตรงนี้
			ZoneID: 1,
			LocationStatusID: 1,
			EmployeeID: 1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(ContainSubstring("Block must be greater than 0"))
	})

	// t.Run(`Sucessfully!`, func(t *testing.T) {
	// 	ls := entity.Location{
	// 		Shelf: 1, 
	// 		Block: 1,
	// 		ZoneID: 1,
	// 		LocationStatusID: 1,
	// 		EmployeeID: 1,
	// 	}

	// 	ok, err := govalidator.ValidateStruct(ls)

	// 	g.Expect(ok).To(BeTrue())
	// 	g.Expect(err).To(BeNil())
	// })


}
