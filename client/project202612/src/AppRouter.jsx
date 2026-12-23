import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './Menu';
import App4 from './day2/App4';


function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/useEffect1" element={<App4 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;