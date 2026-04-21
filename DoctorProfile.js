import React, { useEffect, useState } from "react";
import { getContract } from "../blockchain/contract";

function DoctorProfile(){

const [doctor,setDoctor] = useState({
name:"",
department:"",
wallet:""
});

useEffect(()=>{
loadDoctor();
},[]);

const loadDoctor = async ()=>{

try{

const { contract, account } = await getContract();

const data = await contract.methods.doctors(account).call();

setDoctor({
name:data.name,
department:data.department,
wallet:account
});

}catch(error){

console.log(error);

}

};

return(

<div style={styles.container}>

<h1 style={styles.title}>Doctor Dashboard</h1>

<div style={styles.card}>

<div style={styles.profileRow}>

<img
src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png"
alt="doctor"
style={styles.avatar}
/>

<div>

<h2 style={styles.name}> {doctor.name}</h2>

<p style={styles.info}>
<b>Department:</b> {doctor.department}
</p>

<p style={styles.wallet}>
<b>Wallet:</b> {doctor.wallet}
</p>

</div>

</div>

</div>

</div>

);

}

const styles = {

container:{
padding:"40px",
background:"#f5f7fa",
minHeight:"100vh",
fontFamily:"Arial"
},

title:{
marginBottom:"30px"
},

card:{
background:"white",
padding:"25px",
borderRadius:"12px",
boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
maxWidth:"520px",   // card size
width:"100%"
},

profileRow:{
display:"flex",
alignItems:"center",
gap:"20px"
},

avatar:{
width:"85px"
},

name:{
marginBottom:"8px",
color:"#1e3c72"
},

info:{
fontSize:"17px",
marginBottom:"8px"
},

wallet:{
fontSize:"14px",
color:"#444",
wordBreak:"break-word",   // keeps wallet inside card
overflowWrap:"break-word"
}

};

export default DoctorProfile;