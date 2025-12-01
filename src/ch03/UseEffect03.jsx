import { useEffect, useState } from "react";


function UseEffect03() {
    console.log("Conponent 함수 호출됨");
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [result, setResult] = useState(0);
    
    useEffect(() => {
        console.log("마운트");

    });

    useEffect(() => {
        console.log("num 변화");
        
        setResult(num1+ num2);
    },[num1, num2]); // 배열안에 num1, num2 변화만 감지한다
    

    const handleNum1Onclick = () => {
        setNum1(num1+1);
    }

    const handleNum2Onclick = () => {
        setNum2(num2+1);
        
    }

    console.log("JSX 리턴 직전");
    

    return <>
        <button onClick={handleNum1Onclick}>num1 = {num1}</button>
        <button onClick={handleNum2Onclick}>num2 = {num2}</button>
        <h2>{num1} + {num2} = {result}</h2>
    </>
}

export default UseEffect03;