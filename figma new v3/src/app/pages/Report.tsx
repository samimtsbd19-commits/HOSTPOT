import { FileText } from "lucide-react";
import { Button } from "../components/ui/button";

export function Report() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <FileText className="w-6 h-6" />
        <h1 className="text-2xl font-bold">Reports</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Generate Reports</h2>
        <p className="text-gray-600 mb-6">
          Generate detailed reports about hotspot usage, user activity, and traffic
          statistics.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">Daily Report</h3>
            <p className="text-sm text-gray-600 mb-4">
              Generate a report for today's activity
            </p>
            <Button className="w-full">Generate</Button>
          </div>
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">Weekly Report</h3>
            <p className="text-sm text-gray-600 mb-4">
              Generate a report for this week
            </p>
            <Button className="w-full">Generate</Button>
          </div>
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">Monthly Report</h3>
            <p className="text-sm text-gray-600 mb-4">
              Generate a report for this month
            </p>
            <Button className="w-full">Generate</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
