import { useState } from "react";
import { Package, Plus, Edit, Trash2, Check, X } from "lucide-react";
import { PACKAGES } from "../constants";

export function Packages() {
  const [packages] = useState(PACKAGES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPackage, setNewPackage] = useState({
    name: "",
    profile: "",
    validity: "",
    price: "",
    dataLimit: "",
    speedLimit: "",
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Header */}
        <div className="bg-emerald-500 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Package className="w-5 h-5" />
            Package Management
          </h2>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-white text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Package
          </button>
        </div>

        {/* Packages Grid */}
        <div className="p-6">
          {packages.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Packages Available</h3>
              <p className="text-gray-600">Create packages to offer different subscription plans.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`border-2 rounded-lg p-6 transition-all ${
                    pkg.popular
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-gray-300 bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {pkg.name}
                      </h3>
                      <p className="text-sm text-gray-600">Profile: {pkg.profile}</p>
                    </div>
                    {pkg.popular && (
                      <span className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
                        <Check className="w-4 h-4" />
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Duration:</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {pkg.duration} days
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Data Limit:</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {pkg.dataLimit}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Speed Limit:</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {pkg.speedLimit}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                      <span className="text-sm text-gray-600">Price:</span>
                      <span className="text-xl font-bold text-emerald-600">
                        AED {pkg.price}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                    <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Statistics */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Total Packages</p>
              <p className="text-2xl font-bold text-gray-900">{packages.length}</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Popular Packages</p>
              <p className="text-2xl font-bold text-emerald-600">
                {packages.filter((p) => p.popular).length}
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Trial Package</p>
              <p className="text-2xl font-bold text-gray-500">
                {packages.filter((p) => p.id === 'trial').length > 0 ? '1' : '0'}
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Avg. Price</p>
              <p className="text-2xl font-bold text-blue-600">
                AED{" "}
                {packages.length > 0
                  ? Math.round(
                      packages.reduce((sum, p) => sum + p.price, 0) /
                        packages.length
                    )
                  : 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Package Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="bg-emerald-500 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
              <h3 className="font-semibold">Add New Package</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-white hover:bg-emerald-600 rounded p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Package Name
                </label>
                <input
                  type="text"
                  value={newPackage.name}
                  onChange={(e) =>
                    setNewPackage({ ...newPackage, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="e.g., Weekly Package"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile
                </label>
                <input
                  type="text"
                  value={newPackage.profile}
                  onChange={(e) =>
                    setNewPackage({ ...newPackage, profile: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="e.g., 7d"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Validity
                </label>
                <input
                  type="text"
                  value={newPackage.validity}
                  onChange={(e) =>
                    setNewPackage({ ...newPackage, validity: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="e.g., 7d"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price (AE)
                </label>
                <input
                  type="number"
                  value={newPackage.price}
                  onChange={(e) =>
                    setNewPackage({ ...newPackage, price: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="e.g., 35"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors">
                  Add Package
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
