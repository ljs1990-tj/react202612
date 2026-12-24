import { useContext, useState } from "react"
import { DarkModeContext } from "./context/DarkModeContext"

function Header(){
    let {mode, setMode} = useContext(DarkModeContext);
    return <>
        <div style={{
            padding : "10px", 
            height : "80px", 
            border : "1px solid black",
            backgroundColor : mode ? "white" : "#333333cf",
            color : mode ? "black" : "white"
        }}>
            헤더!
            <button onClick={()=> setMode(prev => !prev)}>{mode ? "☀️" : "🌙"}</button>
        </div>
    </>
}
function Body(){
    let {mode} = useContext(DarkModeContext);
    return <>
        <div style={{
            padding : "10px", 
            height : "250px", 
            border : "1px solid black",
            backgroundColor : mode ? "white" : "#333333cf",
            color : mode ? "black" : "white"
        }}>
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
    return <>
        <div style={{padding : "10px", height : "100px", width : "400px", border : "1px solid black"}}>
            SubContent!
            <h3></h3>
        </div>
    </>
}

function Context1(){
    const [mode, setMode] = useState(true);

    return <>
        <div style={{
            padding : "20px", 
            border : "1px solid black"
            // backgroundColor : mode ? "white" : "#333333cf",
            // color : mode ? "black" : "white"
        }}>
            App
            <DarkModeContext.Provider value={{mode, setMode}}>
                <Header></Header>
                <Body></Body>
                <Footer></Footer>
            </DarkModeContext.Provider>
        </div>
    </>
}

export default Context1;