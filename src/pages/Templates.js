import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Templates.css';
const templates = [
    {
        id: 't1',
        name: '儿童心理健康',
        category: '学校 · 心理',
        desc: '围绕情绪识别、压力调节、同伴关系，帮助儿童在游戏中建立心理健康认知。',
        features: ['情绪卡片', '情景对话', '认知测验', '行为承诺'],
        scenes: '校园心理课 / 课后延时',
        levels: 3,
        duration: '20-30 分钟',
        banner: 'banner-1',
        icon: '🧠'
    },
    {
        id: 't2',
        name: '社区老人康复训练',
        category: '社区 · 康复',
        desc: '结合记忆训练、肢体协调与用药提醒，为社区老人提供游戏化康复练习。',
        features: ['记忆配对', '手指操', '用药打卡', '家属反馈'],
        scenes: '社区日间照料 / 居家',
        levels: 4,
        duration: '15-25 分钟',
        banner: 'banner-2',
        icon: '🌿'
    },
    {
        id: 't3',
        name: '校园安全教育',
        category: '学校 · 安全',
        desc: '覆盖防溺水、防欺凌、交通安全、应急避险等主题的安全行为练习。',
        features: ['情境判断', '应急演练', '安全口诀', '风险排查'],
        scenes: '班会课 / 安全教育周',
        levels: 3,
        duration: '25-35 分钟',
        banner: 'banner-3',
        icon: '🛡'
    },
    {
        id: 't4',
        name: '慢病随访宣教',
        category: '医院 · 慢病',
        desc: '面向高血压、糖尿病等慢病患者，生成饮食、运动、用药与监测的互动宣教。',
        features: ['饮食选择', '指标解读', '用药提醒', '随访问卷'],
        scenes: '门诊随访 / 社区随访',
        levels: 4,
        duration: '20-30 分钟',
        banner: 'banner-4',
        icon: '❤'
    },
    {
        id: 't5',
        name: '家庭教育支持',
        category: '公益 · 家庭',
        desc: '为家长提供亲子沟通、情绪陪伴、行为引导等家庭教育互动内容。',
        features: ['亲子对话', '情景模拟', '沟通练习', '家庭作业'],
        scenes: '家长学校 / 社区活动',
        levels: 3,
        duration: '20-30 分钟',
        banner: 'banner-5',
        icon: '👨‍👩‍👧'
    },
    {
        id: 't6',
        name: '社区就业技能训练',
        category: '社区 · 就业',
        desc: '面向待业居民，提供面试沟通、职业素养、安全规范等就业技能互动训练。',
        features: ['面试模拟', '职业素养', '安全规范', '求职打卡'],
        scenes: '社区就业服务 / 公益培训',
        levels: 4,
        duration: '30-40 分钟',
        banner: 'banner-6',
        icon: '💼'
    }
];
const categories = ['全部', '学校', '社区', '医院', '公益'];
function Templates() {
    const [active, setActive] = useState('全部');
    const filtered = active === '全部'
        ? templates
        : templates.filter((t) => t.category.includes(active));
    return (_jsxs("div", { className: "page templates-page", children: [_jsx("div", { className: "page-header", children: _jsxs("div", { className: "page-header-content", children: [_jsx("h1", { className: "page-title", children: "\u6A21\u677F\u5E02\u573A" }), _jsx("p", { className: "page-subtitle", children: "\u516D\u5927\u5178\u578B\u516C\u5171\u670D\u52A1\u6A21\u677F\uFF0C\u8986\u76D6\u5FC3\u7406\u5065\u5EB7\u3001\u5EB7\u590D\u8BAD\u7EC3\u3001\u5B89\u5168\u6559\u80B2\u3001\u6162\u75C5\u968F\u8BBF\u3001 \u5BB6\u5EAD\u6559\u80B2\u4E0E\u5C31\u4E1A\u6280\u80FD\uFF0C\u4E00\u952E\u5957\u7528\u5373\u53EF\u5F00\u59CB\u751F\u6210\u3002" })] }) }), _jsxs("div", { className: "page-body", children: [_jsx("div", { className: "tpl-filters", children: categories.map((c) => (_jsx("button", { className: `tpl-filter ${active === c ? 'active' : ''}`, onClick: () => setActive(c), children: c }, c))) }), _jsx("div", { className: "tpl-grid", children: filtered.map((t) => (_jsxs("div", { className: "tpl-card card", children: [_jsxs("div", { className: `tpl-banner ${t.banner}`, children: [_jsx("span", { className: "tpl-icon", children: t.icon }), _jsx("span", { className: "tpl-category", children: t.category })] }), _jsxs("div", { className: "tpl-body", children: [_jsx("h3", { className: "tpl-name", children: t.name }), _jsx("p", { className: "tpl-desc", children: t.desc }), _jsx("div", { className: "tpl-features", children: t.features.map((f) => (_jsx("span", { className: "tpl-feature", children: f }, f))) }), _jsxs("div", { className: "tpl-meta", children: [_jsxs("div", { className: "tpl-meta-item", children: [_jsx("span", { className: "meta-label", children: "\u5173\u5361" }), _jsxs("span", { className: "meta-value", children: [t.levels, " \u5173"] })] }), _jsxs("div", { className: "tpl-meta-item", children: [_jsx("span", { className: "meta-label", children: "\u65F6\u957F" }), _jsx("span", { className: "meta-value", children: t.duration })] })] }), _jsxs("div", { className: "tpl-scene", children: ["\u9002\u7528\u573A\u666F\uFF1A", t.scenes] }), _jsxs("div", { className: "tpl-actions", children: [_jsx(Link, { to: `/workbench?template=${encodeURIComponent(t.name)}`, className: "btn btn-primary tpl-btn", children: "\u5957\u7528\u751F\u6210" }), _jsx(Link, { to: `/preview?template=${encodeURIComponent(t.name)}`, className: "btn btn-outline tpl-btn", children: "\u4F53\u9A8C\u9884\u89C8" })] })] })] }, t.id))) })] })] }));
}
export default Templates;
