import { useState, useRef } from "react";
import "../App.css";
function App() {
   
    const [list, setList] = useState([
        { id: 1, name: "홍길동", age: 20 },
        { id: 2, name: "김철수", age: 23 },
        { id: 3, name: "박영희", age: 25 }
    ]);

    const [student, setStudent] = useState({
        name: "",
        age: ""
    });

    const nextId = useRef(4);
    
    function handleChange(e) {
        const { name, value } = e.target;
        // const name = e.target.name;
        // const value = e.target.name;

        setStudent({
            ...student,
            [name]: value
        });
    }

    function addStudent() {
        if (student.name.trim() === "" || student.age === "") {
            alert("학생 정보를 입력해 주세요.");
            return;
        }

        const newStudent = {
            id: nextId.current,
            name: student.name,
            age: Number(student.age)
        };

        nextId.current++;
        setList([...list, newStudent]);
        setStudent({ name: "", age: "" });
    }

    function removeStudent(id) {
        setList(
            list.filter((item) => item.id !== id)
        );
    }

    function updateStudent(id) {
        setList(
            list.map((item) =>
                item.id === id
                    ? { ...item, age: item.age + 1 }
                    : item
            )
        );
    }
    
    return (
        <div>
            <h2>학생 관리 프로그램</h2>

            <input name="name" placeholder="이름" value={student.name} onChange={handleChange} />
            <input name="age" placeholder="나이" value={student.age} onChange={handleChange} />
            <button onClick={addStudent}>추가</button>
            
            <hr></hr>

            <table>
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>이름</th>
                        <th>나이</th>
                        <th>관리</th>
                    </tr>
                </thead>

                <tbody>
                    { list.map((item) => {
                        return <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.age}</td>
                            <td>
                                <button onClick={() => updateStudent(item.id)}>
                                    나이 +1
                                </button>

                                <button onClick={() => removeStudent(item.id)}>
                                    삭제
                                </button>
                            </td>
                        </tr>
                    })}
                </tbody>
            </table>

            <div>전체 학생 수 : {list.length}명</div>
        </div>
    );
}

export default App;