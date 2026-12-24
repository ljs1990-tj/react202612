import { useState } from "react"

function Header(props){
    return <>
        <div style={{padding : "10px", height : "80px", border : "1px solid black"}}>
            헤더!
            <button onClick={() => props.setNum(prev => prev+1)}>증가</button>
        </div>
    </>
}
function Body(props){
    return <>
        <div style={{padding : "10px", height : "250px", border : "1px solid black"}}>
            Body
            <Content num={props.num}></Content>
        </div>
    </>
}
function Footer(){
    return <>
        <div style={{padding : "10px", height : "80px", border : "1px solid black"}}>
            푸터!
        </div>
    </>
}

function LSide(){
    return <>
    
    </>
}
function Content(props){
    return <>
        <div style={{padding : "10px", height : "150px", width: "600px", border : "1px solid black"}}>
            Content!
            <SubContent num={props.num}></SubContent>
        </div>
    </>
};

function SubContent(props){
    return <>
        <div style={{padding : "10px", height : "100px", width : "400px", border : "1px solid black"}}>
            SubContent!
            <h3>{props.num}</h3>
        </div>
    </>
}

function Context1(){
    const [num, setNum] = useState(10);
    return <>
        <div style={{padding : "20px", border : "1px solid black"}}>
            App
            <Header setNum={setNum}></Header>
            <Body num={num}></Body>
            <Footer></Footer>
        </div>
    </>
}

export default Context1;