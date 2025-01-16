import React from 'react';
import { Package, Truck, Clock, CheckCircle } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, change, trend }) => (
  <div className="bg-zinc-100 backdrop-blur-lg rounded-xl p-6 border border-zinc-100">
    <div className="flex items-center justify-between">
      <div className="text-blue-600">{icon}</div>
      <span className={`${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
        {change}
      </span>
    </div>
    <div className="mt-4">
      <h3 className="text-3xl font-bold text-blue-500">{value}</h3>
      <p className="text-black text-sm mt-1">{label}</p>
    </div>
  </div>
);

export const ShipmentStats: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        icon={<Package className="w-6 h-6" />}
        label="Total Shipments"
        value="2,847"
        change="+12.5%"
        trend="up"
      />
      <StatCard
        icon={<Truck className="w-6 h-6" />}
        label="In Transit"
        value="384"
        change="+8.2%"
        trend="up"
      />
      <StatCard
        icon={<Clock className="w-6 h-6" />}
        label="Pending"
        value="167"
        change="-5.1%"
        trend="down"
      />
      <StatCard
        icon={<CheckCircle className="w-6 h-6" />}
        label="Delivered"
        value="2,296"
        change="+15.3%"
        trend="up"
      />
    </div>
  );
}