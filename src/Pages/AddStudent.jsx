import { useState } from "react";

function AddStudent()
{
    let[studentname,setName]=useState("");
    let[fathername,setFathername]=useState("")
    let[mothername,setMothername]=useState("")
    let[dod,setDob]=useState("")
    let[course,setCourse]=useState("")
    let[gender,setGender]=useState("")

    let handleData = (e) =>
    {
        e.preventDefault()
        console.log("Name :"+studentname)
        console.log("fathername : "+fathername)
        console.log("mothername : "+mothername)
        console.log("dod :"+dod)
        console.log("course :"+course)
        console.log("gender"+gender)

        setName("")
        setFathername("")
        setMothername("")
        setDob("")
        setCourse("")
        setGender("")

    }



return(
    <>
    <form onSubmit={handleData}>
        <h1>Add Student</h1>
        <input type="text" name="studentname" value={studentname}placeholder="Enter the student name" onChange={(e)=>{setName(e.target.value)}}/><br/><br/>
        <input type="text" name="fathername" value={fathername} placeholder="Enter the father name"onChange={(e)=>{setFathername(e.target.value)}}/><br/><br/>
        <input type="text" name="mothername" value={mothername} placeholder="Enter the mother name"onChange={(e)=>{setMothername(e.target.value)}}/><br/><br/>
        <input type="text" name="dod" value={dod} placeholder="Enter the dateofbirth"onChange={(e)=>{setDob(e.target.value)}}/><br/><br/>
        <input type="text" name="course" value={course} placeholder="Enter the course name"onChange={(e)=>{setCourse(e.target.value)}}/><br/><br/>
        <input type="text" name="gender" value={gender} placeholder="Enter the gender "onChange={(e)=>{setGender(e.target.value)}}/><br/><br/>
           <input type="submit"/>
        </form>
        </>
)
}
export default AddStudent;