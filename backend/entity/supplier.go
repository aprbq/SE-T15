package entity

import "gorm.io/gorm"

type Supplier struct {
	gorm.Model

	SupplierName 		string
	ContactName  		string
	SupplierAddress 	string
	SupplierTel			string
	SupplierEmail		string
	
	Product []Product `gorm:"foreignKey:SupplierID"`
}
