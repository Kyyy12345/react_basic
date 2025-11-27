import React, { useState } from "react";
function Counter() {
    let num = 0;
    // let numberState = useState(0);
    // let number = numberState[0];
    // let setNumber = numberState[1];
    let [number, setNumber] = useState(0); // 별도의 메모리 공간 할당 | 변하지않는다

    console.log(number);

    const increase = () => {
        num += 1;
        console.log(num);
    }

    const dicrease = () => {
        num -= 1;
        console.log(num);
    }

    console.log("카운터 화면 렌더링");
    

    const increaseNumber = () => {
        setNumber(number + 1);
    }

    const dicreaseNumber = () => {
        setNumber(number - 1);
    }
  return <div>
      <h1>{num}</h1>
      <button onClick={increase}>+1</button>
      <button onClick={dicrease}>-1</button>

      <h1>{number}</h1>
      <button onClick={increaseNumber}>+1</button>
      <button onClick={dicreaseNumber}>-1</button>
    </div>
  
}

export default Counter;