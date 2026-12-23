import { useState } from "react";

function App(){
    let [subject, setSubject] = useState("");
    let [gender, setGender] = useState("M");
    let [hobby, setHobby] = useState([]);

    let register = ()=>{
        console.log(gender);
    }

    const hobbyChange = (e) => {
        const { value, checked } = e.target;
        if(checked){
            setHobby([...hobby, value]);
        } else {
            setHobby(hobby.filter(item => item != value));
        }
    }

    return <>
        <div>
            <select value={subject} onChange={(e)=> setSubject(e.target.value)}>
                <option value="">:: 선택 ::</option>
                <option value="java">자바</option>
                <option value="oracle">오라클</option>
                <option value="html">HTML</option>
            </select>
        </div>
        <hr></hr>
        <div>
            성별 : 
            <input 
                type="radio" 
                name="gender" 
                value="M" 
                checked={gender === "M"}
                onChange={(e)=>{
                    setGender(e.target.value);
                }}/> 남자
            
            <input 
                type="radio" 
                name="gender" 
                value="F" 
                checked={gender === "F"}
                onChange={(e)=>{
                    setGender(e.target.value);
                }}/> 여자
        </div>
        <hr></hr>
        <div>
            취미 : 
                <input 
                    type="checkbox" 
                    value="study"
                    checked={hobby.includes("study")}
                    onChange={hobbyChange}
                /> 공부
                <input 
                    type="checkbox" 
                    value="game"
                    checked={hobby.includes("game")}
                    onChange={hobbyChange}
                /> 게임
                <input 
                    type="checkbox" 
                    value="movie"
                    checked={hobby.includes("movie")}
                    onChange={hobbyChange}
                /> 영화감상
        </div>
        <div>선택한 취미 : { hobby.join(", ") }</div>
        <hr></hr>
        <div>
            <button onClick={register}>클릭</button>
        </div>
    </>
}

export default App;