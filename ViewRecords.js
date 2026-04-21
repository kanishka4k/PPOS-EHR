import React, { useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { getContract } from "../blockchain/contract";

function ViewRecords() {
  const location = useLocation();
  const patientWallet = location.state?.wallet;

  const [records, setRecords] = useState([]);

  const loadRecords = useCallback(async () => {
    try {
      const { contract } = await getContract();

      const data = await contract.methods
        .getRecords(patientWallet)
        .call();

      setRecords(data);
    } catch (err) {
      console.log(err);
    }
  }, [patientWallet]);

  useEffect(() => {
    if (patientWallet) {
      loadRecords();
    }
  }, [patientWallet, loadRecords]);

  return (
    <div style={styles.container}>
      <h1>Medical Records</h1>

      {!patientWallet && (
        <p style={{ color: "red" }}>Patient wallet not provided</p>
      )}

      {records.length === 0 ? (
        <p>No records found</p>
      ) : (
        <table style={styles.table}>
          <thead style={styles.thead}>
            <tr>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Doctor</th>
              <th style={styles.th}>Department</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Report</th>
            </tr>
          </thead>

          <tbody>
            {records.map((r, i) => (
              <tr key={i} style={styles.tr}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}>{r.doctor}</td>
                <td style={styles.td}>{r.department}</td>
                <td style={styles.td}>
                  {new Date(Number(r.timestamp) * 1000).toLocaleString()}
                </td>
                <td style={styles.td}>
                  <a
                    href={`http://127.0.0.1:8080/ipfs/${r.ipfsHash}`}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.viewBtn}
                  >
                    View Report
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial",
    background: "#f4f6f8",
    minHeight: "100vh"
  },

  table: {
    width: "90%",
    margin: "auto",
    marginTop: "30px",
    borderCollapse: "collapse",
    background: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },

  thead: {
    background: "#3498db",
    color: "white"
  },

  th: {
    padding: "14px",
    textAlign: "left"
  },

  td: {
    padding: "12px",
    borderBottom: "1px solid #ddd"
  },

  tr: {
    background: "#fafafa"
  },

  viewBtn: {
    color: "#2980b9",
    fontWeight: "bold",
    textDecoration: "none"
  }
};

export default ViewRecords;