import { Ticket } from "lucide-react";
import { Button } from "../components/ui/button";

export function Vouchers() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Ticket className="w-6 h-6" />
        <h1 className="text-2xl font-bold">Vouchers</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Voucher management coming soon...</p>
      </div>
    </div>
  );
}
