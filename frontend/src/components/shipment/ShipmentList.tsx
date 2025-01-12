import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Plus } from 'lucide-react';
import { ShipmentCard } from '../shipment/ShipmentCard';
import { ShipmentStats } from '../shipment/ShipmentStats';
import { ShipmentInterface, ShipmentStatus } from '../../interfaces/InterfaceFull';

const ShipmentList = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [shipments, setShipments] = React.useState<ShipmentInterface[]>([
    {
        ID: 1,
        Number: "SHP-2024-001",
        DeliveryDate: "2024-03-15",
        Quantity: 12,
        ShipStatusID: 1,
        ShipStatus: { ID: 1, ShipName: "In Transit" },
        EmployeeID: 1,
        Employee: {
          ID: 1,
          E_FirstName: "John",
          E_LastName: "Doe",
          Avatar: "john_doe_avatar.png",
          Number: "12345",
          Email: "john.doe@example.com",
          Password: "securepassword123",
          Address: "123 Main Street, City, Country",
          StartDate: "2022-01-15",
          AccessLevel: "Manager",
          GenderID: 1,
          Gender: { ID: 1, GenderName: "Male" },
          PositionID: "P001",
          Position: { ID: "P001", PositionName: "Logistics Manager" },
          WarehouseID: "W001",
          Warehouse: { ID: "W001", WarehouseName: "Main Warehouse" },
        },
      },
      {
        ID: 2,
        Number: "SHP-2024-002",
        DeliveryDate: "2024-03-16",
        Quantity: 8,
        ShipStatusID: 2,
        ShipStatus: { ID: 2, ShipName: "Pending" },
        EmployeeID: 2,
        Employee: {
          ID: 2,
          E_FirstName: "Jane",
          E_LastName: "Smith",
          Avatar: "jane_smith_avatar.png",
          Number: "67890",
          Email: "jane.smith@example.com",
          Password: "securepassword456",
          Address: "456 Oak Avenue, City, Country",
          StartDate: "2023-05-20",
          AccessLevel: "Supervisor",
          GenderID: 2,
          Gender: { ID: 2, GenderName: "Female" },
          PositionID: "P002",
          Position: { ID: "P002", PositionName: "Supervisor" },
          WarehouseID: "W002",
          Warehouse: { ID: "W002", WarehouseName: "Secondary Warehouse" },
        },
      },
      {
        ID: 3,
        Number: "SHP-2024-003",
        DeliveryDate: "2024-03-14",
        Quantity: 15,
        ShipStatusID: 3,
        ShipStatus: { ID: 3, ShipName: "Delivered" },
        EmployeeID: 3,
        Employee: {
          ID: 3,
          E_FirstName: "Mike",
          E_LastName: "Johnson",
          Avatar: "mike_johnson_avatar.png",
          Number: "11223",
          Email: "mike.johnson@example.com",
          Password: "securepassword789",
          Address: "789 Pine Road, City, Country",
          StartDate: "2021-08-10",
          AccessLevel: "Worker",
          GenderID: 1,
          Gender: { ID: 1, GenderName: "Male" },
          PositionID: "P003",
          Position: { ID: 3, PositionName: "Worker" },
          WarehouseID: "W003",
          Warehouse: { ID: 3, WarehouseName: "Third Warehouse" },
        },
      },
  ]);

  const handleDeleteShipment = (shipmentId: number) => {
    if (window.confirm('Are you sure you want to delete this shipment?')) {
      setShipments(shipments.filter(shipment => shipment.ID !== shipmentId));
    }
  };

  const getStatusType = (shipStatus: ShipmentStatus): 'pending' | 'in-transit' | 'delivered' => {
    const status = shipStatus.ShipName.toLowerCase();
    if (status === 'in transit') return 'in-transit';
    if (status === 'delivered') return 'delivered';
    return 'pending';
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-blue-600 mb-2">Shipment Management</h1>
            <p className="text-blue-600">Track and manage your warehouse shipments</p>
          </div>
          <button 
            onClick={() => navigate('/shipment/newshipment')}
            className="mt-4 md:mt-0 flex items-center space-x-2 bg-blue-700 hover:text-zinc-300 text-white px-4 py-2 rounded-lg transition-colors duration-200"
          >
            <Plus className="w-5 h-5" />
            <span>New Shipment</span>
          </button>
        </div>

        <ShipmentStats />

        <div className="mt-12 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black w-5 h-5" />
              <input
                type="text"
                placeholder="Search shipments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-black rounded-lg text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 bg-zinc-100 rounded-lg text-black hover:bg-zinc-300 transition-colors duration-200">
              <Filter className="w-5 h-5" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shipments.map((shipment) => (
            <ShipmentCard 
              key={shipment.ID}
              id={shipment.Number}
              status={getStatusType(shipment.ShipStatus)}
              destination={shipment.Employee.E_FirstName}
              date={shipment.DeliveryDate}
              items={shipment.Quantity}
              onDelete={() => handleDeleteShipment(shipment.ID!)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShipmentList;