
function Header(){
    return <>
        <h2>
            <a href="/" onClick={(e)=>{
                e.preventDefault();
                alert("헤더!");
            }}>헤더~~~</a>
        </h2>
    </>
}
function Content(props){
    console.log(props);
    return <>
        <div>
            <a href="/" onClick={(e)=>{
                e.preventDefault();
                props.onAlert();
            }}>{props.txt}</a>
        </div>
    </>
}

function SubContent(props){
    return <>
        <div>
            {props.contents}
            <button onClick={(e)=>{
                props.onText(props.contents);
            }}>클릭!</button>
        </div>
    </>
}

function Footer(props){
    return <>
        <h3>
            <a href="/" onClick={(e)=>{
                e.preventDefault();
                props.onTest(props.str);
            }}>{props.footerTxt}</a>
        </h3>
    </>
}

function App(){
  let str = "Hello React";
  function test(){
    alert("컨텐츠2");
  }
  return (
    <>
        <Header></Header>        
        <Content txt="컨텐츠1 ~~!!" onAlert={()=>{
            alert("컨텐츠1");
        }}></Content>
        <Content txt="ㅋㅋㅋㅋㅋㅋㅋㅋㅋ" onAlert={test}></Content>

        <hr></hr>

        <SubContent contents="리액트 재밌다~~" onText={(txt)=>{
            alert(txt + "\nㅋㅋㅋㅋㅋㅋㅋㅋ");
        }}></SubContent>
        <SubContent contents="진짜 재밌다~~" onText={(txt)=>{
            alert(txt + "\nㅎㅎㅎㅎㅎㅎㅎㅎ");
        }}></SubContent>

        <hr></hr>
        <div>{ str }</div>

        <Footer footerTxt="푸터!" str="ㅋㅋㅋ" onTest={(str)=>{
            alert(str);
        }}></Footer>
        <Footer footerTxt="푸터222" str="222" onTest={(qqq)=>{
            alert(qqq);
        }}></Footer>
    </>
  )
}

export default App;