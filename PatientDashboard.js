import React, { useEffect, useState } from "react";
import { getContract } from "../blockchain/contract";

function PatientRecords(){

const [records,setRecords] = useState([]);
const [account,setAccount] = useState("");

useEffect(()=>{
loadRecords();
},[]);

const loadRecords = async ()=>{

try{

const {contract,account} = await getContract();

setAccount(account);

const data = await contract.methods.getRecords(account).call();

setRecords(data);

}catch(err){
console.log(err);
}

};

return(

<div style={styles.container}>

{/* Sidebar */}

<div style={styles.sidebar}>

<h2 style={{color:"white"}}>Patient</h2>

<button style={styles.sideBtn}>
Dashboard
</button>

<button style={styles.sideBtn}>
My Records
</button>

<button style={styles.logoutBtn}>
Logout
</button>

</div>


{/* Main Content */}

<div style={styles.main}>

<h1>Patient Dashboard</h1>

{/* Profile Card */}

<div style={styles.profileCard}>

<div style={styles.avatar}>🧑</div>

<div>

<h2>Patient Profile</h2>

<p><b>Wallet Address:</b> {account}</p>

<p><b>Role:</b> Patient</p>

</div>

</div>


{/* Records Section */}

<h2 style={{marginTop:"40px"}}>My Medical Records</h2>

{records.length === 0 && (
<p style={{marginTop:"20px"}}>No medical records available</p>
)}

<div style={styles.recordContainer}>

{records.map((r,i)=>(

<div key={i} style={styles.recordCard}>

<p><b>Doctor:</b> {r.doctor}</p>

<p><b>Department:</b> {r.department}</p>

<p><b>Diagnosis:</b> {r.diagnosis}</p>

<p><b>Prescription:</b> {r.prescription}</p>

<p>
<b>Date:</b>{" "}
{new Date(r.timestamp * 1000).toLocaleString()}
</p>

</div>

))}

</div>

</div>

</div>

);

}

const styles={

container:{
display:"flex",
height:"100vh",
fontFamily:"Arial"
},

sidebar:{
width:"220px",
background:"#1e3c72",
padding:"20px",
display:"flex",
flexDirection:"column"
},

sideBtn:{
marginTop:"15px",
padding:"10px",
background:"white",
border:"none",
borderRadius:"6px",
cursor:"pointer"
},

logoutBtn:{
marginTop:"auto",
padding:"10px",
background:"#ff4d4d",
color:"white",
border:"none",
borderRadius:"6px",
cursor:"pointer"
},

main:{
flex:1,
padding:"40px",
background:"#f5f7fa",
overflowY:"auto"
},

profileCard:{
display:"flex",
alignItems:"center",
background:"white",
padding:"20px",
borderRadius:"10px",
boxShadow:"0 5px 15px rgba(0,0,0,0.1)",
width:"420px",
marginTop:"20px"
},

avatar:{
fontSize:"60px",
marginRight:"20px"
},

recordContainer:{
display:"flex",
flexWrap:"wrap",
gap:"20px",
marginTop:"20px"
},

recordCard:{
background:"white",
padding:"20px",
borderRadius:"10px",
boxShadow:"0 5px 15px rgba(0,0,0,0.1)",
width:"280px"
},


};

export default PatientRecords;