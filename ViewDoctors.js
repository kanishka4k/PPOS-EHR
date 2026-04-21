import React, { useEffect, useState } from "react";
import { getContract } from "../blockchain/contract";

function ViewDoctors(){

const [doctors,setDoctors] = useState([]);
const [loading,setLoading] = useState(true);

useEffect(()=>{
loadDoctors();
},[]);

const loadDoctors = async () => {

try{

const { contract } = await getContract();

const addresses = await contract.methods.getAllDoctors().call();

let list=[];

for(let i=0;i<addresses.length;i++){

const d = await contract.methods.doctors(addresses[i]).call();

list.push({
wallet: addresses[i],
name: d.name,
department: d.department
});

}

setDoctors(list);
setLoading(false);

}catch(err){
console.log(err);
setLoading(false);
}

};

if(loading){
return <h2 style={{padding:"40px"}}>Loading Doctors...</h2>;
}

return(

<div style={styles.container}>

<h1 style={styles.title}>Registered Doctors</h1>

<div style={styles.grid}>

{doctors.map((doctor,index)=>(

<div key={index} style={styles.card}>

<div style={styles.avatar}>👨‍⚕️</div>

<h3 style={styles.name}>{doctor.name}</h3>

<span style={styles.badge}>{doctor.department}</span>

<p style={styles.wallet}>{doctor.wallet}</p>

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
boxShadow:"0 8px 20px rgba(0,0,0,0.08)",
textAlign:"center",
transition:"0.3s",
cursor:"pointer"
},

avatar:{
fontSize:"50px",
marginBottom:"10px"
},

name:{
color:"#2c3e50",
marginBottom:"10px"
},

badge:{
background:"#1e3c72",
color:"white",
padding:"5px 12px",
borderRadius:"20px",
fontSize:"12px",
display:"inline-block",
marginBottom:"10px"
},

wallet:{
fontSize:"12px",
color:"gray",
wordBreak:"break-all"
}

};

export default ViewDoctors;