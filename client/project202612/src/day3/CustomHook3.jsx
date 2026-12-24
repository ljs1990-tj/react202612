import { useState } from "react";
import useInput from "./hooks/useInput";

function CustomHook3(){
    const userId = useInput();
    const userName = useInput();

    return <>
        <div>
            아이디 : <input value={userId.value} onChange={userId.handleChange}></input>
        </div>
        <div>
            이름 : <input value={userName.value} onChange={userName.handleChange}></input>
        </div>
        <div>
            <button onClick={()=>{
                console.log(userId.value, userName.value);
            }}>클릭</button>
        </div>
    </>
}

export default CustomHook3;