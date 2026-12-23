import { useEffect, useState } from "react";

function EmpAdd(){
    let [jobList, setJobList] = useState([]);
    useEffect(()=>{
        fetch(`http://localhost:3000/emp/job-list`)
            .then(res => res.json())
            .then(data => {
                setJobList(data.list);
            })
    }, []);
    return <>
        <div>
            사원번호 : 
            <input></input>
        </div>
        <div>
            이름 :
            <input></input>
        </div>
        <div>
            직급 : 
            <select>
                <option value="">:: 선택 ::</option>
                {jobList.map((item)=>{
                    return <option key={item} value={item}>{item}</option>
                })}
            </select>
        </div>
        <div>
            급여 : 
            <input></input>
        </div>
        <div>
            부서 : 
            <input type="radio" value="10" /> ACCOUNTING
            <input type="radio" value="20" /> RESEARCH
            <input type="radio" value="30" /> SALES
        </div>
        <button>저장</button>
    </>
}

export default EmpAdd;