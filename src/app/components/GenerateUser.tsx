import { useState } from "react";
import { Plus, FileText, QrCode, Mail } from "lucide-react";
import { useApp } from "../context/AppContext";

export function GenerateUser() {
  const { generateVouchers, loading, showNotification } = useApp();
  const [formData, setFormData] = useState({
    qty: "1",
    server: "all",
    userMode: "username-password",
    nameLength: "6",
    prefix: "",
    character: "random-abc2345",
    profile: "15d",
    timeLimit: "",
    dataLimit: "",
    comment: "",
    validity: "",
  });

  const [generatedVouchers, setGeneratedVouchers] = useState<any[]>([]);

  const [lastGenerate, setLastGenerate] = useState<any>(null);

  const characterOptions = [
    "Random abc2345",
    "Random ABCD2345",
    "Random aBcD2345",
    "Random 5ab2c34d",
    "Random 5AB2C34D",
    "Random 5aBb2c34D",
    "Random 1234",
  ];

  const handleGenerateVouchers = async () => {
    try {
      await generateVouchers(parseInt(formData.qty), {
        profile: formData.profile,
        nameLength: parseInt(formData.nameLength),
        prefix: formData.prefix,
        character: formData.character,
        timeLimit: formData.timeLimit,
        dataLimit: formData.dataLimit,
        comment: formData.comment
      });
      
      // Update last generate info
      setLastGenerate({
        code: Date.now().toString().slice(-6),
        date: new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: '2-digit' }).replace('/', '.').replace('/', '.'),
        profile: formData.profile,
        validity: formData.profile,
        timeLimit: formData.timeLimit || '-',
        dataLimit: formData.dataLimit || '',
        price: "QR",
        sellingPrice: "QR",
        lockUser: "Enable",
      });
    } catch (error) {
      console.error('Failed to generate vouchers:', error);
    }
  };

  const handlePrint = () => {
    window.print();
    showNotification('Print dialog opened', 'info');
  };

  const handleQRGeneration = () => {
    showNotification('QR codes generated for all vouchers', 'success');
  };

  const handleEmail = () => {
    showNotification('Email functionality coming soon', 'info');
  };

  const handleUserList = () => {
    window.location.href = '/users';
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generate User Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="bg-emerald-500 text-white px-6 py-4 rounded-t-lg">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Generate User
              </h2>
            </div>

            <div className="p-6">
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 mb-6">
                <button 
                  onClick={handleUserList}
                  className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  User List
                </button>
                <button 
                  onClick={handleUserList}
                  className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                >
                  User List
                </button>
                <button 
                  onClick={handleGenerateVouchers}
                  disabled={loading}
                  className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Generating...' : 'Generate'}
                </button>
                <button 
                  onClick={handlePrint}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Print
                </button>
                <button 
                  onClick={handleQRGeneration}
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-2"
                >
                  <QrCode className="w-4 h-4" />
                  QR
                </button>
                <button 
                  onClick={handleEmail}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  Email
                </button>
              </div>

              {/* Form */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Qty
                    </label>
                    <input
                      type="number"
                      value={formData.qty}
                      onChange={(e) =>
                        setFormData({ ...formData, qty: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Server
                    </label>
                    <select
                      value={formData.server}
                      onChange={(e) =>
                        setFormData({ ...formData, server: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="all">all</option>
                      <option value="server1">Server 1</option>
                      <option value="server2">Server 2</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      User Mode
                    </label>
                    <select
                      value={formData.userMode}
                      onChange={(e) =>
                        setFormData({ ...formData, userMode: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="username-password">Username = Password</option>
                      <option value="username-only">Username Only</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name Length
                    </label>
                    <select
                      value={formData.nameLength}
                      onChange={(e) =>
                        setFormData({ ...formData, nameLength: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="4">4</option>
                      <option value="5">5</option>
                      <option value="6">6</option>
                      <option value="7">7</option>
                      <option value="8">8</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prefix
                    </label>
                    <input
                      type="text"
                      value={formData.prefix}
                      onChange={(e) =>
                        setFormData({ ...formData, prefix: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Character
                    </label>
                    <select
                      value={formData.character}
                      onChange={(e) =>
                        setFormData({ ...formData, character: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      {characterOptions.map((option) => (
                        <option key={option} value={option.toLowerCase().replace(/ /g, "-")}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Profile
                    </label>
                    <select
                      value={formData.profile}
                      onChange={(e) =>
                        setFormData({ ...formData, profile: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="15d">15 Days</option>
                      <option value="20d">20 Days</option>
                      <option value="30d">30 Days</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Time Limit
                    </label>
                    <input
                      type="text"
                      value={formData.timeLimit}
                      onChange={(e) =>
                        setFormData({ ...formData, timeLimit: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Data Limit
                    </label>
                    <input
                      type="text"
                      value={formData.dataLimit}
                      onChange={(e) =>
                        setFormData({ ...formData, dataLimit: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Comment
                    </label>
                    <input
                      type="text"
                      value={formData.comment}
                      onChange={(e) =>
                        setFormData({ ...formData, comment: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <button 
                  onClick={handleGenerateVouchers}
                  disabled={loading}
                  className="w-full bg-emerald-500 text-white py-3 rounded-lg hover:bg-emerald-600 transition-colors font-semibold disabled:opacity-50"
                >
                  {loading ? 'Generating Vouchers...' : 'Generate Vouchers'}
                </button>
              </div>
            </div>
          </div>

          {/* Usage Instructions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mt-6 p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Usage Information</h3>
            <div className="text-sm text-gray-700 space-y-2">
              <p>
                <strong>Format Time Limit:</strong> [wdhm] Example: 5w = 5weeks, 30d = 30days, 12h = 12hours, 4w3d = 31days.
              </p>
              <p>
                <strong>Add User with Time Limit:</strong> Should Time Limit = Validity.
              </p>
            </div>
          </div>
        </div>

        {/* Last Generate Info */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="bg-emerald-500 text-white px-6 py-4 rounded-t-lg">
              <h2 className="text-lg font-semibold">Last Generate</h2>
            </div>

            <div className="p-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Generate Code</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {lastGenerate.code}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Date</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {lastGenerate.date}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Profile</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {lastGenerate.profile}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Validity</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {lastGenerate.validity}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Time Limit</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {lastGenerate.timeLimit}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Data Limit</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {lastGenerate.dataLimit || "-"}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Price</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {lastGenerate.price}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Selling Price</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {lastGenerate.sellingPrice}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-gray-600">Lock User</span>
                  <span className="text-sm font-semibold text-emerald-600">
                    {lastGenerate.lockUser}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
