import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import './Layout.css';
const navItems = [
    { path: '/', label: '首页' },
    { path: '/workbench', label: '服务生成工作台' },
    { path: '/templates', label: '模板市场' },
    { path: '/preview', label: '体验预览' },
    { path: '/dashboard', label: '数据看板' },
    { path: '/export', label: '导出发布' }
];
function Layout() {
    const [open, setOpen] = useState(false);
    return (_jsxs("div", { className: "app", children: [_jsxs("nav", { className: "nav", children: [_jsxs(Link, { to: "/", className: "nav-logo", onClick: () => setOpen(false), children: [_jsx("span", { className: "logo-icon", children: _jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "white", strokeWidth: "2.5", children: [_jsx("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }), _jsx("path", { d: "M2 17l10 5 10-5" }), _jsx("path", { d: "M2 12l10 5 10-5" })] }) }), _jsx("span", { className: "logo-text", children: "CareGame Studio" })] }), _jsxs("button", { className: `nav-toggle ${open ? 'open' : ''}`, onClick: () => setOpen(!open), "aria-label": "\u83DC\u5355", children: [_jsx("span", {}), _jsx("span", {}), _jsx("span", {})] }), _jsx("ul", { className: `nav-menu ${open ? 'open' : ''}`, children: navItems.map((item) => (_jsx("li", { children: _jsx(NavLink, { to: item.path, end: item.path === '/', className: ({ isActive }) => (isActive ? 'active' : ''), onClick: () => setOpen(false), children: item.label }) }, item.path))) })] }), _jsx("main", { className: "main", children: _jsx(Outlet, {}) }), _jsxs("footer", { className: "footer", children: [_jsx("div", { className: "footer-brand", children: "CareGame Studio" }), _jsx("div", { children: "\u516C\u5171\u670D\u52A1\u4E92\u52A8\u5185\u5BB9\u751F\u6210\u5E73\u53F0 \u00B7 \u8BA9\u6BCF\u4E00\u4EFD\u5173\u6000\u90FD\u53EF\u88AB\u4F53\u9A8C" }), _jsx("div", { className: "footer-competition", children: "TRAE AI \u521B\u9020\u529B\u5927\u8D5B \u00B7 \u793E\u4F1A\u670D\u52A1\u8D5B\u9053" })] })] }));
}
export default Layout;
