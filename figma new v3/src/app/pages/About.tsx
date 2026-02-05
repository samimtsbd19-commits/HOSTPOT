import { Info } from "lucide-react";

export function About() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Info className="w-6 h-6" />
        <h1 className="text-2xl font-bold">About</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">SKYNITY</h2>
        <p className="text-center text-gray-600 mb-6">
          Hotspot Management System
        </p>

        <div className="space-y-4">
          <div className="border-t pt-4">
            <p className="text-sm text-gray-600">Version</p>
            <p className="font-medium">1.0.0</p>
          </div>
          <div className="border-t pt-4">
            <p className="text-sm text-gray-600">Release Date</p>
            <p className="font-medium">February 2026</p>
          </div>
          <div className="border-t pt-4">
            <p className="text-sm text-gray-600">Description</p>
            <p className="font-medium">
              A comprehensive hotspot management system for managing users,
              monitoring traffic, and generating reports.
            </p>
          </div>
          <div className="border-t pt-4">
            <p className="text-sm text-gray-600">Features</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Active hotspot management</li>
              <li>User and profile management</li>
              <li>Real-time traffic monitoring</li>
              <li>Live activity reports</li>
              <li>Server lock mode</li>
              <li>Detailed logging system</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
