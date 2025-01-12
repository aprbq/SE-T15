// Mock data for testing
import { OrderInterface } from "../interfaces/InterfaceFull";
export const mockOrders: OrderInterface[] = [
  {
    ID: 1,
    Number: "ORD-2024-001",
    Price: 1500.00,
    OrderStatusID: 1,
    OrderStatus: { ID: 1, OrderName: "Pending" },
    OrderItem: [
      { ID: 1, Quantity: 2, Price: 750.00, OrderID: 1, ProductID: 101 },
      { ID: 2, Quantity: 3, Price: 750.00, OrderID: 1, ProductID: 102 }
    ],
    EmployeeID: 1,
    Employee: { ID: 1, E_FirstName: "John Doe" },
    CustomerID: 1,
    Customer: { ID: 1, FirstName: "Acme Corporation" },
    ShipmentID: 1,
    Shipment: {
      ID: 1,
      Number: "SHP-2024-001",
      DeliveryDate: "2024-03-20",
      Quantity: 5,
      ShipStatusID: 1,
      ShipStatus: { ID: 1, ShipName: "Pending" },
      EmployeeID: 1,
      Employee: { ID: 1, E_FirstName: "John Doe" }
    }
  },
  {
    ID: 2,
    Number: "ORD-2024-002",
    Price: 2300.00,
    OrderStatusID: 2,
    OrderStatus: { ID: 2, OrderName: "Processing" },
    OrderItem: [
      { ID: 3, Quantity: 1, Price: 1000.00, OrderID: 2, ProductID: 103 },
      { ID: 4, Quantity: 2, Price: 1300.00, OrderID: 2, ProductID: 104 }
    ],
    EmployeeID: 2,
    Employee: { ID: 2, E_FirstName: "Jane Smith" },
    CustomerID: 2,
    Customer: { ID: 2, FirstName: "TechCorp Inc" },
    ShipmentID: 2,
    Shipment: {
      ID: 2,
      Number: "SHP-2024-002",
      DeliveryDate: "2024-03-21",
      Quantity: 3,
      ShipStatusID: 1,
      ShipStatus: { ID: 1, ShipName: "Pending" },
      EmployeeID: 2,
      Employee: { ID: 2, E_FirstName: "Jane Smith" }
    }
  }
];