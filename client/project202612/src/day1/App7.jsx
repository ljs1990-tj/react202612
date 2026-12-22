import { useState } from "react";

function App(){
    let [id, setId] = useState("");
    let [pwd, setPwd] = useState("");
    function handleChange(e, cb){
        console.log(cb);
        cb(e.target.value);
        // if(e.target.name == "id"){
        //     setId(e.target.value);
        // } else if (e.target.name == "pwd"){
        //     setPwd(e.target.value);
        // }
    }
    return <>
        <div>
            아이디 : <input name="id" value={id} onChange={()=>{
                handleChange(setId);
            }}></input>
        </div>
        <div>
            비밀번호 : <input name="pwd" value={pwd} onChange={handleChange} type="password"></input>
        </div>
    </>
};

export default App;