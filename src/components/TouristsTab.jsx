// /components/TouristsTab.jsx
import React, { useState } from "react";
import AddUserModal from "../components/TouristsTab/AddUserModal";
import EditUserModal from "../components/TouristsTab/EditUserModal";
import DeleteUserModal from "../components/TouristsTab/DeleteUserModal";

function TouristsTab() {
  const [usersData, setUsersData] = useState([
    { name: "John Doe", email: "john@example.com", status: "Active", lastSeen: "2 mins ago" },
    { name: "Jane Smith", email: "jane@example.com", status: "Inactive", lastSeen: "1 day ago" },
  ]);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter users by name/email
  const filteredUsers = usersData.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Tourists Management</h2>

      {/* Search + Add User */}
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search tourists..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border rounded-lg px-3 py-2 w-1/3"
        />
        <AddUserModal
          onAdd={(newUser) => setUsersData([newUser, ...usersData])}
        />
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Last Seen</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user, idx) => (
                <tr key={idx} className="border-t hover:bg-gray-50">
                  <td className="p-3">{user.name}</td>
                  <td className="p-3">{user.email}</td>
                  <td
                    className={`p-3 font-semibold ${
                      user.status === "Active" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {user.status}
                  </td>
                  <td className="p-3">{user.lastSeen}</td>
                  <td className="p-3 space-x-2">
                    <EditUserModal
                      user={user}
                      onSave={(updatedUser) => {
                        const newData = usersData.map((u) =>
                          u.email === user.email ? updatedUser : u
                        );
                        setUsersData(newData);
                      }}
                    />
                    <DeleteUserModal
                      user={user}
                      onDelete={(deletedUser) => {
                        const newData = usersData.filter(
                          (u) => u.email !== deletedUser.email
                        );
                        setUsersData(newData);
                      }}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-4 text-gray-500">
                  No tourists found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TouristsTab;
