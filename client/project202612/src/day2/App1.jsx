import Header from "./component/Header";
import MainContent from "./component/MainContent";
import Footer from "./component/Footer";
import { useState } from "react";
import SubContent from "./component/SubContent";

function App(){
    let [keyword, setKeyword] = useState("");

    let [name, setName] = useState("없음");
    let list = [
        {id : "hong", name : "홍길동", age : 30},
        {id : "kim", name : "김철수", age : 25},
        {id : "park", name : "박영희", age : 20}
    ];

    return <>
        <Header header="헤더 영역!"></Header>
        <hr></hr>

        <div style={{color : "green", fontWeight : "bold"}}>keyword : {keyword}</div>

        <hr></hr>
        <MainContent txt="메인!" onFunction={(message)=>{
            alert(message);
        }}></MainContent>

        <MainContent txt="두번째!" onFunction={(message)=>{
            setKeyword(message);
        }}></MainContent>

        <MainContent txt="세번째!" onFunction={setKeyword}></MainContent>
        <hr></hr>

        <div>클릭한 이름 : {name}</div>
        <SubContent list={list} onAlert={(name)=>{
            alert(name);
            setName(name);
        }}></SubContent>
        
        <hr></hr>
        <Footer></Footer>


    </>
}

export default App;