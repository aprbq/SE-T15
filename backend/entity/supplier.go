package entity

import "gorm.io/gorm"

type Supplier struct {
	gorm.Model

	SupplierName 		string	`gorm:"uniqueIndex" valid:"required~SupplierName is required"`
	ContactName  		string	`valid:"required~ContactName is required"`
	SupplierAddress 	string	`valid:"required~SupplierAddress is required"`
	SupplierTel			string `gorm:"uniqueIndex" valid:"required~SupplierTel is required.,stringlength(10|10)~SupplierTel length is not 10 digits."`
	SupplierEmail		string `gorm:"uniqueIndex" valid:"required~SupplierEmail is required.,email~Invalid email format."`
	EmployeeID uint	`valid:"required~EmployeeID is required"`
	Employee   Employee `gorm:"foreignKey:EmployeeID" valid:"-"`
	
	Product []Product `gorm:"foreignKey:SupplierID"`
}
