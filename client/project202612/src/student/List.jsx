import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function List(){
    const navigate = useNavigate();
    const [list, setList] = useState([]);

    function getStudentList(){
        fetch(`http://localhost:3000/stu`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setList(data.list);
            });
    }
    
    useEffect(()=>{
        getStudentList();
    }, [])
    return <>
        <ul>
            {list.map(item => {
                return <li> 학번 : {item.STUNO} / 
                            <a href="/" onClick={(e)=>{
                                e.preventDefault();
                                navigate(`/stu/view/${item.STUNO}`);
                            }}>이름 : {item.NAME} </a>
                        </li>
            })}
        </ul>
    </>
}

export default List;