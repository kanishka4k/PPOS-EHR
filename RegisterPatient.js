import React, { useState } from "react";
import { getContract } from "../blockchain/contract";

function RegisterPatient(){

const [wallet,setWallet] = useState("");
const [name,setName] = useState("");
const [hhNumber,setHHNumber] = useState("");
const [department,setDepartment] = useState("");

const registerPatient = async () => {

try{

const { contract, account } = await getContract();

if(!wallet || !name || !hhNumber || !department){
alert("Please fill all fields");
return;
}

console.log("Registering Patient:", wallet,name,hhNumber,department);

await contract.methods
.registerPatient(wallet,name,hhNumber,department)
.send({from:account});

alert("Patient Registered Successfully");

// Clear form
setWallet("");
setName("");
setHHNumber("");
setDepartment("");

}catch(err){

console.error("Blockchain Error:", err);

if(err?.message){
alert(err.message);
}else{
alert("Unknown error occurred");
}

}

};

return(

<div style={styles.container}>

<div style={styles.card}>

<h2 style={styles.title}>Register Patient</h2>

<input
type="text"
placeholder="Patient Wallet Address"
value={wallet}
onChange={(e)=>setWallet(e.target.value)}
style={styles.input}
/>

<input
type="text"
placeholder="Patient Name"
value={name}
onChange={(e)=>setName(e.target.value)}
style={styles.input}
/>

<input
type="text"
placeholder="Health ID / HH Number"
value={hhNumber}
onChange={(e)=>setHHNumber(e.target.value)}
style={styles.input}
/>

<select
value={department}
onChange={(e)=>setDepartment(e.target.value)}
style={styles.input}
>

<option value="">Select Department</option>
<option value="Cardiology">Cardiology</option>
<option value="Neurology">Neurology</option>
<option value="Orthopedics">Orthopedics</option>
<option value="General">General</option>

</select>

<button onClick={registerPatient} style={styles.button}>
Register Patient
</button>

</div>

</div>

);

}

const styles={

container:{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh",
background:"#f5f7fa"
},

card:{
background:"white",
padding:"40px",
borderRadius:"10px",
width:"400px",
boxShadow:"0 10px 25px rgba(0,0,0,0.1)"
},

title:{
marginBottom:"20px",
color:"#1e3c72",
textAlign:"center"
},

input:{
width:"100%",
padding:"10px",
marginBottom:"15px",
border:"1px solid #ccc",
borderRadius:"6px"
},

button:{
width:"100%",
padding:"12px",
background:"#1e3c72",
color:"white",
border:"none",
borderRadius:"6px",
cursor:"pointer",
fontSize:"16px"
}

};

export default RegisterPatient;