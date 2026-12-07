import DashboardCard from "../components/DashboardCard";
import ServerForm from "../components/ServerForm";
import ServerTable from "../components/ServerTable";

function Dashboard() {
  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>
      <div className="row">
        <DashboardCard color="primary" title="Total Server" value="12"/>
        <DashboardCard color="success" title="Running" value="8"/>
        <DashboardCard color="danger" title="Stopped" value="3"/>
        <DashboardCard color="warning" title="Maintenance" value="1"/>
      </div>
      <ServerForm/>
      <ServerTable/>
    </div>
  );
}

export default Dashboard;
