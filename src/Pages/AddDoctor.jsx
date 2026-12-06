import { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
function AddDoctor(){
    let [name,setName]=useState("")
    let [salary,setSalary]=useState("");
    let [age,setAge]=useState("");
    let [gender,setGender]=useState("");
    let [specialization,setSpecialization]=useState("");
    
    let nav =useNavigate()

    let handleData = (e)=>
    {
     e.preventDefault()
     console.log("Name :"+name)
     console.log("Salary :"+salary)
     console.log("Age : "+age)
     console.log("Gender :"+gender)
     console.log("Specialization :"+specialization)

     let doctorDetails = { name, salary , age, gender ,specialization }
     try{
        let resp = axios.post('https://api-bdti.onrender.com/doctors',doctorDetails)
        alert('Doctor Details added Successfully')
        nav('/')
     }
     catch(error)
     {
        console.log(error)
     }

     setName("")
     setGender("")
     setSalary("")
     setSpecialization("")
     setAge("")

    }
    
       // console.log(name)
        // console.log(age)
        // console.log(salary)
        // console.log(gender)
        // console.log(specialization)
    
    return(
        <>
        <form onSubmit={handleData}>
            <h1>Add Doctor</h1>
            <input type="text" name="name" value={name} placeholder="Enter your name" onChange={(e)=>{setName(e.target.value)}} /><br/><br/>
            <input type="text" name="salary" value={salary} placeholder="Enter your salary" onChange={(e)=>{setSalary(e.target.value)}} /><br/><br/>
            <input type="text" name="age" value={age}placeholder="Enter your age" onChange={(e)=>{setAge(e.target.value)}}/><br/><br/>
            <input type="text" name="gender" value={gender} placeholder="Enter your Gender "onChange={(e)=>{setGender(e.target.value)}}/><br/><br/>
            <input type="text" name="specialization" value={specialization} placeholder="Enter your Specialization"onChange={(e)=>{setSpecialization(e.target.value)}}/><br/><br/>
            
            <input type="submit"/>
        </form>
        </>
    )
}
export default AddDoctor;