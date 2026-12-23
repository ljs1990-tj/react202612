import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './Menu';
import App4 from './day2/App4';
import EmpList from './day2/EmpList';
import EmpView from './day2/EmpView';


function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/useEffect1" element={<App4 />} />
        <Route path="/emp/list" element={<EmpList />} />
        <Route path="/emp/view/:empNo" element={<EmpView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;