import React from 'react';
import { User } from 'lucide-react';
import { CustomerInterface } from '../../../interfaces/InterfaceFull';
import { Link } from 'react-router-dom';  // Import Link component

interface CustomerSelectProps {
  customers: CustomerInterface[];
  selectedCustomerId: string;  // Update to string to match the value of the `select`
  onSelectCustomer: (customerId: string) => void;  // Expect string as input
}

export const CustomerSelect: React.FC<CustomerSelectProps> = ({
  customers,
  selectedCustomerId,
  onSelectCustomer
}) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:bg-slate-200">
      <div className="flex items-center gap-2 mb-2">
        <User className="w-5 h-5 text-blue-600" />
        <h2 className="font-medium">Select Customer</h2>
      </div>
      <select 
        id={"customer"}
        value={selectedCustomerId || ""}  // Ensure it defaults to an empty string if null
        onChange={(e) => onSelectCustomer(e.target.value)}  // Pass string value
        className="w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 hover:bg-slate-200"
      >
        <option value="">Select a customer</option>
        {customers.map((customer) => (
          <option key={customer.ID} value={customer.ID.toString()}>  {/* Ensure ID is a string */}
            {customer.FirstName} {customer.LastName}
          </option>
        ))}
      </select>

      <div className="mt-4 text-center text-gray-600">
        <span>ไม่มี Customer ? </span>
        <Link to="/customer" className="text-blue-500 hover:underline">
          ไปที่ Customer
        </Link>
      </div>
    </div>
  );
}
