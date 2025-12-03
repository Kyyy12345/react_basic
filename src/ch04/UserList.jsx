import { useState } from 'react';

function UserList() {
    // 초기 사용자 데이터
    const [users, setUsers] = useState([
        { id: 100, name: "김철수", age: 25 },
        { id: 200, name: "박영희", age: 30 },
        { id: 300, name: "이민지", age: 22 },
    ]);

    // [함수 정의 영역]
    // 1. filter() 메서드를 사용하여 특정 id를 가진 요소를 제외한 새 배열을 만듭니다.
    // 2. setUsers로 React 상태를 업데이트합니다.
    const handleRemoveUser = (userId) => {
        // filter: users 배열을 순회하며, 인자로 받은 userId와 ID가 같지 않은 요소만(즉, 삭제할 항목 제외) 새 배열에 담습니다.
        const newUsers = users.filter(user => user.id !== userId);
        
        // setUsers: 새 배열로 상태를 업데이트하여 화면을 갱신(리렌더링)합니다.
        setUsers(newUsers);
    };

    return (
        <div>
            <h2>사용자 목록</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>이름</th>
                        <th>나이</th>
                        <th>삭제</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => {
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <button onClick={() => handleRemoveUser(user.id)}></button>
                        </tr>
                    })}
                    {/* [렌더링 영역] */}
                    {/* map(): users 배열을 순회하며, 각 요소를 <tr> JSX 요소로 변환하여 반환합니다. */}
                    {users.map((user) => (
                        <tr key={user.id}> {/* key는 React가 요소를 추적하는 데 사용됩니다. */}
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.age}</td>
                            <td>
                                {/* 버튼 클릭 시 해당 user.id를 인자로 넘겨 삭제 함수를 호출합니다. */}
                                <button onClick={() => handleRemoveUser(user.id)}>
                                    삭제
                                </button>
                            </td>
                        </tr>
                    ))}
                
                </tbody>
            </table>
        </div>
    );
}

export default UserList;