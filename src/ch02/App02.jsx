import "./style.css";
import React, { useState } from "react";

function App02() {
  console.log("메인 박스");

  const [name, setName] = useState("");     // input의 value 값이 변하면 
  const [name2, setName2] = useState("");   // 확인 버튼이 눌러지면
  const [age, setAge] = useState("");
  const [age2, setAge2] = useState(""); 

  const data = {
    title: "리액트 기초 시작",
    nameValue: "기본 이름",
    age: "0",
  };

  const handleNameInputOnChange = (event) => {
    console.log(name);
    console.log(event.target.value);
    setName(event.target.value);
    
  }

  const handleAgeInputOnChange = (event) => {
    console.log(event.target.value);
    setAge(event.target.value);
  }

  const handleOkOnClick = () => {
    setName2(name);
    setAge2(age);
    setName("");
    setAge("");
  }

  const handleResetOnClick = () => {
    setName2("");
    setAge2("");
    setName("");
    setAge("");
  }

  return (
    <div className="main-box">
      <div className="title-box">
        <h1>제목: {data.title}</h1>
      </div>
      <div className="input-box">
        <input type="text" value={name} onChange={handleNameInputOnChange}/> {/*그냥 value쓰면 페인팅이 안된다 value로 고정을 시켜버림 */}
        {/* value 있으면 input 창 입력 막힘 -> defaultValue 쓸 것 */}
        <input type="text" value={age} onChange={handleAgeInputOnChange} />
      </div>
      <div className="button-box">
        <button onClick={handleOkOnClick}>확인</button>
        <button onClick={handleResetOnClick}>초기화</button>
      </div>
      <div className="display-box">
        <ul>
          <li>이름: {name2}</li>
          <li>나이: {age2}</li>
        </ul>
      </div>
    </div>
  );
}

export default App02;