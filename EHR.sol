// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract EHR {

    address public admin;

    constructor() {
        admin = msg.sender;
    }

    // ---------------- STRUCTS ----------------

    struct Doctor {
        address wallet;
        string name;
        string department;
        bool exists;
    }

    struct Patient {
        address wallet;
        string name;
        string hhNumber;
        string department;
        bool exists;
    }

    struct Record {
        string _diagnosis;
        string _prescription;
        string department;
        address doctor;
        uint256 timestamp;
    }

    // ---------------- STORAGE ----------------

    mapping(address => Doctor) public doctors;
    mapping(address => Patient) public patients;
    mapping(address => Record[]) public records;

    address[] public doctorList;
    address[] public patientList;

    // ---------------- EVENTS ----------------

    event DoctorRegistered(address doctor, string name, string department);
    event PatientRegistered(address patient, string name, string department);
    event RecordAdded(address patient, address doctor, string ipfsHash);

    // ---------------- MODIFIERS ----------------

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin allowed");
        _;
    }

    modifier onlyDoctor() {
        require(doctors[msg.sender].exists, "Only registered doctor allowed");
        _;
    }

    // ---------------- ADMIN FUNCTIONS ----------------

    function registerDoctor(
        address _wallet,
        string memory _name,
        string memory _department
    ) public onlyAdmin {

        require(!doctors[_wallet].exists, "Doctor already registered");

        doctors[_wallet] = Doctor(
            _wallet,
            _name,
            _department,
            true
        );

        doctorList.push(_wallet);

        emit DoctorRegistered(_wallet, _name, _department);
    }

    function registerPatient(
    address _wallet,
    string memory _name,
    string memory _hh,
    string memory _department
) public onlyAdmin {

    require(!patients[_wallet].exists, "Patient already registered");

    patients[_wallet] = Patient(
        _wallet,
        _name,
        _hh,
        _department,
        true
    );

    patientList.push(_wallet);

    emit PatientRegistered(_wallet, _name, _department);
}

    // ---------------- DOCTOR FUNCTION ----------------

    function addRecord(
    address _patient,
    string memory _diagnosis,
    string memory _prescription
) public onlyDoctor {

    require(patients[_patient].exists, "Patient not registered");

    require(
        keccak256(bytes(patients[_patient].department)) ==
        keccak256(bytes(doctors[msg.sender].department)),
        "Doctor not authorized for this department"
    );

    records[_patient].push(
        Record(
            _diagnosis,
            _prescription,
            doctors[msg.sender].department,
            msg.sender,
            block.timestamp
        )
    );

    emit RecordAdded(_patient, msg.sender, _diagnosis);
}

    // ---------------- VIEW RECORDS ----------------

function getRecords(address _patient) public view returns (Record[] memory) {

require(
patients[_patient].exists,
"Patient not registered"
);

return records[_patient];

}

    // ---------------- GET ALL DOCTORS ----------------

    function getAllDoctors()
        public
        view
        returns (address[] memory)
    {
        return doctorList;
    }

    // ---------------- GET ALL PATIENTS ----------------

    function getAllPatients()
        public
        view
        returns (address[] memory)
    {
        return patientList;
    }

    // ---------------- RECORD COUNT ----------------

    function getRecordCount(address _patient)
        public
        view
        returns(uint256)
    {
        return records[_patient].length;
    }

}