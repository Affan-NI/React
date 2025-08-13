import { useState } from "react";

export default function Form() {
//   let [fullName, setFullName] = useState("");
//   let[username, setUsername]=useState("");
//   let handleNameChange = (event) => {
//     // console.log(event.target.value);
//     setFullName(event.target.value);
//   };
//   let handleUsername = (event) => {
//     setUsername(event.target.value);
//   };
// OR

let [formData, setFormData]=useState({
    fullName:"",
    username:"",
    password:"",
});

let handleInputChange=(event)=>{
    let fieldName=event.target.name;
    let newValue=event.target.value;
    // console.log(fieldName);
    // console.log(newValue);
    setFormData((currData)=>{
        // currData[fieldName]=newValue
        // return {...currData};
        // OR
        return {...currData, [fieldName]:newValue};
    });
}

let handleSubmit=(event)=>{
    event.preventDefault();
    console.log(formData);
    setFormData({
        fullName:"",
        username:"",
        password:"",
    });
}


  return (
    <form onSubmit={handleSubmit}>
      <lable htmlFor="fullname" >Full Name</lable>
      <input
        placeholder="enter your full name"
        type="text"
        value={formData.fullName}
        id="fullname"
        name="fullName" // isko statevariable ke naam dete hai.
        onChange={handleInputChange}
      ></input>
    <br /><br />
    <lable htmlFor="username" >UserName</lable>
      <input
        placeholder="enter your username"
        type="text"
        value={formData.username}
        id="username"
        name="username"
        onChange={handleInputChange}
      ></input>
      <br /><br />
    <lable htmlFor="password" >Password</lable>
      <input
        placeholder="enter password"
        type="password"
        value={formData.password}
        id="password"
        name="password"
        onChange={handleInputChange}
      ></input>

      <button>Submit</button>
    </form>
  );
}
