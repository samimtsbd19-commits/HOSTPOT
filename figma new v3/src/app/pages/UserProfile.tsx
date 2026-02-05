import { useState } from "react";
import { UserCircle, Plus, Trash2, Edit } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

interface Profile {
  id: string;
  name: string;
  sharedUsers: number;
  rateLimit: string;
  sessionTimeout: string;
  idleTimeout: string;
}

export function UserProfile() {
  const [profiles, setProfiles] = useState<Profile[]>([
    {
      id: "1",
      name: "1Mbps",
      sharedUsers: 1,
      rateLimit: "1M/1M",
      sessionTimeout: "1h",
      idleTimeout: "5m",
    },
    {
      id: "2",
      name: "2Mbps",
      sharedUsers: 1,
      rateLimit: "2M/2M",
      sessionTimeout: "2h",
      idleTimeout: "10m",
    },
    {
      id: "3",
      name: "512Kbps",
      sharedUsers: 1,
      rateLimit: "512k/512k",
      sessionTimeout: "30m",
      idleTimeout: "5m",
    },
  ]);

  const deleteProfile = (id: string) => {
    setProfiles(profiles.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <UserCircle className="w-6 h-6" />
          <h1 className="text-2xl font-bold">User Profile Management</h1>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Profile
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">User Profiles</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4 font-semibold">Profile Name</th>
                <th className="text-left p-4 font-semibold">Shared Users</th>
                <th className="text-left p-4 font-semibold">Rate Limit</th>
                <th className="text-left p-4 font-semibold">Session Timeout</th>
                <th className="text-left p-4 font-semibold">Idle Timeout</th>
                <th className="text-left p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {profiles.map((profile) => (
                <tr key={profile.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium">{profile.name}</td>
                  <td className="p-4">{profile.sharedUsers}</td>
                  <td className="p-4">
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                      {profile.rateLimit}
                    </code>
                  </td>
                  <td className="p-4">{profile.sessionTimeout}</td>
                  <td className="p-4">{profile.idleTimeout}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="gap-1">
                        <Edit className="w-3 h-3" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1 text-red-600 hover:bg-red-50"
                        onClick={() => deleteProfile(profile.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Profile Form */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Create New Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Profile Name</label>
            <Input placeholder="e.g., 5Mbps" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Shared Users</label>
            <Input type="number" placeholder="1" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Rate Limit (Upload/Download)
            </label>
            <Input placeholder="e.g., 5M/5M" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Session Timeout</label>
            <Input placeholder="e.g., 1h, 30m" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Idle Timeout</label>
            <Input placeholder="e.g., 5m" />
          </div>
        </div>
        <div className="mt-6">
          <Button>Create Profile</Button>
        </div>
      </div>
    </div>
  );
}
