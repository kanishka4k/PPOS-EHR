import React, { useEffect, useState } from "react";
import { getContract } from "../blockchain/contract";

function PatientRecords(){

const [records,setRecords] = useState([]);

useEffect(()=>{
loadRecords();
},[]);

const loadRecords = async () => {

try{

const { contract, account } = await getContract();

const data = await contract.methods
.getRecords(account)
.call();

setRecords(data);

}catch(err){
console.log(err);
}

};

return(

<div style={styles.container}>

<h1>My Medical Records</h1>

{records.length === 0 ? (

<p>No records available</p>

) : (

<table style={styles.table}>

<thead>
<tr>
<th>#</th>
<th>Doctor</th>
<th>Department</th>
<th>Date</th>
<th>Report</th>
</tr>
</thead>

<tbody>

{records.map((r,i)=>(
<tr key={i}>

<td>{i+1}</td>
<td>{r.doctor}</td>
<td>{r.department}</td>
<td>{new Date(r.timestamp * 1000).toLocaleString()}</td>

<td>

<a
href={`http://127.0.0.1:8080/ipfs/${r.ipfsHash}`}
target="_blank"
rel="noreferrer"
style={styles.viewBtn}
>
View Report
</a>

</td>

</tr>
))}

</tbody>

</table>

)}

</div>

);

}

const styles={

container:{
padding:"40px",
textAlign:"center",
fontFamily:"Arial"
},

table:{
width:"90%",
margin:"auto",
marginTop:"30px",
borderCollapse:"collapse"
},

viewBtn:{
color:"blue",
fontWeight:"bold"
}

};

export default PatientRecords;