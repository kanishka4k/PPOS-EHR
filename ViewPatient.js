import React, { useEffect, useState } from "react";
import { getContract } from "../blockchain/contract";
import { useNavigate } from "react-router-dom";

function ViewPatients() {

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {

    setLoading(true);

    try {

      const { contract, account } = await getContract();

      // Get doctor details
      const doctor = await contract.methods.doctors(account).call();
      const doctorDepartment = doctor.department;

      // Get all patient addresses
      const addresses = await contract.methods.getAllPatients().call();

      const temp = [];

      for (let i = 0; i < addresses.length; i++) {

        const p = await contract.methods.patients(addresses[i]).call();

        // Filter patients by doctor department
        if (p.department === doctorDepartment) {

          temp.push({
            wallet: addresses[i],
            name: p.name,
            hh: p.hhNumber,
            department: p.department
          });

        }

      }

      setPatients(temp);

    } catch (error) {

      console.error("Error loading patients:", error);

    }

    setLoading(false);

  };

  return (
    <div style={{ padding: "40px" }}>

      <h2>Authorized Patients</h2>

      {loading ? (

        <p>Loading patients...</p>

      ) : patients.length === 0 ? (

        <p>No authorized patients found</p>

      ) : (

        <table border="1" cellPadding="10" style={{ marginTop: "20px", width: "100%" }}>

          <thead>

            <tr>
              <th>#</th>
              <th>Name</th>
              <th>HH Number</th>
              <th>Wallet</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {patients.map((patient, index) => (

              <tr key={index}>

                <td>{index + 1}</td>
                <td>{patient.name}</td>
                <td>{patient.hh}</td>
                <td>{patient.wallet}</td>

                <td>

                  <button
                    onClick={() => navigate(`/view-records/${patient.hh}`)}
                    style={{
                      background: "#2c4a7a",
                      color: "white",
                      padding: "6px 14px",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}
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
  );

}

export default ViewPatients;