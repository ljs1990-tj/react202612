import { useEffect, useState } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

function EmpList(){
    const navigate = useNavigate();
    let [list, setList] = useState([]);

    function getUserList(){
        fetch(`http://localhost:3000/emp`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setList(data.list);
            });
    }    
    useEffect(()=>{
        getUserList();
    }, []);

    return <>
        <div>
            <table>
                <thead>
                    <tr>
                        <th>사번</th>
                        <th>이름</th>
                        <th>직급</th>
                        <th>급여</th>
                        <th>삭제</th>
                        <th>수정</th>
                    </tr>
                </thead>
                <tbody>
                    {list.map(item => {
                        return <tr key={item.EMPNO}>
                            <td>{item.EMPNO}</td>
                            <td>
                                <a href="/" onClick={(e)=>{
                                    e.preventDefault();
                                    navigate(`/emp/view/${item.EMPNO}`);
                                }}>{item.ENAME}</a>
                            </td>
                            <td>{item.JOB}</td>
                            <td>{item.SAL}</td>
                            <td><button onClick={()=>{
                                if(!confirm("삭제??")){
                                    return;
                                }

                                fetch(`http://localhost:3000/emp/${item.EMPNO}`, {
                                    method : "DELETE"
                                })
                                    .then(res => res.json())
                                    .then(data => {
                                        alert("삭제되었습니다!");
                                        getUserList();
                                    });
                            }}>삭제</button></td>
                            <td><button onClick={()=>{
                                navigate(`/emp/edit/${item.EMPNO}`)
                            }}>수정</button></td>
                        </tr>
                    })}
                </tbody>
            </table>
        </div>
        <div>
            <button onClick={()=>{
                navigate("/emp/add");
            }}>사원 등록</button>
        </div>
    </>

}

export default EmpList;