const express = require("express");
const {Web3} = require("web3");
const cors = require("cors");
const bodyParser = require("body-parser");

// Load contract ABI
const contractJson = require("../blockchain/build/contracts/EHR.json");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect to Ganache
const web3 = new Web3("http://127.0.0.1:7545");

// Replace with your deployed contract address
const contractAddress = "0x93565CfD7f4b312ad8A6697f4b5B32a70Ab71A5A";

// Create contract instance
const contract = new web3.eth.Contract(contractJson.abi, contractAddress);

// Get blockchain accounts
let accounts;

web3.eth.getAccounts().then(acc => {
    accounts = acc;
});

// -------------------------------
// Register Doctor
// -------------------------------
app.post("/api/registerDoctor", async (req, res) => {
    try {

        const { wallet, name, department } = req.body;

        await contract.methods
            .registerDoctor(wallet, name, department)
            .send({ from: accounts[0], gas: 3000000 });

        res.json({
            message: "Doctor registered successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// -------------------------------
// Register Patient
// -------------------------------
app.post("/api/registerPatient", async (req, res) => {
    try {

        const { wallet, name, bloodGroup } = req.body;

        await contract.methods
            .registerPatient(wallet, name, bloodGroup)
            .send({ from: accounts[0], gas: 3000000 });

        res.json({
            message: "Patient registered successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// -------------------------------
// Upload Medical Record
// -------------------------------
app.post("/api/uploadRecord", async (req, res) => {
    try {

        const { patient, hash } = req.body;

        await contract.methods
            .uploadRecord(hash)
            .send({ from: patient, gas: 3000000 });

        res.json({
            message: "Medical record uploaded"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// -------------------------------
// Get Patient Records
// -------------------------------
app.get("/api/getRecords/:patient", async (req, res) => {
    try {

        const patient = req.params.patient;

        const records = await contract.methods
            .getRecords(patient)
            .call();

        res.json(records);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// -------------------------------
// Start Server
// -------------------------------
const PORT = 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});