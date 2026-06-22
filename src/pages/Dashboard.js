import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import './Dashboard.css';
const kpis = [
    { label: '服务覆盖人数', value: '12,860', unit: '人', trend: '+18.5%', icon: '👥' },
    { label: '任务完成率', value: '86.4', unit: '%', trend: '+4.2%', icon: '✅' },
    { label: '平均体验时长', value: '23', unit: '分钟', trend: '+2.1%', icon: '⏱' },
    { label: '用户满意度', value: '4.7', unit: '/5', trend: '+0.3', icon: '⭐' }
];
const coverage = [
    { name: '儿童心理健康', value: 3260, percent: 82 },
    { name: '社区老人康复训练', value: 2840, percent: 71 },
    { name: '校园安全教育', value: 4120, percent: 92 },
    { name: '慢病随访宣教', value: 1580, percent: 63 },
    { name: '家庭教育支持', value: 720, percent: 48 },
    { name: '社区就业技能训练', value: 340, percent: 38 }
];
const risks = [
    { level: 'high', title: '慢病随访宣教完成率偏低', desc: '近 7 日完成率 63%，低于阈值 70%，建议优化任务难度', time: '2 小时前' },
    { level: 'mid', title: '家庭教育支持覆盖不足', desc: '当前覆盖 720 人，较上周下降 12%，建议加强推广', time: '5 小时前' },
    { level: 'low', title: '校园安全教育反馈良好', desc: '满意度 4.8/5，可作为优秀案例推广', time: '1 天前' }
];
const feedbacks = [
    { user: '李老师', role: '学校心理教师', content: '孩子们在游戏中很快理解了情绪概念，课堂参与度明显提升。', score: 5, time: '今天' },
    { user: '王阿姨', role: '社区居民', content: '康复训练很有趣，每天打卡已经坚持了两周，记忆力有改善。', score: 5, time: '昨天' },
    { user: '张医生', role: '社区全科医生', content: '慢病宣教内容专业，但部分题目对老人偏难，建议分级。', score: 4, time: '2 天前' },
    { user: '陈家长', role: '学生家长', content: '家庭教育支持的内容很实用，希望增加更多亲子互动场景。', score: 5, time: '3 天前' }
];
const trend = [42, 55, 48, 67, 72, 80, 86];
function Dashboard() {
    const maxTrend = Math.max(...trend);
    return (_jsxs("div", { className: "page dashboard-page", children: [_jsx("div", { className: "page-header", children: _jsxs("div", { className: "page-header-content", children: [_jsx("h1", { className: "page-title", children: "\u7BA1\u7406\u6570\u636E\u770B\u677F" }), _jsx("p", { className: "page-subtitle", children: "\u5B9E\u65F6\u638C\u63E1\u670D\u52A1\u8986\u76D6\u3001\u4EFB\u52A1\u5B8C\u6210\u3001\u98CE\u9669\u63D0\u9192\u4E0E\u7528\u6237\u53CD\u9988\uFF0C\u8BA9\u516C\u5171\u670D\u52A1\u8FD0\u8425\u6709\u636E\u53EF\u4F9D\u3002" })] }) }), _jsxs("div", { className: "page-body", children: [_jsx("div", { className: "kpi-grid", children: kpis.map((k) => (_jsxs("div", { className: "kpi-card card", children: [_jsx("div", { className: "kpi-icon", children: k.icon }), _jsxs("div", { className: "kpi-info", children: [_jsx("div", { className: "kpi-label", children: k.label }), _jsxs("div", { className: "kpi-value", children: [k.value, _jsx("span", { className: "kpi-unit", children: k.unit })] }), _jsxs("div", { className: "kpi-trend up", children: ["\u2191 ", k.trend] })] })] }, k.label))) }), _jsxs("div", { className: "dash-row", children: [_jsxs("div", { className: "dash-panel card", children: [_jsxs("div", { className: "dash-panel-head", children: [_jsx("h3", { className: "dash-panel-title", children: "\u8FD1 7 \u65E5\u4EFB\u52A1\u5B8C\u6210\u7387\u8D8B\u52BF" }), _jsx("span", { className: "dash-panel-tag", children: "\u5355\u4F4D %" })] }), _jsx("div", { className: "trend-chart", children: trend.map((v, i) => (_jsxs("div", { className: "trend-bar-wrap", children: [_jsx("div", { className: "trend-bar", style: { height: `${(v / maxTrend) * 100}%` }, children: _jsx("span", { className: "trend-value", children: v }) }), _jsxs("span", { className: "trend-day", children: ["D", i + 1] })] }, i))) })] }), _jsxs("div", { className: "dash-panel card", children: [_jsxs("div", { className: "dash-panel-head", children: [_jsx("h3", { className: "dash-panel-title", children: "\u5404\u670D\u52A1\u8986\u76D6\u4EBA\u6570" }), _jsx("span", { className: "dash-panel-tag", children: "\u5355\u4F4D \u4EBA" })] }), _jsx("div", { className: "coverage-list", children: coverage.map((c) => (_jsxs("div", { className: "coverage-item", children: [_jsxs("div", { className: "coverage-head", children: [_jsx("span", { className: "coverage-name", children: c.name }), _jsxs("span", { className: "coverage-value", children: [c.value, " \u4EBA"] })] }), _jsx("div", { className: "coverage-bar", children: _jsx("div", { className: "coverage-bar-inner", style: { width: `${c.percent}%` } }) })] }, c.name))) })] })] }), _jsxs("div", { className: "dash-row", children: [_jsxs("div", { className: "dash-panel card", children: [_jsxs("div", { className: "dash-panel-head", children: [_jsx("h3", { className: "dash-panel-title", children: "\u98CE\u9669\u63D0\u9192" }), _jsx("span", { className: "dash-panel-tag risk", children: "\u5B9E\u65F6" })] }), _jsx("div", { className: "risk-list", children: risks.map((r, i) => (_jsxs("div", { className: `risk-item ${r.level}`, children: [_jsx("div", { className: "risk-level-dot" }), _jsxs("div", { className: "risk-body", children: [_jsx("div", { className: "risk-title", children: r.title }), _jsx("div", { className: "risk-desc", children: r.desc }), _jsx("div", { className: "risk-time", children: r.time })] })] }, i))) })] }), _jsxs("div", { className: "dash-panel card", children: [_jsxs("div", { className: "dash-panel-head", children: [_jsx("h3", { className: "dash-panel-title", children: "\u7528\u6237\u53CD\u9988\u62A5\u544A" }), _jsx("span", { className: "dash-panel-tag", children: "\u6700\u65B0" })] }), _jsx("div", { className: "feedback-list", children: feedbacks.map((f, i) => (_jsxs("div", { className: "feedback-item", children: [_jsx("div", { className: "feedback-avatar", children: f.user.charAt(0) }), _jsxs("div", { className: "feedback-body", children: [_jsxs("div", { className: "feedback-head", children: [_jsx("span", { className: "feedback-user", children: f.user }), _jsx("span", { className: "feedback-role", children: f.role }), _jsx("span", { className: "feedback-score", children: '★'.repeat(f.score) })] }), _jsxs("div", { className: "feedback-content", children: ["\"", f.content, "\""] }), _jsx("div", { className: "feedback-time", children: f.time })] })] }, i))) })] })] })] })] }));
}
export default Dashboard;
