import { useState } from "react";

// 직접 만드는 hook
function useCounter(){
    let [count, setCount] = useState(1);
    function increase(){
        setCount(prev => prev + 1);
    }
    function decrease(){
        setCount(prev => prev - 1);
    }

    return { count, increase, decrease }
}

function CountUp(){
    let [count, setCount] = useState(1);
    function increase(){
        setCount(prev => prev + 1);
    }
    function decrease(){
        setCount(prev => prev - 1);
    }

    return <>
        <h3>Count : {count}</h3>
        <div>
            <button onClick={increase}>증가</button>
            <button onClick={decrease}>감소</button>
        </div>
    </>
}

function CustomHook1(){
    let {count, increase, decrease} = useCounter();
    return <>
        <CountUp></CountUp>
        <hr></hr>
        <h3>Count : {count}</h3>
        <div>
            <button onClick={increase}>증가</button>
            <button onClick={decrease}>감소</button>
        </div>
    </>
}

export default CustomHook1;