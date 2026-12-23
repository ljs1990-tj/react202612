import { useRef, useState } from "react";

function App(){
    let letNum = 1;
    let [stateNum, setNum] = useState(1);
    let refNum = useRef(1);

    let refId = useRef("");
    let [id, setId] = useState("");
    return <>
        <div>일반변수 : {letNum}</div>
        <div>useState : {stateNum}</div>
        <div>useRef : {refNum.current}</div>
        <hr></hr>
        <button onClick={()=>{
            letNum += 1;
            console.log(letNum);
        }}>일반변수 +1</button>
        <button onClick={()=>{
            setNum(stateNum+1);
        }}>useState +1</button>
        <button onClick={()=>{
            refNum.current += 1;
        }}>useRef +1</button>

        <hr></hr>
        <input ref={refId}></input>
        <button onClick={()=>{
            console.log(refId.current.value);
        }}>클릭</button>
        <hr></hr>

        <input value={id} onChange={(e)=>{
            setId(e.target.value);
        }}></input>
        <button onClick={()=>{
            console.log(id);
        }}>클릭</button>

    </>
}

export default App;