package test

import (
	"testing"

	"github.com/asaskevich/govalidator"
	"github.com/sut67/team15/entity"
	. "github.com/onsi/gomega"
)

func TestSupplier(t *testing.T) {
	g := NewGomegaWithT(t)

	t.Run("SupplierName is required", func(t *testing.T) {
		supplier := entity.Supplier{
			SupplierName:    "", // Missing SupplierName
			ContactName:     "John Doe",
			SupplierAddress: "123 Main St",
			SupplierTel:     "0123456789",
			SupplierEmail:   "example@example.com",
			EmployeeID:      1,
		}

		ok, err := govalidator.ValidateStruct(supplier)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err.Error()).To(ContainSubstring("SupplierName is required"))
	})

	t.Run("ContactName is required", func(t *testing.T) {
		supplier := entity.Supplier{
			SupplierName:    "ABC Corp",
			ContactName:     "", // Missing ContactName
			SupplierAddress: "123 Main St",
			SupplierTel:     "0123456789",
			SupplierEmail:   "example@example.com",
			EmployeeID:      1,
		}

		ok, err := govalidator.ValidateStruct(supplier)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err.Error()).To(ContainSubstring("ContactName is required"))
	})

	t.Run("SupplierAddress is required", func(t *testing.T) {
		supplier := entity.Supplier{
			SupplierName:    "ABC Corp",
			ContactName:     "John Doe",
			SupplierAddress: "", // Missing SupplierAddress
			SupplierTel:     "0123456789",
			SupplierEmail:   "example@example.com",
			EmployeeID:      1,
		}

		ok, err := govalidator.ValidateStruct(supplier)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err.Error()).To(ContainSubstring("SupplierAddress is required"))
	})

	t.Run("SupplierTel is required", func(t *testing.T) {
		supplier := entity.Supplier{
			SupplierName:    "ABC Corp",
			ContactName:     "John Doe",
			SupplierAddress: "123 Main St",
			SupplierTel:     "", // Missing SupplierTel
			SupplierEmail:   "example@example.com",
			EmployeeID:      1,
		}

		ok, err := govalidator.ValidateStruct(supplier)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err.Error()).To(ContainSubstring("SupplierTel is required"))
	})

	t.Run("SupplierTel length is not 10 digits", func(t *testing.T) {
		supplier := entity.Supplier{
			SupplierName:    "ABC Corp",
			ContactName:     "John Doe",
			SupplierAddress: "123 Main St",
			SupplierTel:     "123456", // Incorrect length
			SupplierEmail:   "example@example.com",
			EmployeeID:      1,
		}

		ok, err := govalidator.ValidateStruct(supplier)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err.Error()).To(ContainSubstring("SupplierTel length is not 10 digits"))
	})

	t.Run("SupplierEmail is required", func(t *testing.T) {
		supplier := entity.Supplier{
			SupplierName:    "ABC Corp",
			ContactName:     "John Doe",
			SupplierAddress: "123 Main St",
			SupplierTel:     "0123456789",
			SupplierEmail:   "", // Missing SupplierEmail
			EmployeeID:      1,
		}

		ok, err := govalidator.ValidateStruct(supplier)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err.Error()).To(ContainSubstring("SupplierEmail is required"))
	})

	t.Run("Invalid email format", func(t *testing.T) {
		supplier := entity.Supplier{
			SupplierName:    "ABC Corp",
			ContactName:     "John Doe",
			SupplierAddress: "123 Main St",
			SupplierTel:     "0123456789",
			SupplierEmail:   "invalid-email", // Invalid format
			EmployeeID:      1,
		}

		ok, err := govalidator.ValidateStruct(supplier)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err.Error()).To(ContainSubstring("Invalid email format"))
	})

	t.Run("EmployeeID is required", func(t *testing.T) {
		supplier := entity.Supplier{
			SupplierName:    "ABC Corp",
			ContactName:     "John Doe",
			SupplierAddress: "123 Main St",
			SupplierTel:     "0123456789",
			SupplierEmail:   "example@example.com",
			EmployeeID:      0, // Invalid format
		}

		ok, err := govalidator.ValidateStruct(supplier)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("EmployeeID is required"))
	})

	// t.Run("Valid Supplier", func(t *testing.T) {
	// 	supplier := entity.Supplier{
	// 		SupplierName:    "ABC Corp",
	// 		ContactName:     "John Doe",
	// 		SupplierAddress: "123 Main St",
	// 		SupplierTel:     "0123456789",
	// 		SupplierEmail:   "example@example.com",
	// 		EmployeeID:      1,
	// 	}

	// 	ok, err := govalidator.ValidateStruct(supplier)
	// 	g.Expect(ok).To(BeTrue())
	// 	g.Expect(err).To(BeNil())
	// })
}
