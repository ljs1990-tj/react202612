import { useEffect, useState } from "react";

function EmpList(){
    let [list, setList] = useState();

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
                <thead></thead>
                
                <tbody></tbody>
            </table>
        </div>
    </>

}

export default EmpList;