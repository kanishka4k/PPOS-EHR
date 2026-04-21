import React from "react";
import { useNavigate } from "react-router-dom";

function Home(){

const navigate = useNavigate();

const connectAdmin = async () => {

try{

if(window.ethereum){

const accounts = await window.ethereum.request({
method: "eth_requestAccounts"
});

const wallet = accounts[0];

/* IMPORTANT
Replace this with the wallet you used to deploy the contract
*/

const adminWallet = "0x84590c0350c85CAC5C73DcA5a28df93234104Fc9";

if(wallet.toLowerCase() === adminWallet.toLowerCase()){

navigate("/admin");

}else{

alert("Access Denied: Not Admin Wallet");

}

}else{

alert("Please install MetaMask");

}

}catch(error){

console.log(error);
alert("Wallet connection failed");

}

};

const goDoctor = () =>{

navigate("/doctor-dashboard");

};

const goPatient = () =>{

navigate("/patient");

};

return(

<div style={styles.container}>

<h1>PPoS-EHR</h1>

<p style={styles.subtitle}>
Blockchain Based Electronic Health Record System
</p>

<div style={styles.cardContainer}>

<div style={styles.card} onClick={connectAdmin}>

<h2>Admin</h2>
<p>Manage Doctors & Patients</p>

</div>

<div style={styles.card} onClick={goDoctor}>

<h2>Doctor</h2>
<p>Upload and manage records</p>

</div>

<div style={styles.card} onClick={goPatient}>

<h2>Patient</h2>
<p>View personal health records</p>

</div>

</div>

</div>

);

}

const styles = {

container:{
height:"100vh",
display:"flex",
flexDirection:"column",
justifyContent:"center",
alignItems:"center",
background:"#2e4a7d",
color:"white",
fontFamily:"Arial"
},

subtitle:{
marginTop:"10px",
marginBottom:"40px",
fontSize:"18px"
},

cardContainer:{
display:"flex",
gap:"40px"
},

card:{
background:"white",
color:"#2e4a7d",
padding:"30px",
width:"220px",
textAlign:"center",
borderRadius:"10px",
cursor:"pointer",
boxShadow:"0 5px 10px rgba(0,0,0,0.2)"
}

};

export default Home;