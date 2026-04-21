import React,{useState} from "react";

function ShareRecord(){

const [doctorWallet,setDoctorWallet]=useState("");

const shareRecord=()=>{

alert("Access shared with doctor: "+doctorWallet);

};

return(

<div style={{padding:"40px"}}>

<h1>Share Records With Doctor</h1>

<input
placeholder="Doctor Wallet Address"
value={doctorWallet}
onChange={(e)=>setDoctorWallet(e.target.value)}
style={{padding:"10px",width:"300px"}}
/>

<br/><br/>

<button onClick={shareRecord}>
Share Access
</button>

</div>

);

}

export default ShareRecord;