export default function MedicalTimeline() {
  const records = [
    { date: "10 Jan 2024", hospital: "City Hospital", type: "Blood Test" },
    { date: "05 Mar 2024", hospital: "Care Clinic", type: "X-Ray" },
  ];

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", marginTop: "20px" }}>
      <h2>Medical History</h2>
      <ul>
        {records.map((r, i) => (
          <li key={i}>
            {r.date} – {r.type} ({r.hospital})
          </li>
        ))}
      </ul>
    </div>
  );
}
