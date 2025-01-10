package test

import (
	"testing"
	"fmt"

	"github.com/sut67/team15/entity"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestLocation(t *testing.T) {

	// ตั้งค่า custom validator สำหรับตัวเลขในช่วง
	govalidator.CustomTypeTagMap.Set("range", govalidator.CustomTypeValidator(func(i interface{}, context interface{}) bool {
		num, ok := i.(int)
		if !ok {
			return false
		}
	
		rangeStr, ok := context.(string)
		if !ok || rangeStr == "" {
			return false
		}
	
		var start, end int
		_, err := fmt.Sscanf(rangeStr, "(%d|%d)", &start, &end)
		if err != nil {
			return false
		}
	
		return num >= start && num <= end
	}))
	

	g := NewGomegaWithT(t)

	t.Run("Shelf is required", func(t *testing.T) {
		ls := entity.Location{
			Shelf:             0, // ผิดตรงนี้
			Block:             1,
			ZoneID:            1,
			WarehousesID: 		1,
			LocationStatusID:  1,
			EmployeeID:        1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Shelf is required"))
	})

	t.Run("Shelf must be between 1 and 3", func(t *testing.T) {
		ls := entity.Location{
			Shelf:             5, // ผิดตรงนี้
			Block:             1,
			WarehousesID: 		1,
			ZoneID:            1,
			LocationStatusID:  1,
			EmployeeID:        1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Shelf must be between 1 and 3"))
	})

	t.Run("Block is required", func(t *testing.T) {
		ls := entity.Location{
			Shelf:             1,
			Block:             0, // ผิดตรงนี้
			WarehousesID: 		1,
			ZoneID:            1,
			LocationStatusID:  1,
			EmployeeID:        1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Block is required"))
	})

	t.Run("Block must be between 1 and 10", func(t *testing.T) {
		ls := entity.Location{
			Shelf:             1,
			Block:             15, // ผิดตรงนี้
			ZoneID:            1,
			LocationStatusID:  1,
			EmployeeID:        1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Block must be between 1 and 10"))
	})

	t.Run("WarehousesID is required", func(t *testing.T) {
		ls := entity.Location{
			Shelf:             1,
			Block:             1,
			ZoneID:            1,
			WarehousesID: 		0, // ผิดตรงนี้
			LocationStatusID:  1,
			EmployeeID:        1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("WarehousesID is required"))
	})

	t.Run("ZoneID is required", func(t *testing.T) {
		ls := entity.Location{
			Shelf:             1,
			Block:             1,
			ZoneID:            0, // ผิดตรงนี้
			WarehousesID: 		1,
			LocationStatusID:  1,
			EmployeeID:        1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("ZoneID is required"))
	})

	t.Run("LocationStatusID is required", func(t *testing.T) {
		ls := entity.Location{
			Shelf:             1,
			Block:             1,
			WarehousesID: 		1,
			ZoneID:            1, 
			LocationStatusID:  0, // ผิดตรงนี้
			EmployeeID:        1,
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("LocationStatusID is required"))
	})

	t.Run("EmployeeID is required", func(t *testing.T) {
		ls := entity.Location{
			Shelf:             1,
			Block:             1,
			WarehousesID: 		1,
			ZoneID:            1,
			LocationStatusID:  1,
			EmployeeID:        0, // ผิดตรงนี้
		}

		ok, err := govalidator.ValidateStruct(ls)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("EmployeeID is required"))
	})

	t.Run("Valid Location", func(t *testing.T) {
		ls := entity.Location{
			Shelf:             2,
			Block:             5,
			WarehousesID: 		1,
			ZoneID:            1,
			LocationStatusID:  1,
			EmployeeID:        1,
		}

		ok, err := govalidator.ValidateStruct(ls)
		
		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
}
