import React,{useState} from "react";

function Patients(){

const [patient,setPatient] = useState("");

return(

<div style={{textAlign:"center"}}>

<h2>Search Patient</h2>

<input
placeholder="Patient Wallet Address"
onChange={(e)=>setPatient(e.target.value)}
/>

<br/><br/>

<a href={"/records?patient="+patient}>
View Records
</a>

</div>

)

}

export default Patients;