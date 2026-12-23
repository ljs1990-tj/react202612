import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function EmpView(){
    // let empNo = useParams().empNo;
    let [info, setInfo] = useState();
    let { empNo } = useParams();
    
    function getUser(){
        fetch(`http://localhost:3000/emp/${empNo}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
            })
    }

    useEffect(()=>{
        getUser();
    }, []);

    return <></>
}

export default EmpView;