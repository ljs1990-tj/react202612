import { useRef, useState } from "react";

function App(){
    let [list, setList] = useState(["자바", "오라클", "리액트"]);
    let [subject, setSubject] = useState("");
    let subjectRef = useRef("");
    return <>
        <ul>
            {list.map(item => {
                return <li>{item}</li>
            })}
        </ul>
        {/* useRef, e.target.value */}
        <input ref={subjectRef}></input>
        <button onClick={()=>{
            setList([...list, subjectRef.current.value]);
            subjectRef.current.value = "";
        }}>추가</button>
        <hr></hr>
        <input value={subject} onChange={(e)=>{
            setSubject(e.target.value);
        }}></input>
        <button onClick={()=>{
            setList([...list, subject]);
            setSubject("");
        }}>추가</button>
    </>
}

export default App;