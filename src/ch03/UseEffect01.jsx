import { useEffect, useState } from "react";

function UseEffect01() {
    const [num1, setNum1] = useState(0); //랜더링으로 다시 호출한다
    const [num2, setNum2] = useState(0);
    const [result, setResult] = useState(0);

    const handleNum1OnClick = () => {
        setNum1(num1 + 1); // 상태가 바뀌면 / 주소에서 가져온 값을 바꾼거 여기서 num1은 위에 정의된 num1의 "주소의 값"만 가져온거임!!!
        console.log(num1);
        console.log(num2);
        setResult(num1+num2);
        
        
    }

    const handleNum2OnClick = () => {
        setNum2(num2+1);
        console.log(num2);
        setResult(num1+num2);
    }

    // const handleOnChange = (event) => {
    //     setResult()
    // }

    
    return <>
        <button onClick={handleNum1OnClick}>num1={num1}</button>
        <button onClick={handleNum2OnClick}>num2={num2}</button>
        <h1>{num1} + {num2} = {result}</h1>
    </>
}

export default UseEffect01;