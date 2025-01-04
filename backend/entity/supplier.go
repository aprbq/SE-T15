package entity

import "gorm.io/gorm"

type Supplier struct {
	gorm.Model

	SupplierName 		string
	ContactName  		string
	SupplierAddress 	string
	SupplierTel			string
	SupplierEmail		string
	EmployeeID uint
	Employee   Employee `gorm:"foreignKey:EmployeeID"`
	
	Product []Product `gorm:"foreignKey:SupplierID"`
}
