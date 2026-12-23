import { useState } from "react";

function App(){
    let [pwd1, setPwd1] = useState("");
    let [pwd2, setPwd2] = useState("");

    let pwd1Valid = pwd1.length >= 6 && pwd1.trim() != "";
    let pwdConfirm = pwd1 === pwd2 ;
    return <>
        <div>아이디 <input></input></div>
        <div>
            비밀번호 
            <input 
                type="password" 
                value={pwd1} 
                onChange={(e)=> setPwd1(e.target.value) }
            />
            {pwd1 != "" && 
                <div style={{color : pwd1Valid ? "blue" : "red"}}>{pwd1Valid ? "사용 가능한 비밀번호 입니다." : "6글자 이상 입력해주세요."}</div>
            }
        </div>
        <div>비밀번호 확인 
            <input 
                type="password" 
                value={pwd2} 
                onChange={(e) => setPwd2(e.target.value)}
            />
            {pwd2 != "" && 
                <div style={{color : pwdConfirm ? "blue" : "red"}}>{pwdConfirm ? "같습니다." : "다릅니다."}</div>
            }
        </div>
    </>
}

export default App;