import { useState } from "react";

function Axios02_practice() {
    const [inputValue, setInputValue] = useState({
        username: "",
    });

    const [users, setUsers] = useState([]);

    const getUserApi = async() => {
        const response = await axios.get("http://192.168.2.101:8080/users", {
            params: {username: inputValue},
        });
        setUsers(response.data);
    };

    const handleInputOnCahnge = (e) => {
        const {name, value} = e.target;
        setInputValue({
            ...inputValue,
            [name]: value,
        });
    };

    const handleInputOnKeyDown = (e) => {
        console.log(e);
        if (e.keyCode === 13) {
            // enter키
        }
        
    };

    

    return <></>
}

export default Axios02_practice;