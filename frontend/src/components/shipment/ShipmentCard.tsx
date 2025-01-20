import React, { useState } from "react";
import { Package, Calendar, User, Truck, Trash2 } from "lucide-react";
import { formatDate } from "../../utils/dateUtils";

interface ShipmentCardProps {
  number: string;
  status: string;
  destination: string;
  date: string;
  items: number;
  onDelete?: () => void;
  onEditStatus?: () => void;
  onDetails?: () => void;
}

const statusColors = {
  "pending": "bg-yellow-500",
  "in-transit": "bg-blue-500",
  "delivered": "bg-green-500 cursor-not-allowed",
};

const statusLabels = {
  "pending": "Pending",
  "in-transit": "In Transit",
  "delivered": "Delivered",
};

export const ShipmentCard: React.FC<ShipmentCardProps> = ({
  number,
  status,
  destination,
  date,
  items,
  onDelete,
  onEditStatus,
  onDetails,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getStatusColor = (status: string) =>
    statusColors[status as keyof typeof statusColors] || "bg-gray-500";

  const getStatusLabel = (status: string) =>
    statusLabels[status as keyof typeof statusLabels] || "Unknown";
  const DeliveryDate = new Date(date);
  // Check if the status is 'delivered' to disable the Edit Status button
  const isDelivered = status === "delivered";
  const isNotEditable = status === "delivered" || status === "in-transit";

  return (
    <div
      className="relative backdrop-blur-lg rounded-xl p-6 hover:bg-zinc-300 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-blue-500 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-2 text-lg">
          <Package className="w-5 h-5 text-blue-600" />
          <button onClick={onDetails}>
            <span className="text-blue-700 font-medium ">#{number}</span>
          </button>
        </div>
        <button onClick={onEditStatus} disabled={isDelivered}>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
              status
            )} bg-opacity-20 text-black`}
          >
            {getStatusLabel(status)}
          </span>
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center space-x-3 text-black">
          <User className="w-4 h-4" />
          <span>{destination}</span>
        </div>
        <div className="flex items-center space-x-3 text-black font-medium">
          <Calendar className="w-4 h-4" />
          <span>
            {formatDate(DeliveryDate).includes("January 1, 1")
              ? "not yet delivery"
              : formatDate(DeliveryDate)}
          </span>
        </div>
        <div className="flex items-center space-x-3 text-black">
          <Truck className="w-4 h-4" />
          <span>{items} items</span>
        </div>
      </div>

      {isHovered && onDelete && !isNotEditable && (
        <div className="absolute bottom-4 right-4">
          <button
            onClick={onDelete}
            disabled={isNotEditable}
            className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500 transition-colors duration-200"
            title="Delete shipment"
          >
            <Trash2 className="w-4 h-4 text-white" />
          </button>
        </div>
      )}
    </div>
  );
};
