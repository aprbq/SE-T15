package test

import (
	"testing"
	"time"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
	"github.com/sut67/team15/entity"
)

func TestTransaction(t *testing.T) {
	g := NewGomegaWithT(t)

	t.Run(`Check all required fields for Transaction`, func(t *testing.T) {
		transaction := entity.Transaction{
			Quantity:          100,
			ProductID:         1,
			TransactionDate:   time.Now(),
			TransactionTypeID: 1,
			EmployeeID:      3,
		}

		ok, err := govalidator.ValidateStruct(transaction)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
	})
}

func TestQuantity(t *testing.T) {
	g := NewGomegaWithT(t)
	t.Run(`Quantity is required`, func(t *testing.T) {
		transaction := entity.Transaction{
			Quantity:          0,
			ProductID:         1,
			TransactionDate:   time.Now(),
			TransactionTypeID: 1,
			EmployeeID:      3,
		}

		ok, err := govalidator.ValidateStruct(transaction)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Quantity is required"))
	})
}

func TestTransactionDate(t *testing.T) {
    g := NewGomegaWithT(t)

    t.Run("Transaction Date is required", func(t *testing.T) {
        transaction := entity.Transaction{
            Quantity:        5000,
            TransactionDate: time.Time{}, // ใช้ค่าว่างเพื่อตรวจสอบ required
            ProductID:       1,
            EmployeeID:      3,
            TransactionTypeID: 2,
        }

        ok, err := govalidator.ValidateStruct(transaction)

        g.Expect(ok).To(BeFalse())  // ค่าควรจะเป็น false
        g.Expect(err).NotTo(BeNil()) // ต้องมี error
        g.Expect(err.Error()).To(ContainSubstring("Transaction Date is required"))
    })
}


func TestTransactionTypeID(t *testing.T) {
	g := NewGomegaWithT(t)
	t.Run(`Transaction Type is required`, func(t *testing.T) {
		transaction := entity.Transaction{
            Quantity:        5000,
            TransactionDate: time.Now(), 
            ProductID:       1,
            EmployeeID:      3,
            TransactionTypeID: 0, // ใช้ค่าว่างเพื่อตรวจสอบ required
        }

		ok, err := govalidator.ValidateStruct(transaction)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Transaction Type is required"))
	})
}

func TestProductID(t *testing.T) {
	g := NewGomegaWithT(t)
	t.Run(`Transaction Product is required`, func(t *testing.T) {
		transaction := entity.Transaction{
			Quantity:          2000,
			ProductID:         0,
			TransactionDate:   time.Now(),
			TransactionTypeID: 1,
		}

		ok, err := govalidator.ValidateStruct(transaction)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Transaction Product is required"))
	})
}