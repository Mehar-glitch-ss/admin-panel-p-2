// src/pages/Dashboard.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSummary } from "../features/analytics/AnalyticsSlice";
import UsersList from "../features/users/UsersList";
import CsvEnrichment from "../features/enrichments/CsvEnrichment";
import UserCreditTable from "../features/credits/UserCreditTable";


const Dashboard = () => {
  const dispatch = useDispatch();
  const { summary, loading } = useSelector((s) => s.analytics);

  // useEffect(() => {
  //   dispatch(fetchSummary());
  // }, [dispatch]);

  useEffect(() => {
  dispatch(fetchSummary()).then((res) => console.log("Summary data:", res));
}, [dispatch]);


  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h4 className="text-sm text-gray-500">Total Users</h4>
          <div className="text-2xl font-semibold">
            {summary?.totalUsers ?? "—"}
          </div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h4 className="text-sm text-gray-500">Total Enrichments</h4>
          <div className="text-2xl font-semibold">
            {summary?.totalEnrichments ?? "—"}
          </div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h4 className="text-sm text-gray-500">API Calls</h4>
          <div className="text-2xl font-semibold">
            {summary?.apiCalls ?? "—"}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 mt-4">
  <div className="bg-white p-4 rounded shadow">
    <h4 className="text-sm text-gray-500">Active Users</h4>
    <div className="text-2xl font-semibold">{summary?.activeUsers ?? "—"}</div>
  </div>
  <div className="bg-white p-4 rounded shadow">
    <h4 className="text-sm text-gray-500">Inactive Users</h4>
    <div className="text-2xl font-semibold">{summary?.inactiveUsers ?? "—"}</div>
  </div>
  <div className="bg-white p-4 rounded shadow">
    <h4 className="text-sm text-gray-500">Admins</h4>
    <div className="text-2xl font-semibold">{summary?.admins ?? "—"}</div>
  </div>
  <div className="bg-white p-4 rounded shadow">
    <h4 className="text-sm text-gray-500">Employees</h4>
    <div className="text-2xl font-semibold">{summary?.employees ?? "—"}</div>
  </div>
</div>


      <div className="grid grid-cols-2 mt-1 gap-4">
        <UsersList />
        <CsvEnrichment />
      </div>
      <UserCreditTable />
    </div>
  );
};

export default Dashboard;
