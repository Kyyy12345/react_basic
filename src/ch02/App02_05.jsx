import { useState } from "react";

function App02_05() {
    const [id, setId] = useState("");
    const [password, setPassword] = useState("");
    const [displayId, setDisplayId] = useState("");
    const [displayPassword, setDisplayPassword] = useState("");
    return <div>
        <InputBox id={id} password={password} setId={setId} setPassword={setPassword}></InputBox>
    <ButtonBox setDisplayId={setDisplayId} setDisplayPassword={setDisplayPassword} id={id} password={password}></ButtonBox>
    <DisplayBox displayId={displayId} displayPassword={displayPassword}></DisplayBox>
    </div>
    
}

export default App02_05;

function InputBox({id, password, setId, setPassword}) {
    const handleIdOnChange = (event) => {
        setId(event.target.value);
    }

    const handlePasswordOnChange = (event) => {
        setPassword(event.target.value);
    }

    return <div className="input-box">
        <input type="text" value={id} onChange={handleIdOnChange}/>
        <input type="text" value={password} onChange={handlePasswordOnChange}/>
    </div>

}

function ButtonBox ({setDisplayId, setDisplayPassword, id, password}) {

    const handleOnClick = () => {
        setDisplayId(id);
        setDisplayPassword(password);
    }
    
    return <div className="button-box">
        <button onClick={handleOnClick}>확인</button>
    </div>
}

function DisplayBox ({displayId, displayPassword}) {

    return <div className="display-box">
        <ul>
            <li>{displayId}</li>
            <li>{displayPassword}</li>
        </ul>
    </div>
}
