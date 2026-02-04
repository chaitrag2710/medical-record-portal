import Dashboard from "./components/Dashboard";
import MedicalTimeline from "./components/MedicalTimeline";
import AccessControl from "./components/AccessControl";
import EmergencyAccess from "./components/EmergencyAccess";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Patient Medical Record Portal</h1>

      <Dashboard />
      <MedicalTimeline />
      <AccessControl />
      <EmergencyAccess />
    </div>
  );
}

export default App;
