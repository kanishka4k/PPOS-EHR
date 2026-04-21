import React, { useEffect, useState } from "react";
import { getContract } from "../blockchain/contract";

function ViewPatients(){

const [patients,setPatients] = useState([]);
const [loading,setLoading] = useState(true);

useEffect(()=>{
loadPatients();
},[]);

const loadPatients = async () => {

try{

const { contract } = await getContract();

const addresses = await contract.methods.getAllPatients().call();

let list=[];

for(let i=0;i<addresses.length;i++){

const p = await contract.methods.patients(addresses[i]).call();

if(p.exists){

list.push({
wallet: addresses[i],
name: p.name,
department: p.department,
hhNumber: p.hhNumber
});

}

}

setPatients(list);
setLoading(false);

}catch(err){
console.log(err);
setLoading(false);
}

};

if(loading){
return <h2 style={{padding:"40px"}}>Loading Patients...</h2>;
}

return(

<div style={styles.container}>

<h1 style={styles.title}>Registered Patients</h1>

<div style={styles.grid}>

{patients.map((patient,index)=>(

<div key={index} style={styles.card}>

<div style={styles.avatar}>🧑</div>

<h3>{patient.name}</h3>

<div style={styles.department}>
{patient.department}
</div>

<p style={styles.hh}>
HH Number: {patient.hhNumber}
</p>

<p style={styles.wallet}>
{patient.wallet}
</p>

</div>

))}

</div>

</div>

);

}

const styles = {

container:{
padding:"40px",
fontFamily:"Arial",
background:"#f4f6f9",
minHeight:"100vh"
},

title:{
marginBottom:"30px",
color:"#1e3c72"
},

grid:{
display:"grid",
gridTemplateColumns:"repeat(auto-fill, minmax(250px,1fr))",
gap:"25px"
},

card:{
background:"white",
padding:"25px",
borderRadius:"12px",
boxShadow:"0 5px 15px rgba(0,0,0,0.1)",
textAlign:"center",
transition:"0.3s"
},

avatar:{
fontSize:"45px",
marginBottom:"10px"
},

department:{
background:"#1e3c72",
color:"white",
padding:"6px 14px",
borderRadius:"20px",
display:"inline-block",
marginTop:"8px",
fontSize:"14px"
},

hh:{
marginTop:"10px",
fontSize:"14px"
},

wallet:{
fontSize:"12px",
color:"gray",
wordBreak:"break-all",
marginTop:"8px"
}

};

export default ViewPatients;