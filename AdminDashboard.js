import React, { useEffect, useState } from "react";
import { getContract } from "../blockchain/contract";
import { useNavigate } from "react-router-dom";

function AdminDashboard(){

const [doctorCount,setDoctorCount] = useState(0);
const [patientCount,setPatientCount] = useState(0);

const navigate = useNavigate();

useEffect(()=>{
loadData();
},[]);

const loadData = async () => {

try{

const { contract } = await getContract();

const doctors = await contract.methods.getAllDoctors().call();
const patients = await contract.methods.getAllPatients().call();

setDoctorCount(doctors.length);
setPatientCount(patients.length);

}catch(err){
console.log(err);
}

};

const logout = () => {
localStorage.removeItem("wallet");
navigate("/");
};

return(

<div style={styles.container}>

<button style={styles.logout} onClick={logout}>
Logout
</button>

<h1>Admin Dashboard</h1>

<div style={styles.grid}>

<div style={styles.card}>
<h2>Total Doctors</h2>
<p style={styles.number}>{doctorCount}</p>
</div>

<div style={styles.card}>
<h2>Total Patients</h2>
<p style={styles.number}>{patientCount}</p>
</div>

</div>

<div style={styles.buttons}>

<button
style={styles.btn}
onClick={()=>navigate("/register-doctor")}
>
Register Doctor
</button>

<button
style={styles.btn}
onClick={()=>navigate("/register-patient")}
>
Register Patient
</button>

<button
style={styles.btn}
onClick={()=>navigate("/view-doctors")}
>
View Doctors
</button>

<button
style={styles.btn}
onClick={()=>navigate("/view-patients")}
>
View Patients
</button>

</div>

</div>

);

}

const styles = {

container:{
padding:"40px",
fontFamily:"Arial",
background:"#f4f6f8",
minHeight:"100vh"
},

grid:{
display:"flex",
gap:"30px",
marginTop:"30px"
},

card:{
background:"#ffffff",
padding:"30px",
borderRadius:"10px",
boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
width:"220px",
textAlign:"center"
},

number:{
fontSize:"30px",
fontWeight:"bold",
color:"#2c3e50"
},

buttons:{
marginTop:"40px",
display:"flex",
gap:"20px",
flexWrap:"wrap"
},

btn:{
padding:"12px 20px",
background:"#3498db",
color:"white",
border:"none",
borderRadius:"6px",
cursor:"pointer"
},

logout:{
position:"absolute",
top:"20px",
right:"40px",
background:"#e74c3c",
color:"white",
border:"none",
padding:"10px 16px",
borderRadius:"6px",
cursor:"pointer"
}

};

export default AdminDashboard;