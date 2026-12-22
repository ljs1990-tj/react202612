import { useState } from "react";


function App(){
    let letNum = 1;
    // let obj = useState(1);
    // let stateNum = obj[0];
    // let setNum = obj[1];
    let [stateNum, setNum] = useState(1);
    // console.log(obj);
    function increaseNum(){
        setNum(prev => prev+1);
        // setNum(stateNum+1);
    }
    return <>
        <div>
            let 변수 : {letNum} 
            <button onClick={()=>{
                letNum++;
                console.log(letNum);
            }}>let 증가</button>
        </div>
        <hr></hr>
        <div>
            state 변수 : {stateNum} 
            <button onClick={()=>{
                setNum(stateNum + 1);
            }}>let 증가</button>
            <button onClick={increaseNum}>외부함수 증가</button>
        </div>
    </>

}

export default App;