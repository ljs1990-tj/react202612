import { Link } from 'react-router-dom';

function Menu() {
    console.log("test");
  return (
    <nav style={{ margin: "30px", fontSize: "40px" }}>
      <ul>
        <li><Link to="/useEffect1">useEffect1.js</Link></li>
        <li><Link to="/emp/list">Emp 리스트 실습</Link></li>
        <li><Link to="/input">input 검증</Link></li>
        <li><Link to="/custom-hook3">커스텀 hook</Link></li>

        <li><Link to="/login">로그인</Link></li>
        <li><Link to="/context2">useContext</Link></li>

        <li><Link to="/stu/list">학생목록</Link></li>
        {/* <li><Link to="/state">State.js</Link></li> */}
      </ul>
    </nav>
  );
}

export default Menu;