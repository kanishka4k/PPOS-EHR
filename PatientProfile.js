import React, {useEffect, useState} from "react";
import {getContract} from "../blockchain/contract";

function PatientProfile(){

const [patient,setPatient]=useState({
name:"",
hhNumber:"",
wallet:""
});

useEffect(()=>{
loadPatient();
},[]);

const loadPatient = async()=>{

const {contract,account}=await getContract();

const data = await contract.methods.patients(account).call();

setPatient({
name:data.name,
hhNumber:data.hhNumber,
wallet:account
});

};

return(

<div style={{padding:"40px"}}>

<h1>My Profile</h1>

<p><b>Name:</b> {patient.name}</p>

<p><b>HH Number:</b> {patient.hhNumber}</p>

<p><b>Wallet:</b> {patient.wallet}</p>

</div>

);

}

export default PatientProfile;