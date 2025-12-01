import { useState } from "react";

function App02_4() {
  // 전체 todo 객체들이 들어 있는 배열을 저장 할 상태 만들기
  const [todos, setTodos] = useState([]);

  return (
    <>
      <TodoInput todos={todos} setTodos={setTodos} />
      <TodoList todos={todos} />
    </>
  );
}

// TodoInput 컴포넌트에서만 쓰기 때문에 객체로 뺌
function TodoInput({ todos, setTodos }) {
  //  // content, writer를 하나의 객체로 관리
  // 이 컴포넌트에서만 쓰기 때문에 전역으로 뺄 필요가 없음

  // input 창 별로 OnChange 를 만들 필요가 없음이 장점
  const [value, setValue] = useState({
    content: "",
    writer: "",
    age: "",
  });
  //   const [inputValue, setInputValue] = useState("");
  //   const [writer, setWriter] = useState("");

  // input 내용 value 상태에 저장
  const handleOnChange = (e) => {
    const { name, value: inputValue } = e.target;
    setValue({
      ...value,
      [name]: inputValue,
    });
  };

  // 등록버튼 누르면 이 함수 동작
  const handleOnClick = () => {
    const newTodo = {
      //새로 추가할 todo 객체
      //   content: value.content,
      //   writer: value.writer,
      ...value,
      writeDate: new Date().toLocaleDateString(),
    };
    setTodos([...todos, newTodo]);     // todo 배열에 추가
    // 새로운 배열을 만들어서 기존의 todos에 들어있던 요소들 
    // 스프레드로 다 복사하고 마지막에 새로만든 todo 객체 추가
    setValue({
            writer: "",
            content: "",
            age: "",
        });   // input 내용 초기화
  };

  return (
    <div>
      <input
        type="text"
        name="content"
        placeholder="todo"
        value={value.content}
        onChange={handleOnChange}
      />
      <input
        type="text"
        name="writer"
        placeholder="작성자"
        value={value.writer}
        onChange={handleOnChange}
      />
      <input
        type="text"
        name="age"
        placeholder="작성자 나이"
        value={value.age}
        onChange={handleOnChange}
      />
      <button onClick={handleOnClick}>추가</button>
    </div>
  );
}

function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((todo, index) => (
        <li key={index}>
          내용: {todo.content} 작성일: {todo.writeDate} 작성자: {todo.writer}  작성자나이: {todo.age}
        </li>
      ))}
    </ul>
  );
}

export default App02_4;
