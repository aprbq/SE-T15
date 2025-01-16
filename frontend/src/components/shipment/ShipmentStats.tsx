import React from 'react';
import { Package, Truck, Clock, CheckCircle } from 'lucide-react';
import { ShipmentInterface } from '../../interfaces/InterfaceFull';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

interface ShipmentStatsProps {
  shipments: ShipmentInterface[]; // Add shipments prop with the ShipmentInterface type
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value }) => (
  <div className="relative bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-blue-500">
    {/* ไอคอน */}
    <div className="absolute top-4 right-4 text-white bg-blue-600 p-2 rounded-full shadow-md">
      {icon}
    </div>

    {/* ข้อมูล */}
    <div className="flex flex-col items-start justify-between">
      <h3 className="text-4xl font-extrabold tracking-tight">{value}</h3>
      <p className="text-lg mt-2">{label}</p>
    </div>

    {/* แถบไฮไลต์ */}
    <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-green-400 via-yellow-500 to-red-500 rounded-b-xl"></div>
  </div>
);

export const ShipmentStats: React.FC<ShipmentStatsProps> = ({ shipments }) => {
  const totalStatus = shipments.length;
  const totalStatus1 = shipments.filter((shipment) => shipment.ShipStatusID === 1).length;
  const totalStatus2 = shipments.filter((shipment) => shipment.ShipStatusID === 2).length;
  const totalStatus3 = shipments.filter((shipment) => shipment.ShipStatusID === 3).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        icon={<Package className="w-6 h-6" />}
        label="Total Shipments"
        value={String(totalStatus)}
      />
      <StatCard
        icon={<Truck className="w-6 h-6" />}
        label="In Transit"
        value={String(totalStatus2)}
      />
      <StatCard
        icon={<Clock className="w-6 h-6" />}
        label="Pending"
        value={String(totalStatus1)}
      />
      <StatCard
        icon={<CheckCircle className="w-6 h-6" />}
        label="Delivered"
        value={String(totalStatus3)}
      />
    </div>
  );
};
