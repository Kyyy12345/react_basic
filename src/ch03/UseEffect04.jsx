import { useEffect, useState } from "react";

function UseEffect04() {
    const [num, setNum] = useState(0);
    const [square, setSquare] = useState(0);
    const [isZero, setIsZero] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setSquare(num ** 2);
        }, 5000);
        
    }, [num])

    useEffect(() => {
        setIsZero(square === 0);
    }, [square])

    useEffect(() => {
        if (isZero) {
            setTimeout(() => {
                alert("숫자를 증가시켜 확인.")
            }, 1000);
        }
    }, [isZero])

    const handleOnclick = (value) => {
        if (num < 1 && value < 0) {
            return;
        }
        setNum(value + num);
        // setSquare((value + num) ** 2);
    }
    
    return <>
        <h2>{num}</h2>
        <h2>{square}</h2>
        <button onClick={() => handleOnclick(1)}>+1</button>
        <button onClick={() => handleOnclick(-1)}>-1</button>
    </>
}

export default UseEffect04;