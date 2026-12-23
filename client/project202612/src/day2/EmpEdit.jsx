import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EmpEdit(){
    const navigate = useNavigate();
    let [jobList, setJobList] = useState([]);

    // let [empNo, setEmpNo] = useState("");
    let [eName, setEName] = useState("");
    let [job, setJob] = useState("");
    let [sal, setSal] = useState("");
    let [deptNo, setDeptNo] = useState("");

    let { empNo } = useParams();
    
    function getUser(){
        fetch(`http://localhost:3000/emp/${empNo}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setEName(data.info.ENAME);
                setJob(data.info.JOB);
                setSal(data.info.SAL);
                setDeptNo(data.info.DEPTNO);
            })
    }

    useEffect(()=>{
        fetch(`http://localhost:3000/emp/job-list`)
            .then(res => res.json())
            .then(data => {
                setJobList(data.list);
                getUser();
            })        
    }, []);

    const setters = {
        eName : setEName,
        job : setJob,
        sal : setSal,
        deptNo : setDeptNo
    };
    function handleChange(e){
        const {value, name} = e.target;
        setters[name](value);
    }

    return <>
        <div>
            사원번호 : {empNo}
        </div>
        <div>
            이름 :
            <input value={eName} name="eName" onChange={handleChange}></input>
        </div>
        <div>
            직급 : 
            <select name="job" value={job} onChange={handleChange}>
                <option value="">:: 선택 ::</option>
                {jobList.map((item)=>{
                    return <option key={item} value={item}>{item}</option>
                })}
            </select>
        </div>
        <div>
            급여 : 
            <input value={sal} name="sal" onChange={handleChange}></input>
        </div>
        <div>
            부서 : 
            <input checked={deptNo == "10"} type="radio" value="10" name="deptNo" onChange={handleChange} /> ACCOUNTING
            <input checked={deptNo == "20"} type="radio" value="20" name="deptNo" onChange={handleChange} /> RESEARCH
            <input checked={deptNo == "30"} type="radio" value="30" name="deptNo" onChange={handleChange} /> SALES
        </div>
        <button onClick={(()=>{
            // console.log(empNo, eName, job, sal, deptNo);
            let param = { eName, job, sal, deptNo}
            console.log(param);
            fetch(`http://localhost:3000/emp/${empNo}`, {
                method : "PUT",
                headers : {"Content-type" : "application/json"},
                body : JSON.stringify(param)
            })
                .then(res => res.json())
                .then(data => {
                    alert("수정되었습니다.");
                    // navigate("/emp/list");
                })
        })}>저장</button>
    </>
}

export default EmpEdit;