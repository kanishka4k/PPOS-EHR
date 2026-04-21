import React, { useState } from "react";
import { getContract } from "../blockchain/contract";

function RegisterDoctor(){

const [wallet,setWallet] = useState("");
const [name,setName] = useState("");
const [department,setDepartment] = useState("");
const [loading,setLoading] = useState(false);

const registerDoctor = async () => {

if(wallet === "" || name === "" || department === ""){
alert("Please fill all fields");
return;
}

try{

setLoading(true);

const { contract, account } = await getContract();

if(!contract){
alert("Contract not loaded");
setLoading(false);
return;
}

await contract.methods
.registerDoctor(wallet,name,department)
.send({ from: account });

alert("Doctor Registered Successfully");

setWallet("");
setName("");
setDepartment("");

}catch(err){

console.log("Register Doctor Error:", err);

if(err?.message){
alert(err.message);
}else{
alert("Transaction Failed");
}

}

setLoading(false);

};

return(

<div style={styles.container}>

<div style={styles.card}>

<h2 style={styles.title}>Register Doctor</h2>

<input
type="text"
placeholder="Doctor Wallet Address"
value={wallet}
onChange={(e)=>setWallet(e.target.value)}
style={styles.input}
/>

<input
type="text"
placeholder="Doctor Name"
value={name}
onChange={(e)=>setName(e.target.value)}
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
<option value="Dermatology">Dermatology</option>

</select>

<button
style={styles.button}
onClick={registerDoctor}
disabled={loading}
>
{loading ? "Processing..." : "Register Doctor"}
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

export default RegisterDoctor;