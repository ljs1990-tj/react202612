import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function EmpAdd(){
    const navigate = useNavigate();
    let [jobList, setJobList] = useState([]);

    let [empNo, setEmpNo] = useState("");
    let [eName, setEName] = useState("");
    let [job, setJob] = useState("");
    let [sal, setSal] = useState("");
    let [deptNo, setDeptNo] = useState("");

    useEffect(()=>{
        fetch(`http://localhost:3000/emp/job-list`)
            .then(res => res.json())
            .then(data => {
                setJobList(data.list);
            })
    }, []);

    const setters = {
        empNo : setEmpNo,
        eName : setEName,
        job : setJob,
        sal : setSal,
        deptNo : setDeptNo
    };
    function handleChange(e){
        const {value, name} = e.target;
        setters[name](value);
    }

    let empNoVaild = empNo.length == 4;

    return <>
        <div>
            사원번호 : 
            <input value={empNo} name="empNo" onChange={handleChange}></input>
            {empNo != "" && 
                <div style={{color : empNoVaild ? "blue" : "red"}}>{empNoVaild ? "사용 가능한 사번입니다." : "사번은 4글자 입니다."}</div>
            }
        </div>
        <div>
            이름 :
            <input value={eName} name="eName" onChange={handleChange}></input>
        </div>
        <div>
            직급 : 
            <select name="job" onChange={handleChange}>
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
            <input type="radio" value="10" name="deptNo" onChange={handleChange} /> ACCOUNTING
            <input type="radio" value="20" name="deptNo" onChange={handleChange} /> RESEARCH
            <input type="radio" value="30" name="deptNo" onChange={handleChange} /> SALES
        </div>
        <button onClick={(()=>{
            // console.log(empNo, eName, job, sal, deptNo);
            let param = {empNo, eName, job, sal, deptNo}
            console.log(param);
            fetch(`http://localhost:3000/emp`, {
                method : "POST",
                headers : {"Content-type" : "application/json"},
                body : JSON.stringify(param)
            })
                .then(res => res.json())
                .then(data => {
                    alert("추가되었습니다.");
                    navigate("/emp/list");
                })
        })}>저장</button>
    </>
}

export default EmpAdd;