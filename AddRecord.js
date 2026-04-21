import React, { useState } from "react";
import Web3 from "web3";
import ipfs from "../ipfs";
import { getContract } from "../blockchain/contract";

function AddRecord() {
  const [patientWallet, setPatientWallet] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [prescription, setPrescription] = useState("");
  const [file, setFile] = useState(null);

  const uploadRecord = async () => {
    try {
      const cleanWallet = patientWallet.trim();

      if (!cleanWallet || !diagnosis || !prescription) {
        alert("Please fill all fields");
        return;
      }

      if (!Web3.utils.isAddress(cleanWallet)) {
        alert("Invalid patient wallet address");
        return;
      }

      if (!file) {
        alert("Please select file");
        return;
      }

      alert("Uploading file to IPFS...");

      const added = await ipfs.add(file);
      const hash = added.path;

      console.log("IPFS Hash:", hash);

      const { contract, account } = await getContract();

      await contract.methods
        .addRecord(cleanWallet, hash)
        .send({ from: account });

      alert("Medical record added successfully!");

      setPatientWallet("");
      setDiagnosis("");
      setPrescription("");
      setFile(null);
    } catch (error) {
      console.log("Error:", error);
      alert("Upload failed");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Add Medical Record</h1>

      <div style={styles.card}>
        <label>Patient Wallet Address</label>
        <input
          placeholder="Enter Patient Wallet"
          value={patientWallet}
          onChange={(e) => setPatientWallet(e.target.value)}
          style={styles.input}
        />

        <label>Diagnosis</label>
        <input
          placeholder="Enter Diagnosis"
          value={diagnosis}
          onChange={(e) => setDiagnosis(e.target.value)}
          style={styles.input}
        />

        <label>Prescription</label>
        <input
          placeholder="Enter Prescription"
          value={prescription}
          onChange={(e) => setPrescription(e.target.value)}
          style={styles.input}
        />

        <label>Upload Medical Report</label>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          style={styles.file}
        />

        <button onClick={uploadRecord} style={styles.button}>
          Upload Record
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "#f4f6fb",
    minHeight: "100vh"
  },

  title: {
    marginBottom: "20px"
  },

  card: {
    background: "white",
    padding: "30px",
    width: "400px",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },

  file: {
    marginBottom: "20px"
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#8e44ad",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer"
  }
};

export default AddRecord;