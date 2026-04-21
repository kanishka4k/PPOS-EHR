const express = require("express");
const router = express.Router();
const CryptoJS = require("crypto-js");

let records = [];

// Upload encrypted record
router.post("/upload", (req, res) => {
  const { patientId, data } = req.body;

  const encryptedData = CryptoJS.AES.encrypt(
    data,
    "secretkey123"
  ).toString();

  const newRecord = {
    id: records.length + 1,
    patientId,
    encryptedData,
  };

  records.push(newRecord);

  res.json({ message: "Record stored successfully", record: newRecord });
});

// View decrypted record
router.post("/view", (req, res) => {
  const { id } = req.body;

  const record = records.find((r) => r.id === id);

  if (!record) {
    return res.status(404).json({ message: "Record not found" });
  }

  const bytes = CryptoJS.AES.decrypt(
    record.encryptedData,
    "secretkey123"
  );

  const decryptedData = bytes.toString(CryptoJS.enc.Utf8);

  res.json({ decryptedData });
});

module.exports = router;