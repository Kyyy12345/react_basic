import { useState } from "react";

function App02_02() {
    
    const [id, setId] = useState("");
    const [password, setPassword] = useState("");
    const [displayId, setDisplayId] = useState("");
    const [displayPassword, setDisplayPassword] = useState("");

    return <div>
        <InputBox id={id} setId={setId} password={password} setPassword={setPassword} />
        <ButtonBox setDisplayId={setDisplayId} setDisplayPassword={setDisplayPassword} id={id} password={password}/>
        <DisplayBox displayId={displayId} displayPassword={displayPassword} />
    </div>
}


export default App02_02;

function InputBox({id, setId , password, setPassword}) {



    const handleIdOnChange = (event) => {
        console.log(event.target.value);
        setId(event.target.value);
    }

    const handlePasswordOnChange = (event) => {
        console.log(event.target.value);
        setPassword(event.target.value);
    }

    return <div className="input-box">
        <input type="text" onChange={handleIdOnChange}/>
        <input type="text" onChange={handlePasswordOnChange}/>
    </div>
}


function ButtonBox({setDisplayId, setDisplayPassword, id, password}) {

    const handleOnClick = () => {
        setDisplayId(id);
        setDisplayPassword(password);
    }

    return <div className="button-box">
        <button onClick={handleOnClick}>확인</button>
    </div>
}

function DisplayBox({displayId, displayPassword}) {

    return <div className="display-box">
        <ul>
            <li>{displayId}</li>
            <li>{displayPassword}</li>
        </ul>
    </div>
}