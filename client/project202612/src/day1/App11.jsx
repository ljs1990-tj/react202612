import { useState } from "react";

function App(){
    let [user, setUser] = useState({
        id : "hong",
        name : "홍길동",
        age : 30
    });

    function userChange(e){
        let name = e.target.name; // id

        setUser({
            ...user,
            [name] : e.target.value
        });
    }

    return <>
        <div>아이디 : {user.id}</div>
        <div>이름 : {user.name}</div>
        <div>나이 : {user.age}</div>
        <hr></hr>
        <div>
            아이디 : <input value={user.id} name="id" onChange={userChange}></input>
        </div>
        <div>
            이름 : <input value={user.name} name="name" onChange={userChange}></input>
        </div>
        <div>
            나이 : <input value={user.age} name="age" onChange={userChange}></input>
        </div>
        {/* <div>
            나이 : <input value={user.age} onChange={(e)=>{
                setUser({...user, age : e.target.value});
            }}></input>
        </div> */}
        <hr></hr>
        {/* <button onClick={()=>{
            
            // setUser({...user, age : 31});
        }}>수정!</button> */}
    </>
}

export default App;