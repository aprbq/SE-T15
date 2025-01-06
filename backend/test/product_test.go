package test

import (
	// "testing"

	// "github.com/sut67/team15/entity"
	// "github.com/asaskevich/govalidator"
	// . "github.com/onsi/gomega"
)

// func TestProduct(t *testing.T) {
// 	g := NewGomegaWithT(t)

// 	t.Run(`Check all required fields for Product`, func(t *testing.T) {
// 		product := entity.Product{
// 			ProductName:  "Computer",
// 			ProductPrice: 15000,
// 			CategoryID:   1,
// 		}

// 		ok, err := govalidator.ValidateStruct(product)

// 		g.Expect(ok).To(BeTrue())
// 		g.Expect(err).To(BeNil())
// 	})
// }

// func TestProductName(t *testing.T) {
// 	g := NewGomegaWithT(t)
// 	t.Run(`Product Name is required`, func(t *testing.T) {
// 		product := entity.Product{
// 			ProductName:  "", //ไม่ใส่ชื่อ
// 			ProductPrice: 15000,
// 			CategoryID:   1,
// 		}

// 		ok, err := govalidator.ValidateStruct(product)

// 		g.Expect(ok).NotTo(BeTrue())
// 		g.Expect(err).NotTo(BeNil())
// 		g.Expect(err.Error()).To(Equal("Product Name is required"))
// 	})
// }

// func TestProductPrice(t *testing.T) {
// 	g := NewGomegaWithT(t)
// 	t.Run(`Product Price is required`, func(t *testing.T) {
// 		product := entity.Product{
// 			ProductName:  "Computer",
// 			ProductPrice: 0, //ราคาไม่เท่ากับ 0
// 			CategoryID:   1,
// 		}

// 		ok, err := govalidator.ValidateStruct(product)

// 		g.Expect(ok).NotTo(BeTrue())
// 		g.Expect(err).NotTo(BeNil())
// 		g.Expect(err.Error()).To(Equal("Product Price must be greater than 0"))
// 	})
// }

// func TestProductCategory(t *testing.T) {
// 	g := NewGomegaWithT(t)
// 	t.Run(`Category is required`, func(t *testing.T) {
// 		product := entity.Product{
// 			ProductName:  "Computer",
// 			ProductPrice: 15000,
// 			CategoryID:   0, //Category is required
// 		}

// 		ok, err := govalidator.ValidateStruct(product)

// 		g.Expect(ok).NotTo(BeTrue())
// 		g.Expect(err).NotTo(BeNil())
// 		g.Expect(err.Error()).To(Equal("Category is required"))
// 	})
// }
