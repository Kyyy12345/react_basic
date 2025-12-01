import { useState } from "react";

function App02_04_practice() {
    const [ todos, setTodos ] = useState([]);

    
    return <>
        <InputTodos todos={todos} setTodos={setTodos}/>
        
    </>
}

export default App02_04_practice;

function InputTodos({todos, setTodos}) {
    const [ value, setValue ] = useState({
        writer: "",
        content: "",
        age: "",
    });

    const handleOnChange = (e) => {
        const { name, value: inputValue } = e.target;
        
        setValue({
            ...value,
            [name]: inputValue,
        })

        
    }

    const handleOnClick = () => {
        const todo = {
            ...value,
        }

        setTodos([...todos, todo]);

        setValue({
            writer: "",
            content: "",
            age: "",
        })
    }
    return <div>
        <input type="text" name="writer" value={value.writer} onChange={handleOnChange}/>
        <input type="text" name="content" value={value.content} onChange={handleOnChange}/>
        <input type="text" name="age" value={value.age} onChange={handleOnChange}/>
        <button onClick={handleOnClick}>등록</button>
    </div>
}

function TodoList({todos}) {
    return <ul>
        {
            todos.map(todo => <li>작성자: {todo.writer} 내용: {todo.content} 나이: {todo.age}</li>)
        }
    </ul>
}


