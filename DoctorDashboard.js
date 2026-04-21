import React, { useEffect, useState } from "react";
import { getContract } from "../blockchain/contract";
import { useNavigate } from "react-router-dom";

function DoctorDashboard() {
  const [patients, setPatients] = useState([]);
  const [doctor, setDoctor] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const { contract, account } = await getContract();

      /* Fetch doctor info */
      const doc = await contract.methods.doctors(account).call();

      if (!doc.exists) {
        alert("Access denied. Not a registered doctor");
        return;
      }

      setDoctor({
        name: doc.name,
        department: doc.department,
        wallet: account
      });

      /* Fetch patient wallet addresses */
      const addresses = await contract.methods.getAllPatients().call();

      console.log("All patients:", addresses);

      /* Fetch patient details in parallel */
      const patientData = await Promise.all(
        addresses.map(async (addr) => {
          const p = await contract.methods.patients(addr).call();

          return {
            name: p.name,
            hhNumber: p.hhNumber,
            department: p.department,
            wallet: addr,
            exists: p.exists
          };
        })
      );

      /* Filter patients by department */
      const filtered = patientData.filter(
        (p) =>
          p.exists &&
          p.department &&
          p.department.toLowerCase().trim() ===
            doc.department.toLowerCase().trim()
      );

      setPatients(filtered);
    } catch (err) {
      console.log("Dashboard error:", err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <h2 style={{ color: "white" }}>Doctor</h2>

        <button
          style={styles.sideBtn}
          onClick={() => navigate("/doctor-profile")}
        >
          My Profile
        </button>

        <button
          style={styles.sideBtn}
          onClick={() => navigate("/add-record")}
        >
          Add Record
        </button>

        <button
          style={styles.logoutBtn}
          onClick={() => navigate("/")}
        >
          Logout
        </button>
      </div>

      <div style={styles.main}>
        <h1>Doctor Dashboard</h1>

        {doctor && (
          <div style={styles.profileCard}>
            <div style={styles.avatar}>👨‍⚕️</div>

            <div>
              <h2>{doctor.name}</h2>
              <p><b>Department:</b> {doctor.department}</p>
              <p><b>Wallet:</b> {doctor.wallet}</p>
            </div>
          </div>
        )}

        <h2 style={{ marginTop: "40px" }}>Registered Patients</h2>

        {patients.length === 0 ? (
          <p style={{ marginTop: "20px" }}>No patients found</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>#</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>HH Number</th>
                <th style={styles.th}>Department</th>
                <th style={styles.th}>Wallet</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {patients.map((p, i) => (
                <tr key={i}>
                  <td style={styles.td}>{i + 1}</td>
                  <td style={styles.td}>{p.name}</td>
                  <td style={styles.td}>{p.hhNumber}</td>
                  <td style={styles.td}>{p.department}</td>
                  <td style={styles.td}>{p.wallet}</td>
                  <td style={styles.td}>
                    <button
                      style={styles.actionBtn}
                      onClick={() =>
                        navigate("/view-records", {
                          state: { wallet: p.wallet.trim() }
                        })
                      }
                    >
                      View Records
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Arial"
  },

  sidebar: {
    width: "220px",
    background: "#1e3c72",
    padding: "20px",
    display: "flex",
    flexDirection: "column"
  },

  sideBtn: {
    marginTop: "15px",
    padding: "10px",
    background: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  logoutBtn: {
    marginTop: "auto",
    padding: "10px",
    background: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  main: {
    flex: 1,
    padding: "40px",
    background: "#f5f7fa"
  },

  profileCard: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    width: "100%",
    maxWidth: "700px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },

  avatar: {
    fontSize: "60px",
    marginRight: "20px"
  },

  table: {
    marginTop: "20px",
    width: "100%",
    borderCollapse: "collapse",
    background: "white"
  },

  th: {
    padding: "12px",
    borderBottom: "1px solid #ddd",
    textAlign: "left"
  },

  td: {
    padding: "12px",
    borderBottom: "1px solid #eee"
  },

  actionBtn: {
    padding: "6px 10px",
    background: "#1e3c72",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default DoctorDashboard;