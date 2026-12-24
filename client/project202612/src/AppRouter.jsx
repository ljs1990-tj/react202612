import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './Menu';
import App4 from './day2/App4';
import App from './day2/App7';
import EmpList from './day2/EmpList';
import EmpView from './day2/EmpView';
import EmpAdd from './day2/EmpAdd';
import EmpEdit from './day2/EmpEdit';
import CustomHook3 from './day3/CustomHook3';
import Login from './day3/Login';
import Register from './day3/Register';
import Context2 from './day3/Context3';
import List from './student/List';
import View from './student/View';


function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/useEffect1" element={<App4 />} />
        <Route path="/input" element={<App />} />
        <Route path="/emp/list" element={<EmpList />} />
        <Route path="/emp/add" element={<EmpAdd />} />
        <Route path="/emp/view/:empNo" element={<EmpView />} />
        <Route path="/emp/edit/:empNo" element={<EmpEdit />} />

        <Route path="/custom-hook3" element={<CustomHook3 />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/context2" element={<Context2 />} />

        <Route path="/stu/list" element={<List />} />
        <Route path="/stu/view/:stuNo" element={<View />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;