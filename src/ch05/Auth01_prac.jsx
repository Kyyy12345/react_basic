import axios from "axios";
import { useState } from "react";

function Auth01_prac() {
    const [ inputValue, setInputValue ] = useState({
        username: "",
        password: "",
        name: "",
        email: "",  
    })

    const [ inputMessage, setInputMessage ] = useState({
        username: "",
        password: "",
        name: "",
        email: "",
    })

    const regexs = {
        username : {
            regex: /^[a-z0-9_-]{5,20}$/,
            message: "블라블라블라"
        }, 
        password: {
            regex: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9])[A-Za-z0-9^A-Za-z0-9\W]{8,16}$/,
            message: "얄라셩"
        },
        name: {
            regex: /^[가-힣]{2,6}$/,
            message: "요를레이후"
        },
    }

    const handleInputOnChange = (e) => {
        setInputValue({
            ...inputValue,
            [e.target.name] : e.target.value,
        });

        if (regexs[e.target.name].regex.test(e.target.value)) {
            setInputMessage({
                ...inputMessage,
                [e.target.name]: "",
            });
        } else {
            setInputMessage({
                ...inputMessage,
                [e.target.name]: regexs[e.target.name].message,
            });
        }
    }

    const handleSignupOnClick = () => {
        if(Object.values(inputMessage).map(message => !!message).includes(true)) {
            alert("입력정보 확인");
            return;
        }
        
    }

    const signupRequest = async() => {
        try {
            const response = await axios.post("http://localhost:8080/api/auth/signup", inputValue);
            console.log(response);
            alert("회원가입 완료.");
            
        } catch (error) {
            console.log(error);
            
        }
    }
    return <>
        <div>
            <div>
                <input type="text" placeholder="사용자이름" name="username" value={inputValue.username} onChange={handleInputOnChange}/>
                <span>{inputMessage.username}</span>
            </div>
        </div>
    </>
}

export default Auth01_prac;