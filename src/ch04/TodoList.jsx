import { useState } from 'react';

let nextId = 4; // 새로운 할 일에 사용할 고유 ID

function TodoList() {
    const [todos, setTodos] = useState([
        { id: 1, text: "React Hook 배우기", isDone: true },
        { id: 2, text: "점심 식사 메뉴 정하기", isDone: false },
        { id: 3, text: "운동 30분 하기", isDone: false },
    ]);
    const [newTodo, setNewTodo] = useState('');

    // ** 1. 완료 상태 토글 함수 (Map 사용) **
    const handleToggleTodo = (id) => {
        // 여기에 코드를 작성하세요. (map()을 사용하여 특정 id의 isDone만 반전)
        const updatedTodos = todos.map(todo => {
            // 여기에 조건문을 넣어 보세요.
            if (todo.id === id) {
                return {
                    ...todo,
                    isDone: !todo.isDone,
                };
            }
            // 힌트: { ...todo, isDone: !todo.isDone } 형태로 객체를 반환합니다.
        });
        setTodos(updatedTodos);
    };

    // ** 2. 항목 추가 함수 (Spread Operator 사용) **
    const handleAddTodo = () => {
        if (newTodo.trim() === '') return;

        // 여기에 코드를 작성하세요. (새로운 todo 객체를 만들어 기존 배열에 추가)
        const newTodoItem = {
            id: nextId++,
            text: newTodo,
            isDone: false,
            // text와 isDone을 설정하세요.
            // 힌트: ...
        };

        setTodos(newTodoItem);
        setNewTodo('');
    };

    return (
        <div>
            <h2>Todo List</h2>
            <div>
                <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="새로운 할 일"
                />
                <button onClick={handleAddTodo}>+ 추가</button>
            </div>
            
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {todos.map(todo => {
                    <li key={todo.id} onClick={() => handleToggleTodo(todo.id)}>
                        
                    </li>
                })}
                {/* ** 3. 목록 렌더링 영역 (Map 사용) ** */}
                {/* 여기에 todos 배열을 map()으로 렌더링하세요. */}
                {/* 힌트: isDone 여부에 따라 스타일을 적용하고, 클릭 이벤트를 연결하세요. */}
                
            </ul>
        </div>
    );
}

export default TodoList;