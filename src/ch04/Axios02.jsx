import { useState } from "react";

function Axios02() {
    const [inputValue, setInputValue] = useState({
        username: "",
    });
    
    const [users, setUsers] = useStae([]);

    const getUserApi = async() => {
        //params 객체를 사용해 inputValue.username에 담긴 값서버로 보냄
        const response = await axios.get("http://192.168.2.101:8080/users", {
            params: {username: inputValue.username},
        });
        setUsers(response.data);
    };

    // input 창에 글자 입력할 때마다 실행
    const handleInputOnChange = (e) => {
        const {name, value} = e.target;
        setInputValue({
            ...inputValue,
            [name]: value,
        });
    };

    const handleInputOnKeyDown = (e) => {
        console.log(e);
        if (e.keyCode === 13) {
            // enter 키
        }
        
    };

    const handleSearchOnClick = () => {
        
        return (
            <>
                <input type="text" name="username" value={inputValue.username} onChange={handleInputOnChange}
                onKeyDown={handleInputOnKeyDown} />
                <button onClick={handleSearchOnClick}>검색</button>
            </>
        )
    }

    return <></>
}

export default Axios02;