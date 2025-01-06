export interface OrderItem {
    id?: number;
    quantity?: string;
    price?: number;
    order_id?: number;
    product_id?: number;
}   

export interface Customer {
  ID: number;
  FirstName: string;
  LastName: string;
}

export interface Employee {
  ID: number;
  E_FirstName: string;
  E_LastName: string;
}

export interface OrderStatus {
  ID: number;
  order_name: string;
}

export interface Order {
  ID?: number;
  Number?: string;
  price?: number;
  order_status_id?: number;
  employee_id?: number;
  shipment_id?: number;
  customer_id?: number;
  Customer?: Customer; // เพิ่มข้อมูล Customer
  Employee?: Employee; // เพิ่มข้อมูล Employee
  OrderStatus?: OrderStatus; // เพิ่มข้อมูล OrderStatus
}


export interface Bill {
  id?: number;
  amount?: number;
  order_id?: number;
  customer_id?: number;
}   

export interface OrderStatus {
  id?: number;
  name?: string;
}   

export interface FilterOptions {
    status: string;
    search: string;
}

export interface ShipmentStatus {
  id?: number;
  name?: string;
}

export interface Shipment {
  id?: number;
  delivery_date?: string;
  quantity?: number;
  shipment_status_id?: number;
  employee_id?: number;
}   

export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    stockLevel: number;
  }
  
  export interface Customer {
    id: string;
    name: string;
    email: string;
    address: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
  }
