import { useState } from "react";

function App02_03_practice() {
    const [ todos, setTodos] = useState([]);
    return <>
        <TodoInput todos={todos} setTodos={setTodos}/>
        <TodoList todos={todos}/>  
    </>
}



function TodoInput({todos, setTodos}) {
    const [ value, setValue ] = useState("");

    const handleTodoOnChange = (event) => {
        setValue(event.target.value);
    }

    const handleOnClick = () => {

        const todo = {
            content: value,
            writeDate: new Date().toLocaleDateString(),
        }

        setTodos([...todos, todo]);
        
        setValue("");
    }

    return <>
        <input type="text" value={value} onChange={handleTodoOnChange}/>
        <button onClick={handleOnClick}>등록</button>
    </>
}

function TodoList({todos}) {

    return <ul>
        {
            todos.map(todo => <li>내용: {todo.content} 작성일: {todo.writeDate}</li>)
        }
    </ul>
}

export default App02_03_practice;