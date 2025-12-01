import { useState } from "react";

function Inputs() {
    const [ fullName, setFullName] = useState("");
    const [ age, setAge] = useState("");
    const [ displayFullName, setDisplayFullName] = useState("");
    const [ displayAge, setDisplayAge] = useState("");

    const handleFullnameOnChange = (event) => {
        setFullName(event.target.value);
        
    }

    const handleAgeOnChange = (event) => {
        setAge(event.target.value)
        
    }

    const handleOnClick = ({fullName, age, setDisplayFullName, setDisplayAge}) => {
        setDisplayFullName(fullName);
        setDisplayAge(age);
    }

    

    return <>
    <input type="text" placeholder="이름" value={fullName} onChange={handleFullnameOnChange} />
    <input type="text" placeholder="나이" value={age} onChange={handleAgeOnChange}/>
    <button onClick={handleOnClick}>등록</button>
    <h2>이름: {displayFullName}</h2>
    <h2>나이: {displayAge}</h2>
    </>
}

export default Inputs;



