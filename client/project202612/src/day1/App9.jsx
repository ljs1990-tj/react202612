import { useState } from "react";

function App(){
    let [list, setList] = useState(["자바", "오라클", "HTML"]);
    // function test(){
    //     let newList = list.filter(item => item != "HTML")
    //     console.log(newList);
    // }
    // test();

    function updateSubject(subject){
        
        setList(list.map(item => item == "오라클" ? subject : item));
        console.log(list);
    }
    
    return <>
        <h2>과목 목록</h2>
        <hr></hr>
        <ul>
            {list.map((item)=>{
                return <li>
                    {item}
                    <button onClick={()=>{
                        if(!confirm("정말삭제?")){
                            return;
                        };
                        setList(list.filter(subject => subject != item));
                    }}>삭제</button>
                </li>
            })}
        </ul>
        <button onClick={()=>{
            updateSubject("MySql");
        }}>수정</button>
        <hr></hr>
    </>
}

export default App;