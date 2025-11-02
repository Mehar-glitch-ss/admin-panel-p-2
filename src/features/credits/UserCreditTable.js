import React, { useEffect, useState, useRef } from "react";
import axiosInstance from "../../api/axiosInstance";
import { connectToCreditSocket } from "../../api/socket";

const UserCreditTable = () => {
  const [users, setUsers] = useState([]);
  const socketRef = useRef(null); // ✅ Keeps socket stable across re-renders
  const reconnectTimeoutRef = useRef(null); // manages reconnect timer

  // 1️⃣ Fetch existing user credits from backend
  const fetchCredits = async () => {
    try {
      const res = await axiosInstance.get("/credits");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching credits:", err);
    }
  };

  // 2️⃣ Handle add/deduct actions
 const handleAddCredits = async (userId) => {
  try {
    await axiosInstance.post(`/credits/add/${userId}?amount=100`);
    fetchCredits();
  } catch (err) {
    console.error("Error adding credits:", err);
  }
};

const handleDeductCredits = async (userId) => {
  try {
    await axiosInstance.post(`/credits/deduct/${userId}?amount=50`);
    fetchCredits();
  } catch (err) {
    console.error("Error deducting credits:", err);
  }
};


  // 3️⃣ WebSocket connection with auto-reconnect and live updates
  useEffect(() => {
    fetchCredits(); // initial data load

    const connect = () => {
      socketRef.current = connectToCreditSocket(
        (msg) => {
          console.log("📩 Message from backend:", msg);

          // ✅ Update credits if backend sends credit_update message
          if (msg.type === "credit_update") {
            setUsers((prev) =>
              prev.map((u) =>
                u.id === msg.user_id ? { ...u, credits: msg.credits } : u
              )
            );
          }
        },
        (err) => {
          console.error("WebSocket Error:", err);
        }
      );

      // ⚠️ Handle WebSocket closure
      socketRef.current.onclose = () => {
        console.log("⚠️ WebSocket closed — retrying in 3s...");
        reconnectTimeoutRef.current = setTimeout(connect, 3000);
      };
    };

    // 🔌 connect for first time
    connect();

    // 🧹 Cleanup on unmount
    return () => {
      console.log("🧹 Cleaning up WebSocket connection...");
      if (socketRef.current) socketRef.current.close();
      if (reconnectTimeoutRef.current)
        clearTimeout(reconnectTimeoutRef.current);
    };
  }, []);

  // 4️⃣ UI Table
  return (
    <div className="bg-white rounded-xl p-4 shadow-md">
      <h2 className="text-lg font-semibold mb-3">User Credits Management</h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Role</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border text-center">Credits</th>
            <th className="p-2 border text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-b">
              <td className="p-2 border">{u.name}</td>
              <td className="p-2 border">{u.email}</td>
              <td className="p-2 border">{u.role}</td>
              <td className="p-2 border">{u.status}</td>
              <td className="p-2 border text-center font-semibold">
                {u.credits}
              </td>
              <td className="p-2 border text-center">
                <button
                  onClick={() => handleAddCredits(u.id)}
                  className="bg-green-500 text-white px-2 py-1 rounded mr-2 hover:bg-green-600"
                >
                  +100
                </button>
                <button
                  onClick={() => handleDeductCredits(u.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  -50
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserCreditTable;
