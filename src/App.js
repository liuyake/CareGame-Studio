import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Workbench from './pages/Workbench';
import Templates from './pages/Templates';
import Preview from './pages/Preview';
import Dashboard from './pages/Dashboard';
import ExportPage from './pages/ExportPage';
function App() {
    return (_jsx(Routes, { children: _jsxs(Route, { path: "/", element: _jsx(Layout, {}), children: [_jsx(Route, { index: true, element: _jsx(Home, {}) }), _jsx(Route, { path: "workbench", element: _jsx(Workbench, {}) }), _jsx(Route, { path: "templates", element: _jsx(Templates, {}) }), _jsx(Route, { path: "preview", element: _jsx(Preview, {}) }), _jsx(Route, { path: "dashboard", element: _jsx(Dashboard, {}) }), _jsx(Route, { path: "export", element: _jsx(ExportPage, {}) })] }) }));
}
export default App;
