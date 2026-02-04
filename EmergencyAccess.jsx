export default function EmergencyAccess() {
  return (
    <div
      style={{
        border: "2px solid red",
        padding: "20px",
        marginTop: "20px",
      }}
    >
      <h2 style={{ color: "red" }}>Emergency Access</h2>
      <p>Time-limited emergency access (15 minutes)</p>
      <button style={{ background: "red", color: "white" }}>
        Enable Emergency Access
      </button>
    </div>
  );
}
