import axios from "axios";
import { useState } from "react";

function Axios02_practice() {
    const [ inputValue, setInputValue ] = useState({
        username: "",
    })

    const [ users, setUsers ] = useState([]);

    const getUserApi = async () => {
        const response = await axios.get("http://192.168.2.101:8080/users", {
            params: { username: inputValue.username },
        })
        setUsers(response.data);
    }

    const handleInputOnChange = (e) => {
        const { name , value } = e.target;
        setInputValue({
            ...inputValue,
            [name] : value,
        })
    }

    const handleInputOnKeyDown = (e) => {
        if (e.keyCode === 13 ) {
            // 엔터쓰
        }
    }

    return <>
        <input type="text" name="username" value={inputValue.username} onChange={handleInputOnChange} 
        onKeyDown={handleInputOnKeyDown}/>
        <button onClick={handleSearchOnClick}>검색</button>
    </>
}

export default Axios02_practice;