import { useState } from "react";

function App(){
    let [num, setNum] = useState(1);
    
    let decreaseNum = ()=>{
        if(num > 0){
            setNum(num-1);
        }
    }
    return <>
        {num >= 5 ? "큰 수" : "작은 수"}
        <hr></hr>
        {num}
        <button onClick={()=>{
            setNum(num+1);
        }}>증가</button>
        <button onClick={decreaseNum}>감소</button>
    </>
}

export default App;