import Header from "./component/Header";
import MainContent from "./component/MainContent";
import Footer from "./component/Footer";
import { useState } from "react";

function App(){
    let [keyword, setKeyword] = useState("");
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
        <Footer></Footer>
    </>
}

export default App;