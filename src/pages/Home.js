import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import './Home.css';
const users = [
    {
        title: '学校',
        desc: '心理健康、安全教育、家庭教育等内容快速转化为可练习的互动课程',
        icon: (_jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", children: [_jsx("path", { d: "M22 10v6M2 10l10-5 10 5-10 5z" }), _jsx("path", { d: "M6 12v5c3 3 9 3 12 0v-5" })] }))
    },
    {
        title: '社区',
        desc: '老人康复训练、就业技能、慢病随访等公共服务以游戏化方式触达居民',
        icon: (_jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", children: [_jsx("path", { d: "M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" }), _jsx("path", { d: "M9 9v.01M9 12v.01M9 15v.01M9 18v.01" })] }))
    },
    {
        title: '医院',
        desc: '慢病管理、患者宣教、康复指导形成可追踪的互动服务包',
        icon: (_jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", children: [_jsx("path", { d: "M12 2v20M2 12h20" }), _jsx("circle", { cx: "12", cy: "12", r: "10" })] }))
    },
    {
        title: '公益组织',
        desc: '家庭教育支持、志愿者培训等公益内容低成本生成、可量化评估',
        icon: (_jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", children: _jsx("path", { d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" }) }))
    }
];
const values = [
    { icon: '🎯', title: '精准触达', desc: '面向不同人群生成适配的互动内容' },
    { icon: '⚡', title: '一键生成', desc: '三步完成从主题到服务包的产出' },
    { icon: '📊', title: '可评估', desc: '任务完成率与反馈数据全程可视' },
    { icon: '🌐', title: '多端投放', desc: 'H5、社区页、学校课程页一键发布' }
];
const templates = [
    { name: '儿童心理健康', color: 'banner-1' },
    { name: '社区老人康复训练', color: 'banner-2' },
    { name: '校园安全教育', color: 'banner-3' },
    { name: '慢病随访宣教', color: 'banner-4' },
    { name: '家庭教育支持', color: 'banner-5' },
    { name: '社区就业技能训练', color: 'banner-6' }
];
function Home() {
    return (_jsxs("div", { className: "home", children: [_jsxs("section", { className: "hero", children: [_jsx("div", { className: "hero-glow-2" }), _jsxs("div", { className: "hero-content", children: [_jsxs("div", { className: "hero-badge", children: [_jsx("span", { className: "dot" }), "AI \u9A71\u52A8 \u00B7 \u516C\u5171\u670D\u52A1\u6570\u5B57\u5316 \u00B7 \u4E92\u52A8\u4F53\u9A8C\u751F\u6210"] }), _jsxs("h1", { className: "hero-title", children: ["CareGame Studio", _jsx("br", {}), _jsx("span", { className: "gradient-text", children: "\u516C\u5171\u670D\u52A1\u4E92\u52A8\u5185\u5BB9\u751F\u6210\u5E73\u53F0" })] }), _jsxs("p", { className: "hero-slogan", children: ["\u628A", _jsx("span", { className: "highlight", children: "\u516C\u5171\u670D\u52A1\u77E5\u8BC6" }), "\u4E00\u952E\u751F\u6210", _jsx("span", { className: "highlight", children: "\u4E92\u52A8\u4F53\u9A8C" })] }), _jsxs("div", { className: "hero-actions", children: [_jsxs(Link, { to: "/workbench", className: "btn btn-primary", children: [_jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", children: _jsx("polygon", { points: "5 3 19 12 5 21 5 3" }) }), "\u8FDB\u5165\u5DE5\u4F5C\u53F0"] }), _jsxs(Link, { to: "/templates", className: "btn btn-ghost", children: [_jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [_jsx("rect", { x: "3", y: "3", width: "7", height: "7" }), _jsx("rect", { x: "14", y: "3", width: "7", height: "7" }), _jsx("rect", { x: "3", y: "14", width: "7", height: "7" }), _jsx("rect", { x: "14", y: "14", width: "7", height: "7" })] }), "\u67E5\u770B\u670D\u52A1\u6A21\u677F"] })] }), _jsxs("div", { className: "hero-stats", children: [_jsxs("div", { className: "stat-item", children: [_jsx("div", { className: "stat-num", children: "4+" }), _jsx("div", { className: "stat-label", children: "\u670D\u52A1\u573A\u666F" })] }), _jsxs("div", { className: "stat-item", children: [_jsx("div", { className: "stat-num", children: "6+" }), _jsx("div", { className: "stat-label", children: "\u5178\u578B\u6A21\u677F" })] }), _jsxs("div", { className: "stat-item", children: [_jsx("div", { className: "stat-num", children: "3\u6B65" }), _jsx("div", { className: "stat-label", children: "\u751F\u6210\u6D41\u7A0B" })] }), _jsxs("div", { className: "stat-item", children: [_jsx("div", { className: "stat-num", children: "100%" }), _jsx("div", { className: "stat-label", children: "\u53EF\u8BC4\u4F30" })] })] })] })] }), _jsxs("section", { className: "section users-section", children: [_jsxs("div", { className: "section-header", children: [_jsx("span", { className: "section-tag", children: "TARGET USERS" }), _jsx("h2", { className: "section-title", children: "\u4E3A\u56DB\u7C7B\u516C\u5171\u670D\u52A1\u673A\u6784\u800C\u751F" }), _jsx("p", { className: "section-desc", children: "\u9762\u5411\u5B66\u6821\u3001\u793E\u533A\u3001\u533B\u9662\u548C\u516C\u76CA\u7EC4\u7EC7\uFF0C\u5C06\u4E13\u4E1A\u77E5\u8BC6\u8F6C\u5316\u4E3A\u53EF\u4F53\u9A8C\u7684\u4E92\u52A8\u670D\u52A1\uFF0C \u8BA9\u6BCF\u4E00\u7C7B\u673A\u6784\u90FD\u80FD\u4F4E\u6210\u672C\u5B8C\u6210\u670D\u52A1\u6570\u5B57\u5316\u5347\u7EA7\u3002" })] }), _jsx("div", { className: "users-grid", children: users.map((u) => (_jsxs("div", { className: "user-card card", children: [_jsx("div", { className: "user-icon", children: u.icon }), _jsx("h3", { className: "user-title", children: u.title }), _jsx("p", { className: "user-desc", children: u.desc })] }, u.title))) })] }), _jsx("section", { className: "section value-section", children: _jsxs("div", { className: "value-content", children: [_jsx("span", { className: "section-tag", style: { background: 'rgba(77,208,225,0.15)', color: 'var(--accent)' }, children: "CORE VALUE" }), _jsxs("h2", { className: "value-title", children: ["\u8BA9\u6BCF\u4E00\u4EFD", _jsx("span", { className: "gradient-text", children: "\u516C\u5171\u670D\u52A1" }), _jsx("br", {}), "\u90FD\u80FD\u88AB", _jsx("span", { className: "gradient-text", children: "\u4F53\u9A8C\u3001\u7EC3\u4E60\u3001\u8BC4\u4F30" })] }), _jsx("div", { className: "value-pillars", children: values.map((v) => (_jsxs("div", { className: "pillar", children: [_jsx("div", { className: "pillar-icon", children: v.icon }), _jsx("div", { className: "pillar-title", children: v.title }), _jsx("div", { className: "pillar-desc", children: v.desc })] }, v.title))) })] }) }), _jsxs("section", { className: "section templates-section", children: [_jsxs("div", { className: "section-header", children: [_jsx("span", { className: "section-tag", children: "TEMPLATES" }), _jsx("h2", { className: "section-title", children: "\u516D\u5927\u5178\u578B\u670D\u52A1\u6A21\u677F" }), _jsx("p", { className: "section-desc", children: "\u8986\u76D6\u5FC3\u7406\u5065\u5EB7\u3001\u5EB7\u590D\u8BAD\u7EC3\u3001\u5B89\u5168\u6559\u80B2\u3001\u6162\u75C5\u968F\u8BBF\u3001\u5BB6\u5EAD\u6559\u80B2\u4E0E\u5C31\u4E1A\u6280\u80FD\uFF0C \u4E00\u952E\u5957\u7528\u5373\u53EF\u5F00\u59CB\u751F\u6210\u4E13\u5C5E\u4E92\u52A8\u670D\u52A1\u3002" })] }), _jsx("div", { className: "templates-grid", children: templates.map((t) => (_jsxs(Link, { to: "/templates", className: "template-card card", children: [_jsx("div", { className: `template-banner ${t.color}`, children: _jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [_jsx("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }), _jsx("path", { d: "M2 17l10 5 10-5" }), _jsx("path", { d: "M2 12l10 5 10-5" })] }) }), _jsxs("div", { className: "template-body", children: [_jsx("span", { className: "template-category", children: "\u670D\u52A1\u6A21\u677F" }), _jsx("h3", { className: "template-title", children: t.name }), _jsx("p", { className: "template-desc", children: "\u70B9\u51FB\u8FDB\u5165\u6A21\u677F\u5E02\u573A\u67E5\u770B\u8BE6\u60C5\u5E76\u4E00\u952E\u5957\u7528\u751F\u6210\u3002" }), _jsx("span", { className: "template-link", children: "\u67E5\u770B\u6A21\u677F \u2192" })] })] }, t.name))) }), _jsx("div", { className: "templates-cta", children: _jsx(Link, { to: "/templates", className: "btn btn-primary", children: "\u8FDB\u5165\u6A21\u677F\u5E02\u573A" }) })] })] }));
}
export default Home;
