import React,{useEffect,useState} from "react";
import {getContract} from "../blockchain/contract";
import {useNavigate} from "react-router-dom";

function DoctorPatients(){

const [patients,setPatients] = useState([]);
const navigate = useNavigate();

useEffect(()=>{
loadPatients();
},[]);

const loadPatients = async ()=>{

try{

const {contract} = await getContract();

const addresses = await contract.methods.getAllPatients().call();

let list=[];

for(let i=0;i<addresses.length;i++){

const p = await contract.methods.patients(addresses[i]).call();

list.push({
wallet:addresses[i],
name:p.name,
hhNumber:p.hhNumber
});

}

setPatients(list);

}catch(err){
console.log(err);
}

};

return(

<div style={{padding:"40px"}}>

<h2>My Patients</h2>

<table border="1" cellPadding="10" style={{marginTop:"20px"}}>

<thead>

<tr>
<th>#</th>
<th>Name</th>
<th>HH Number</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{patients.map((p,i)=>(

<tr key={i}>

<td>{i+1}</td>
<td>{p.name}</td>
<td>{p.hhNumber}</td>

<td>

<button
onClick={() => navigate(`/add-record/${p.wallet}`)}
>
Add Record
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

);

}

export default DoctorPatients;