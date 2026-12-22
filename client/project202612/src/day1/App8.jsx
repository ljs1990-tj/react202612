import { useRef, useState } from "react";

function App(){
    let [list, setList] = useState(["자바", "오라클", "HTML"]);
    let subjectRef = useRef("");

    let [subject, setSubject] = useState("");

    return <>
        <h2>과목 목록</h2>
        <hr></hr>
        <ul>
            {list.map((item)=>{
                return <li>{item}</li>
            })}
        </ul>
        <hr></hr>
        <input ref={subjectRef} placeholder="과목입력"></input>
        <button onClick={()=>{
            // let newList = [...list, "리액트"]
            // console.log(newList);
            setList([...list, subjectRef.current.value]);
            subjectRef.current.value = "";
            subjectRef.current.focus();
        }}>추가</button>
        <hr></hr>

        <input value={subject} onChange={(e)=>{
            setSubject(e.target.value);
        }} placeholder="과목입력"></input>
        <button onClick={()=>{
            // let newList = [...list, "리액트"]
            // console.log(newList);
            setList([...list, subject]);
            setSubject("");
        }}>추가</button>
    </>
}

export default App;