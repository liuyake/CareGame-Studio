import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import './ExportPage.css';
const options = [
    {
        id: 'h5',
        name: 'H5 互动服务包',
        desc: '生成可独立运行的 H5 互动服务包，支持扫码或链接直接体验，适配手机与平板。',
        icon: '📱',
        format: 'ZIP / H5',
        size: '约 8.5 MB',
        color: 'banner-1'
    },
    {
        id: 'community',
        name: '社区投放页',
        desc: '生成面向社区居民的投放落地页，可嵌入社区公众号、小程序或政务服务入口。',
        icon: '🏘',
        format: 'HTML / 链接',
        size: '约 2.1 MB',
        color: 'banner-2'
    },
    {
        id: 'school',
        name: '学校课程页',
        desc: '生成适配校园课程体系的课程页，含教学目标、关卡说明与课后作业模块。',
        icon: '🎓',
        format: 'HTML / 课件',
        size: '约 3.4 MB',
        color: 'banner-3'
    },
    {
        id: 'list',
        name: '服务清单',
        desc: '导出结构化服务清单，包含服务主题、对象、关卡、任务卡与适用场景说明。',
        icon: '📋',
        format: 'PDF / Excel',
        size: '约 0.8 MB',
        color: 'banner-4'
    },
    {
        id: 'report',
        name: '反馈报告',
        desc: '导出包含覆盖人数、完成率、风险提醒与用户反馈的运营反馈报告。',
        icon: '📊',
        format: 'PDF / Word',
        size: '约 1.5 MB',
        color: 'banner-5'
    }
];
function ExportPage() {
    const [selected, setSelected] = useState(['h5']);
    const [exporting, setExporting] = useState(false);
    const [done, setDone] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const toggle = (id) => {
        setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
        setDone(false);
    };
    const handleExport = () => {
        if (selected.length === 0)
            return;
        setShowModal(true);
    };
    const confirmExport = () => {
        setShowModal(false);
        setExporting(true);
        setDone(false);
        setTimeout(() => {
            setExporting(false);
            setDone(true);
        }, 2000);
    };
    return (_jsxs("div", { className: "page export-page", children: [_jsx("div", { className: "page-header", children: _jsxs("div", { className: "page-header-content", children: [_jsx("h1", { className: "page-title", children: "\u5BFC\u51FA\u53D1\u5E03" }), _jsx("p", { className: "page-subtitle", children: "\u4E00\u952E\u5BFC\u51FA H5 \u670D\u52A1\u5305\u3001\u793E\u533A\u6295\u653E\u9875\u3001\u5B66\u6821\u8BFE\u7A0B\u9875\u3001\u670D\u52A1\u6E05\u5355\u4E0E\u53CD\u9988\u62A5\u544A\uFF0C \u8BA9\u751F\u6210\u7684\u4E92\u52A8\u670D\u52A1\u5FEB\u901F\u89E6\u8FBE\u5404\u7C7B\u516C\u5171\u670D\u52A1\u573A\u666F\u3002" })] }) }), _jsxs("div", { className: "page-body", children: [_jsx("div", { className: "export-grid", children: options.map((opt) => {
                            const checked = selected.includes(opt.id);
                            return (_jsxs("div", { className: `export-card card ${checked ? 'checked' : ''}`, onClick: () => toggle(opt.id), children: [_jsx("div", { className: `export-banner ${opt.color}`, children: _jsx("span", { className: "export-icon", children: opt.icon }) }), _jsxs("div", { className: "export-body", children: [_jsxs("div", { className: "export-head", children: [_jsx("h3", { className: "export-name", children: opt.name }), _jsx("span", { className: `export-check ${checked ? 'on' : ''}`, children: checked ? '✓' : '' })] }), _jsx("p", { className: "export-desc", children: opt.desc }), _jsxs("div", { className: "export-meta", children: [_jsx("span", { className: "export-format", children: opt.format }), _jsx("span", { className: "export-size", children: opt.size })] })] })] }, opt.id));
                        }) }), _jsxs("div", { className: "export-action card", children: [_jsxs("div", { className: "export-action-info", children: [_jsxs("div", { className: "export-action-title", children: ["\u5DF2\u9009\u62E9 ", selected.length, " \u4E2A\u5BFC\u51FA\u9879"] }), _jsx("div", { className: "export-action-desc", children: selected.length > 0
                                            ? options
                                                .filter((o) => selected.includes(o.id))
                                                .map((o) => o.name)
                                                .join('、')
                                            : '请至少选择一个导出选项' })] }), _jsx("button", { className: "btn btn-primary export-btn", onClick: handleExport, disabled: selected.length === 0 || exporting, children: exporting ? '正在导出…' : done ? '✓ 已完成导出' : '开始导出发布' })] }), done && (_jsxs("div", { className: "export-result card", children: [_jsxs("div", { className: "export-result-head", children: [_jsx("span", { className: "export-result-icon", children: "\uD83D\uDCE6" }), _jsxs("div", { children: [_jsx("div", { className: "export-result-title", children: "\u5BFC\u51FA\u5B8C\u6210" }), _jsx("div", { className: "export-result-desc", children: "\u4EE5\u4E0B\u6587\u4EF6\u5DF2\u751F\u6210\uFF0C\u53EF\u4E0B\u8F7D\u6216\u76F4\u63A5\u53D1\u5E03\u5230\u5BF9\u5E94\u6E20\u9053\u3002" })] })] }), _jsx("div", { className: "export-result-list", children: selected.map((id) => {
                                    const opt = options.find((o) => o.id === id);
                                    return (_jsxs("div", { className: "result-item", children: [_jsx("span", { className: "result-icon", children: opt.icon }), _jsxs("div", { className: "result-info", children: [_jsx("div", { className: "result-name", children: opt.name }), _jsxs("div", { className: "result-format", children: [opt.format, " \u00B7 ", opt.size] })] }), _jsx("button", { className: "result-download", children: "\u4E0B\u8F7D" })] }, id));
                                }) })] }))] }), showModal && (_jsx("div", { className: "modal-overlay", onClick: () => setShowModal(false), children: _jsxs("div", { className: "modal-content", onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: "modal-header", children: [_jsx("h3", { children: "\u5BFC\u51FA\u670D\u52A1\u5305" }), _jsx("button", { className: "modal-close", onClick: () => setShowModal(false), children: "\u00D7" })] }), _jsxs("div", { className: "modal-body", children: [_jsx("div", { className: "export-preview-list", children: selected.map((id) => {
                                        const opt = options.find((o) => o.id === id);
                                        return (_jsxs("div", { className: "export-preview-item", children: [_jsx("span", { className: "export-preview-icon", children: opt.icon }), _jsxs("div", { className: "export-preview-info", children: [_jsx("strong", { children: opt.name }), _jsx("p", { children: opt.desc })] })] }, id));
                                    }) }), _jsx("div", { className: "export-note", children: _jsx("p", { children: "\u63D0\u793A\uFF1ADemo \u7248\u672C\u6682\u4E0D\u652F\u6301\u771F\u5B9E\u4E0B\u8F7D\uFF0C\u5B8C\u6574\u7248\u5C06\u652F\u6301\u4E00\u952E\u5BFC\u51FA\u4EE5\u4E0A\u683C\u5F0F\u5E76\u751F\u6210\u53EF\u90E8\u7F72\u6587\u4EF6\u3002" }) })] }), _jsxs("div", { className: "modal-footer", children: [_jsx("button", { className: "btn btn-outline", onClick: () => setShowModal(false), children: "\u53D6\u6D88" }), _jsx("button", { className: "btn btn-primary", onClick: confirmExport, children: "\u786E\u8BA4\u5BFC\u51FA" })] })] }) }))] }));
}
export default ExportPage;
