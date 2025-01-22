export interface EmployeeInterface {
	ID?: number;
	E_FirstName?: string;
	E_LastName?: string;
	Avatar?: string;
	Number?: string;
	Email?: string;
	Password?: string;
	Address?: string;
	StartDate?: string;
	AccessLevel?: string;
	GenderID?: number;
	Gender?: GendersInterface;
	PositionID?: number;
	Position?: PositionsInterface;
	WarehouseID?: number;
	Warehouse?: WarehousesInterface;
  }

export interface CustomerInterface {
	ID: number;
	FirstName?: string;
	LastName?: string;
	Avatar?: string;
	Number?: string;
	Email?: string;
	Password?: string;
	Address?: string;
	GenderID?: number;
	Gender?: GendersInterface;
  }

export interface GendersInterface {
    ID?: number;
    Gender: string;
  }

export interface PositionsInterface {
    ID?: number;
    Position: string;
  }

export interface WarehousesInterface {
    ID?: number;
    Warehouse_name: string;
  }
//=====================Order==================//
export interface FilterOptions {
    status: string;
    search: string;
}

export interface OrderStatusInterface {
	ID: number;
	OrderName: string;
}

export interface OrderItemInterface {
	ID?: number;
	Quantity: number;
	Price: number;
	OrderID?: number;
	ProductID: number;
}

export interface OrderItemUpdateInterface {
	ID?: number;
	Quantity: number;
	Price: number;
	OrderID?: number;
	ProductID?: number;
}

export interface OrderInterface {
	CreatedAt: string; 
	ID?: number;
	Number: string;
	Price: number;
	OrderStatusID?: number;
	OrderStatus: OrderStatusInterface;
	OrderItem: OrderItemInterface[];
	EmployeeID?: number;
	Employee: EmployeeShipmentInterface;
	ShipmentID?: number;
	Shipment: ShipmentInterface;
	CustomerID: number;
	Customer: CustomerShipmentInterface;
}

export interface OrderSaveInterface {
	ID: number;
	Number: string;
	Price: number;
	OrderStatusID: number;
	EmployeeID: number;
	CustomerID: number;
	OrderItem: {
		ProductID: number;
		Quantity: number;
		Price: number;
	  }[];
}
export interface CategoryOrderInterface {
	ID?: number;
	NameCategory: string;
}

export interface ProductOrderInterface {
	ID: number;
	ProductName: string;
	ProductPrice: number;
	CategoryID?: number;
	Category: CategoryOrderInterface;
	EmployeeID?: number;
	Employee: EmployeeInterface;
	SupplierID?: number;
	Supplier: SupplierInterface;
}

//=====================Shipment==================//
export interface ShipmentStatus {
	ID: number;
	ShipName: string;
}

export interface ShipmentInterface {
	ID?: number;
	Number: string;
	DeliveryDate: string;
	Quantity: number;
	Order: OrderInterface[];
	ShipStatusID: number;
	ShipStatus: ShipmentStatus;
	EmployeeID: number;
	Employee: EmployeeShipmentInterface;
}   

export interface ShipmentSaveInterface {
	ID?: number;
	Number: string;
	DeliveryDate: string;
	Quantity: number;
	ShipStatusID: number;
	ShipStatus: ShipmentStatus;
	EmployeeID: number;
	Employee: EmployeeShipmentInterface;
}   

export interface CustomerShipmentInterface {
	ID: number;
	FirstName: string;
	LastName?: string;
	Avatar?: string;
	Number?: string;
	Email?: string;
	Password?: string;
	Address?: string;
	GenderID?: number;
	Gender?: GendersInterface;
  }

  export interface EmployeeShipmentInterface {
	ID: number;
	E_FirstName: string;
	E_LastName: string;
	Avatar: string;
	Number: string;
	Email: string;
	Password: string;
	Address: string;
	StartDate: string;
	AccessLevel: string;
	GenderID: number;
	Gender: GendersInterface;
	PositionID: string;
	Position: PositionsInterface;
	WarehouseID: string;
	Warehouse: WarehousesInterface;
  }

//=====================Location==================//
export interface LocationInterface {
	ID?: number;
    Shelf?: number;
	Block?: number;
	WarehousesID?: number;
	ZoneID?: number;
	LocationStatusID?: number;
	EmployeeID?: number;
	ProductID?: number;
	Quantity?: number;

	ProductLocation?: ProductLocationInterface[];

}
export interface LocationStatusInterface {
	ID?: number;
    StatusName?: string;

}
export interface ProductLocationInterface {
	ID?: number;
	Quantity?: number;
	ProductID?: number;
	LocationID?: number;
	Product?: {
		ProductName?: string; 
	};
}
export interface ZoneInterface {
	ID?: number;
    ZoneName?: string;

}
//=====================Supplier==================//
export interface SupplierInterface {
	ID?: number;
    SupplierName?: string;
	ContactName?: string;
	SupplierAddress?: string;
	SupplierTel?: string;
	SupplierEmail?: string;
	EmployeeID?: number;
}

//=====================category==================//
export interface CategoryInterface {
    ID?: number;
    NameCategory?: string;
}
//=====================product==================//
export interface ProductInterface {
	ID?: number;
	ProductName?: string;
	ProductPrice?: number;
	EmployeeID?: number;
	CategoryID?: number;
	SupplierID?: number;
	Supplier?: {
		SupplierName?: string; 
	};

  }

//=====================transaction==================//
export interface TransactionType {
    ID?: number;
    TransactionTypeName?: string;
}

export interface TransactionInterface {
	ID?: number;
	Quantity?: number;
	TransactionDate?: string;
	ProductID?: number;
	TransactionTypeID?: number;
}
//=====================warehouse==================//

export interface ProvinceInterface {
  ID?: number;
  province?: string;
}

export interface WarehousesInterface {
  [x: string]: any;
  ID?: number;
  WarehouseName?: string;
  WarehouseTypeID?: number;
  WarehouseStatusID?: number;
  Capacity?: number;
  Address?: string;
  Zipcode?: string;
  ProvinceID?: number;

}

export interface WarehouseStatusesInterface {
  ID?: number;
  warehouse_status?: string;
}

export interface WarehouseTypesInterface {
  ID?: number;
  warehouse_type?: string;
}

export interface InventoryCountsInterface {
  ID?: number;
  WarehouseID: any;
  ProductID?: number;
	counted_quantity?: number;
	Remark?: string;
}