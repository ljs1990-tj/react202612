function SubContent(props){
    let list = props.list;
    return <>
        <ol>
            {list.map(item => {
                return <li key={item.id}>
                    <a href="/" onClick={(e)=>{
                        e.preventDefault();
                        props.onAlert(item.name);
                    }}>{item.name}</a>
                </li>
            })}
        </ol>
    </>
}

export default SubContent;