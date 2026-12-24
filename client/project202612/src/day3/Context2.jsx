import { useContext, useState } from "react"
import { NumberContext } from "./context/NumberContext"

function Header(){
    let {setNum} = useContext(NumberContext);
    return <>
        <div style={{padding : "10px", height : "80px", border : "1px solid black"}}>
            헤더!
            <button onClick={() => setNum(prev => prev+1)}>증가</button>
        </div>
    </>
}
function Body(){
    return <>
        <div style={{padding : "10px", height : "250px", border : "1px solid black"}}>
            Body
            <Content></Content>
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
function Content(){
    return <>
        <div style={{padding : "10px", height : "150px", width: "600px", border : "1px solid black"}}>
            Content!
            <SubContent></SubContent>
        </div>
    </>
};

function SubContent(){
    let {num} = useContext(NumberContext);
    return <>
        <div style={{padding : "10px", height : "100px", width : "400px", border : "1px solid black"}}>
            SubContent!
            <h3>{num}</h3>
        </div>
    </>
}

function Context1(){
    const [num, setNum] = useState(10);

    return <>
        <div style={{padding : "20px", border : "1px solid black"}}>
            App
            <NumberContext.Provider value={{num, setNum}}>
                <Header></Header>
                <Body></Body>
                <Footer></Footer>
            </NumberContext.Provider>
        </div>
    </>
}

export default Context1;