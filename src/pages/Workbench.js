import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import './Workbench.css';
// 模板配置数据
const templateConfigs = {
    '儿童心理健康': {
        topic: '儿童心理健康：情绪识别与表达',
        target: '6-12 岁小学儿童',
        scene: '校园心理辅导课 / 课后延时服务',
        content: '帮助儿童识别基本情绪（开心、难过、生气、害怕），学会用语言和绘画表达感受，并在同伴冲突中合理表达情绪。',
        levels: [
            {
                id: 1,
                name: '第一关：认识情绪',
                desc: '学习识别基本情绪类型',
                tasks: [
                    { id: 't1', title: '情绪表情识别', type: '认知', status: 'done' },
                    { id: 't2', title: '情绪词汇学习', type: '卡片', status: 'done' },
                    { id: 't3', title: '情绪配对游戏', type: '游戏', status: 'doing' }
                ]
            },
            {
                id: 2,
                name: '第二关：呼吸放松',
                desc: '学习情绪调节的基础方法',
                tasks: [
                    { id: 't4', title: '深呼吸练习', type: '互动', status: 'todo' },
                    { id: 't5', title: '放松引导动画', type: '动画', status: 'todo' },
                    { id: 't6', title: '情绪温度计', type: '测验', status: 'todo' }
                ]
            },
            {
                id: 3,
                name: '第三关：积极思维',
                desc: '培养积极的思维模式',
                tasks: [
                    { id: 't7', title: '积极想法练习', type: '对话', status: 'todo' },
                    { id: 't8', title: '情景转换训练', type: '选择', status: 'todo' }
                ]
            },
            {
                id: 4,
                name: '第四关：社交练习',
                desc: '在社交场景中运用情绪技能',
                tasks: [
                    { id: 't9', title: '同伴对话模拟', type: '模拟', status: 'todo' },
                    { id: 't10', title: '冲突解决练习', type: '案例', status: 'todo' }
                ]
            },
            {
                id: 5,
                name: '第五关：求助训练',
                desc: '学会在需要时寻求帮助',
                tasks: [
                    { id: 't11', title: '求助场景识别', type: '认知', status: 'todo' },
                    { id: 't12', title: '求助方式练习', type: '互动', status: 'todo' }
                ]
            }
        ]
    },
    '社区老人康复训练': {
        topic: '社区老人康复训练：日常活动能力提升',
        target: '65 岁以上社区老人',
        scene: '社区日间照料中心 / 居家康复',
        content: '帮助老人进行认知训练、肢体协调练习、用药提醒，提升日常生活能力和生活质量。',
        levels: [
            {
                id: 1,
                name: '第一关：今日身体状态确认',
                desc: '了解今日身体状况',
                tasks: [
                    { id: 't1', title: '身体状态自评', type: '问卷', status: 'done' },
                    { id: 't2', title: '血压记录', type: '记录', status: 'done' },
                    { id: 't3', title: '用药确认', type: '打卡', status: 'doing' }
                ]
            },
            {
                id: 2,
                name: '第二关：关节热身',
                desc: '活动关节，准备训练',
                tasks: [
                    { id: 't4', title: '手指操练习', type: '视频', status: 'todo' },
                    { id: 't5', title: '颈部放松', type: '互动', status: 'todo' },
                    { id: 't6', title: '肩部活动', type: '动画', status: 'todo' }
                ]
            },
            {
                id: 3,
                name: '第三关：平衡练习',
                desc: '提升平衡能力',
                tasks: [
                    { id: 't7', title: '单脚站立练习', type: '训练', status: 'todo' },
                    { id: 't8', title: '平衡游戏', type: '游戏', status: 'todo' }
                ]
            },
            {
                id: 4,
                name: '第四关：步态训练',
                desc: '改善行走能力',
                tasks: [
                    { id: 't9', title: '步态指导', type: '视频', status: 'todo' },
                    { id: 't10', title: '行走练习', type: '训练', status: 'todo' }
                ]
            },
            {
                id: 5,
                name: '第五关：家属反馈',
                desc: '记录训练成果',
                tasks: [
                    { id: 't11', title: '训练总结', type: '报告', status: 'todo' },
                    { id: 't12', title: '家属反馈表', type: '问卷', status: 'todo' }
                ]
            }
        ]
    },
    '校园安全教育': {
        topic: '校园安全教育：防欺凌与自我保护',
        target: '中小学生（7-15 岁）',
        scene: '班会课 / 安全教育周 / 法治教育课',
        content: '帮助学生识别欺凌行为、学会防诈骗、掌握求助方法，建立安全意识和自我保护能力。',
        levels: [
            {
                id: 1,
                name: '第一关：识别欺凌',
                desc: '认识什么是欺凌行为',
                tasks: [
                    { id: 't1', title: '欺凌行为识别', type: '认知', status: 'done' },
                    { id: 't2', title: '欺凌类型学习', type: '卡片', status: 'done' },
                    { id: 't3', title: '案例分析', type: '案例', status: 'doing' }
                ]
            },
            {
                id: 2,
                name: '第二关：防诈骗演练',
                desc: '学习识别和应对诈骗',
                tasks: [
                    { id: 't4', title: '诈骗类型识别', type: '认知', status: 'todo' },
                    { id: 't5', title: '情景模拟演练', type: '模拟', status: 'todo' },
                    { id: 't6', title: '防诈骗测验', type: '测验', status: 'todo' }
                ]
            },
            {
                id: 3,
                name: '第三关：向老师求助',
                desc: '学会正确求助方式',
                tasks: [
                    { id: 't7', title: '求助时机判断', type: '选择', status: 'todo' },
                    { id: 't8', title: '求助对话练习', type: '对话', status: 'todo' }
                ]
            },
            {
                id: 4,
                name: '第四关：同伴支持',
                desc: '学会帮助他人',
                tasks: [
                    { id: 't9', title: '同伴支持方法', type: '认知', status: 'todo' },
                    { id: 't10', title: '支持场景练习', type: '互动', status: 'todo' }
                ]
            },
            {
                id: 5,
                name: '第五关：情景复盘',
                desc: '巩固学习成果',
                tasks: [
                    { id: 't11', title: '综合情景判断', type: '案例', status: 'todo' },
                    { id: 't12', title: '安全承诺书', type: '承诺', status: 'todo' }
                ]
            }
        ]
    },
    '慢病随访宣教': {
        topic: '慢病随访宣教：高血压自我管理',
        target: '高血压患者（40-75 岁）',
        scene: '门诊随访 / 社区健康服务',
        content: '帮助高血压患者了解疾病知识、掌握饮食运动原则、规律用药、学会自我监测。',
        levels: [
            {
                id: 1,
                name: '第一关：疾病认知',
                desc: '了解高血压基础知识',
                tasks: [
                    { id: 't1', title: '高血压知识学习', type: '认知', status: 'done' },
                    { id: 't2', title: '危险因素识别', type: '卡片', status: 'done' },
                    { id: 't3', title: '知识测验', type: '测验', status: 'doing' }
                ]
            },
            {
                id: 2,
                name: '第二关：饮食管理',
                desc: '学习健康饮食原则',
                tasks: [
                    { id: 't4', title: '低盐饮食指导', type: '视频', status: 'todo' },
                    { id: 't5', title: '饮食选择练习', type: '选择', status: 'todo' }
                ]
            },
            {
                id: 3,
                name: '第三关：运动指导',
                desc: '掌握适宜运动方法',
                tasks: [
                    { id: 't6', title: '运动类型选择', type: '认知', status: 'todo' },
                    { id: 't7', title: '运动强度指导', type: '互动', status: 'todo' }
                ]
            },
            {
                id: 4,
                name: '第四关：用药管理',
                desc: '规律用药与监测',
                tasks: [
                    { id: 't8', title: '用药知识学习', type: '认知', status: 'todo' },
                    { id: 't9', title: '血压监测打卡', type: '打卡', status: 'todo' }
                ]
            }
        ]
    },
    '家庭教育支持': {
        topic: '家庭教育支持：亲子沟通技巧',
        target: '中小学生家长',
        scene: '家长学校 / 社区家庭教育活动',
        content: '帮助家长掌握亲子沟通技巧、情绪陪伴方法、行为引导策略，提升家庭教育质量。',
        levels: [
            {
                id: 1,
                name: '第一关：沟通基础',
                desc: '学习有效沟通方法',
                tasks: [
                    { id: 't1', title: '沟通类型认知', type: '认知', status: 'done' },
                    { id: 't2', title: '倾听技巧学习', type: '视频', status: 'done' },
                    { id: 't3', title: '沟通自评', type: '问卷', status: 'doing' }
                ]
            },
            {
                id: 2,
                name: '第二关：情绪陪伴',
                desc: '学会陪伴孩子情绪',
                tasks: [
                    { id: 't4', title: '情绪识别练习', type: '互动', status: 'todo' },
                    { id: 't5', title: '共情对话模拟', type: '模拟', status: 'todo' }
                ]
            },
            {
                id: 3,
                name: '第三关：行为引导',
                desc: '掌握行为引导策略',
                tasks: [
                    { id: 't6', title: '正向引导方法', type: '认知', status: 'todo' },
                    { id: 't7', title: '情景练习', type: '案例', status: 'todo' }
                ]
            }
        ]
    },
    '社区就业技能训练': {
        topic: '社区就业技能训练：求职面试技巧',
        target: '社区待业居民',
        scene: '社区就业服务 / 公益培训',
        content: '帮助待业居民掌握求职技巧、面试沟通、职业素养，提升就业竞争力。',
        levels: [
            {
                id: 1,
                name: '第一关：求职准备',
                desc: '做好求职前的准备',
                tasks: [
                    { id: 't1', title: '简历制作指导', type: '认知', status: 'done' },
                    { id: 't2', title: '求职渠道了解', type: '卡片', status: 'done' },
                    { id: 't3', title: '自我介绍练习', type: '互动', status: 'doing' }
                ]
            },
            {
                id: 2,
                name: '第二关：面试技巧',
                desc: '掌握面试沟通方法',
                tasks: [
                    { id: 't4', title: '常见问题应答', type: '对话', status: 'todo' },
                    { id: 't5', title: '面试模拟演练', type: '模拟', status: 'todo' }
                ]
            },
            {
                id: 3,
                name: '第三关：职业素养',
                desc: '培养职场基本素养',
                tasks: [
                    { id: 't6', title: '职场礼仪学习', type: '视频', status: 'todo' },
                    { id: 't7', title: '团队协作认知', type: '认知', status: 'todo' }
                ]
            },
            {
                id: 4,
                name: '第四关：求职打卡',
                desc: '持续跟进求职进度',
                tasks: [
                    { id: 't8', title: '求职计划制定', type: '互动', status: 'todo' },
                    { id: 't9', title: '进度打卡记录', type: '打卡', status: 'todo' }
                ]
            }
        ]
    }
};
// 默认流程步骤
const defaultFlowSteps = [
    { name: '主题解析', desc: 'AI 解析服务主题与目标', done: false },
    { name: '对象画像', desc: '生成目标人群画像', done: false },
    { name: '关卡设计', desc: '自动拆解为多级关卡', done: false },
    { name: '任务生成', desc: '生成互动任务卡内容', done: false },
    { name: '风险校验', desc: '公共服务合规与风险检查', done: false },
    { name: '服务打包', desc: '生成可发布互动服务包', done: false }
];
// 进度条步骤
const progressSteps = [
    { name: '输入内容', key: 'input' },
    { name: '生成流程', key: 'generate' },
    { name: '预览体验', key: 'preview' },
    { name: '导出发布', key: 'export' }
];
function Workbench() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const templateParam = searchParams.get('template');
    const [topic, setTopic] = useState('');
    const [target, setTarget] = useState('');
    const [scene, setScene] = useState('');
    const [content, setContent] = useState('');
    const [levels, setLevels] = useState([]);
    const [flowSteps, setFlowSteps] = useState(defaultFlowSteps);
    const [generating, setGenerating] = useState(false);
    const [selectedLevel, setSelectedLevel] = useState(null);
    const [currentProgress, setCurrentProgress] = useState(0);
    const [showExportModal, setShowExportModal] = useState(false);
    const [reportFields, setReportFields] = useState([]);
    const [showReport, setShowReport] = useState(false);
    // 从 URL 参数读取模板并填充
    useEffect(() => {
        if (templateParam && templateConfigs[templateParam]) {
            const config = templateConfigs[templateParam];
            setTopic(config.topic);
            setTarget(config.target);
            setScene(config.scene);
            setContent(config.content);
            setCurrentProgress(1);
        }
    }, [templateParam]);
    // 选择模板时填充
    const handleTemplateChange = (templateName) => {
        if (templateName && templateConfigs[templateName]) {
            const config = templateConfigs[templateName];
            setTopic(config.topic);
            setTarget(config.target);
            setScene(config.scene);
            setContent(config.content);
            setCurrentProgress(1);
        }
    };
    // 生成互动服务包
    const handleGenerate = () => {
        if (!topic.trim()) {
            alert('请输入服务主题');
            return;
        }
        setGenerating(true);
        setCurrentProgress(1);
        setLevels([]);
        setSelectedLevel(null);
        setShowReport(false);
        setFlowSteps(defaultFlowSteps.map(s => ({ ...s, done: false })));
        // 模拟逐步生成流程
        let stepIndex = 0;
        const stepInterval = setInterval(() => {
            if (stepIndex < flowSteps.length) {
                setFlowSteps(prev => {
                    const newSteps = [...prev];
                    newSteps[stepIndex] = { ...newSteps[stepIndex], done: true };
                    return newSteps;
                });
                stepIndex++;
            }
        }, 150);
        // 1秒后完成生成
        setTimeout(() => {
            clearInterval(stepInterval);
            // 根据输入的主题匹配模板，或使用默认关卡
            let matchedTemplate = Object.keys(templateConfigs).find(key => topic.includes(key));
            let generatedLevels;
            if (matchedTemplate) {
                generatedLevels = templateConfigs[matchedTemplate].levels.map(l => ({
                    ...l,
                    tasks: l.tasks.map(t => ({ ...t, status: 'todo' }))
                }));
            }
            else {
                // 默认生成的关卡
                generatedLevels = [
                    {
                        id: 1,
                        name: '第一关：认知建立',
                        desc: '帮助对象理解核心概念与情境',
                        tasks: [
                            { id: 't1', title: '情境动画导入', type: '动画', status: 'todo' },
                            { id: 't2', title: '关键词认知卡片', type: '卡片', status: 'todo' },
                            { id: 't3', title: '认知小测验', type: '测验', status: 'todo' }
                        ]
                    },
                    {
                        id: 2,
                        name: '第二关：技能练习',
                        desc: '通过互动场景练习关键技能',
                        tasks: [
                            { id: 't4', title: '情景对话模拟', type: '对话', status: 'todo' },
                            { id: 't5', title: '选择决策练习', type: '选择', status: 'todo' },
                            { id: 't6', title: '拖拽配对任务', type: '拖拽', status: 'todo' }
                        ]
                    },
                    {
                        id: 3,
                        name: '第三关：应用迁移',
                        desc: '将所学迁移到真实生活场景',
                        tasks: [
                            { id: 't7', title: '真实案例挑战', type: '案例', status: 'todo' },
                            { id: 't8', title: '行为承诺卡', type: '承诺', status: 'todo' }
                        ]
                    }
                ];
            }
            setLevels(generatedLevels);
            setFlowSteps(prev => prev.map(s => ({ ...s, done: true })));
            // 生成报告字段
            setReportFields([
                { name: '服务主题', value: topic },
                { name: '目标人群', value: target || '未指定' },
                { name: '应用场景', value: scene || '未指定' },
                { name: '关卡数量', value: `${generatedLevels.length} 关` },
                { name: '任务总数', value: `${generatedLevels.reduce((sum, l) => sum + l.tasks.length, 0)} 个` },
                { name: '预计时长', value: `${generatedLevels.length * 8}-${generatedLevels.length * 12} 分钟` },
                { name: '生成时间', value: new Date().toLocaleString('zh-CN') }
            ]);
            setShowReport(true);
            setGenerating(false);
            setCurrentProgress(2);
        }, 1000);
    };
    // 点击关卡
    const handleLevelClick = (level) => {
        setSelectedLevel(level);
        setCurrentProgress(2);
    };
    // 跳转到预览页
    const handlePreview = () => {
        if (selectedLevel) {
            navigate(`/preview?level=${selectedLevel.id}&topic=${encodeURIComponent(topic)}`);
        }
        else {
            navigate('/preview');
        }
        setCurrentProgress(3);
    };
    // 导出
    const handleExport = () => {
        setShowExportModal(true);
        setCurrentProgress(4);
    };
    return (_jsxs("div", { className: "page workbench", children: [_jsx("div", { className: "progress-bar", children: progressSteps.map((step, idx) => (_jsxs("div", { className: `progress-step ${idx < currentProgress ? 'completed' : ''} ${idx === currentProgress ? 'active' : ''}`, children: [_jsx("div", { className: "progress-dot", children: idx < currentProgress ? '✓' : idx + 1 }), _jsx("div", { className: "progress-label", children: step.name }), idx < progressSteps.length - 1 && _jsx("div", { className: "progress-line" })] }, step.key))) }), _jsx("div", { className: "page-header", children: _jsxs("div", { className: "page-header-content", children: [_jsx("h1", { className: "page-title", children: "\u670D\u52A1\u751F\u6210\u5DE5\u4F5C\u53F0" }), _jsx("p", { className: "page-subtitle", children: "\u5DE6\u4FA7\u586B\u5199\u670D\u52A1\u4E3B\u9898\u3001\u5BF9\u8C61\u3001\u573A\u666F\u4E0E\u5185\u5BB9\uFF0C\u53F3\u4FA7\u5B9E\u65F6\u5C55\u793A\u751F\u6210\u6D41\u7A0B\u3001\u5173\u5361\u76EE\u5F55\u4E0E\u4EFB\u52A1\u5361\u5217\u8868\u3002" })] }) }), _jsxs("div", { className: "page-body workbench-body", children: [_jsx("aside", { className: "wb-input", children: _jsxs("div", { className: "wb-panel", children: [_jsxs("h2", { className: "wb-panel-title", children: [_jsx("span", { className: "wb-panel-icon", children: "\u270E" }), "\u670D\u52A1\u4FE1\u606F\u8F93\u5165"] }), _jsxs("div", { className: "wb-field", children: [_jsx("label", { children: "\u670D\u52A1\u4E3B\u9898" }), _jsx("input", { type: "text", value: topic, onChange: (e) => setTopic(e.target.value), placeholder: "\u4F8B\u5982\uFF1A\u513F\u7AE5\u5FC3\u7406\u5065\u5EB7\uFF1A\u60C5\u7EEA\u8BC6\u522B\u4E0E\u8868\u8FBE" })] }), _jsxs("div", { className: "wb-field", children: [_jsx("label", { children: "\u670D\u52A1\u5BF9\u8C61" }), _jsx("input", { type: "text", value: target, onChange: (e) => setTarget(e.target.value), placeholder: "\u4F8B\u5982\uFF1A6-12 \u5C81\u5C0F\u5B66\u513F\u7AE5" })] }), _jsxs("div", { className: "wb-field", children: [_jsx("label", { children: "\u5E94\u7528\u573A\u666F" }), _jsx("input", { type: "text", value: scene, onChange: (e) => setScene(e.target.value), placeholder: "\u4F8B\u5982\uFF1A\u6821\u56ED\u5FC3\u7406\u8F85\u5BFC\u8BFE" })] }), _jsxs("div", { className: "wb-field", children: [_jsx("label", { children: "\u670D\u52A1\u5185\u5BB9" }), _jsx("textarea", { value: content, onChange: (e) => setContent(e.target.value), rows: 5, placeholder: "\u63CF\u8FF0\u5E0C\u671B\u4F20\u9012\u7684\u77E5\u8BC6\u3001\u6280\u80FD\u6216\u884C\u4E3A\u76EE\u6807" })] }), _jsxs("div", { className: "wb-field", children: [_jsx("label", { children: "\u5FEB\u901F\u5957\u7528\u6A21\u677F" }), _jsxs("select", { value: templateParam || '', onChange: (e) => handleTemplateChange(e.target.value), children: [_jsx("option", { value: "", children: "\u9009\u62E9\u6A21\u677F\u2026" }), Object.keys(templateConfigs).map(name => (_jsx("option", { value: name, children: name }, name)))] })] }), _jsx("button", { className: `btn btn-primary wb-generate ${generating ? 'loading' : ''}`, onClick: handleGenerate, disabled: generating, children: generating ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "spinner" }), "\u751F\u6210\u4E2D\u2026"] })) : '生成互动服务包' })] }) }), _jsxs("section", { className: "wb-output", children: [_jsxs("div", { className: "wb-panel", children: [_jsxs("h2", { className: "wb-panel-title", children: [_jsx("span", { className: "wb-panel-icon", children: "\u2699" }), "\u751F\u6210\u6D41\u7A0B"] }), _jsx("div", { className: "wb-flow", children: flowSteps.map((step, idx) => (_jsxs("div", { className: `flow-step ${step.done ? 'done' : ''}`, children: [_jsx("div", { className: "flow-dot", children: step.done ? '✓' : idx + 1 }), _jsxs("div", { className: "flow-info", children: [_jsx("div", { className: "flow-name", children: step.name }), _jsx("div", { className: "flow-desc", children: step.desc })] })] }, step.name))) })] }), levels.length > 0 && (_jsxs("div", { className: "wb-panel", children: [_jsxs("h2", { className: "wb-panel-title", children: [_jsx("span", { className: "wb-panel-icon", children: "\u25A6" }), "\u5173\u5361\u76EE\u5F55\u4E0E\u4EFB\u52A1\u5361"] }), _jsx("div", { className: "wb-levels", children: levels.map((level) => (_jsxs("div", { className: `level-block ${selectedLevel?.id === level.id ? 'selected' : ''}`, onClick: () => handleLevelClick(level), children: [_jsxs("div", { className: "level-head", children: [_jsxs("span", { className: "level-badge", children: ["L", level.id] }), _jsxs("div", { children: [_jsx("div", { className: "level-name", children: level.name }), _jsx("div", { className: "level-desc", children: level.desc })] })] }), _jsx("div", { className: "task-list", children: level.tasks.map((task) => (_jsxs("div", { className: `task-card ${task.status}`, children: [_jsx("div", { className: "task-status", children: task.status === 'done' ? '✓' : task.status === 'doing' ? '◐' : '○' }), _jsxs("div", { className: "task-info", children: [_jsx("div", { className: "task-title", children: task.title }), _jsx("span", { className: "task-type", children: task.type })] })] }, task.id))) })] }, level.id))) })] })), showReport && reportFields.length > 0 && (_jsxs("div", { className: "wb-panel report-panel", children: [_jsxs("h2", { className: "wb-panel-title", children: [_jsx("span", { className: "wb-panel-icon", children: "\uD83D\uDCCB" }), "\u751F\u6210\u62A5\u544A"] }), _jsx("div", { className: "report-fields", children: reportFields.map((field, idx) => (_jsxs("div", { className: "report-field", children: [_jsx("span", { className: "report-label", children: field.name }), _jsx("span", { className: "report-value", children: field.value })] }, idx))) })] })), levels.length > 0 && (_jsxs("div", { className: "wb-actions", children: [_jsx("button", { className: "btn btn-outline", onClick: handlePreview, children: "\u9884\u89C8\u4F53\u9A8C" }), _jsx("button", { className: "btn btn-primary", onClick: handleExport, children: "\u5BFC\u51FA\u53D1\u5E03" })] }))] })] }), showExportModal && (_jsx("div", { className: "modal-overlay", onClick: () => setShowExportModal(false), children: _jsxs("div", { className: "modal-content", onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: "modal-header", children: [_jsx("h3", { children: "\u5BFC\u51FA\u670D\u52A1\u5305" }), _jsx("button", { className: "modal-close", onClick: () => setShowExportModal(false), children: "\u00D7" })] }), _jsxs("div", { className: "modal-body", children: [_jsxs("div", { className: "export-options", children: [_jsxs("div", { className: "export-option", children: [_jsx("span", { className: "export-icon", children: "\uD83D\uDCE6" }), _jsxs("div", { className: "export-info", children: [_jsx("strong", { children: "HTML \u670D\u52A1\u5305" }), _jsx("p", { children: "\u72EC\u7ACB\u8FD0\u884C\u7684\u4E92\u52A8\u670D\u52A1\u5305\uFF0C\u53EF\u79BB\u7EBF\u4F7F\u7528" })] })] }), _jsxs("div", { className: "export-option", children: [_jsx("span", { className: "export-icon", children: "\uD83C\uDFD8" }), _jsxs("div", { className: "export-info", children: [_jsx("strong", { children: "\u793E\u533A\u6295\u653E\u9875" }), _jsx("p", { children: "\u9002\u914D\u793E\u533A\u670D\u52A1\u5E73\u53F0\u7684\u6295\u653E\u9875\u9762" })] })] }), _jsxs("div", { className: "export-option", children: [_jsx("span", { className: "export-icon", children: "\uD83D\uDCDA" }), _jsxs("div", { className: "export-info", children: [_jsx("strong", { children: "\u8BFE\u7A0B\u9875" }), _jsx("p", { children: "\u9002\u7528\u4E8E\u5B66\u6821\u3001\u57F9\u8BAD\u673A\u6784\u7684\u8BFE\u7A0B\u9875\u9762" })] })] }), _jsxs("div", { className: "export-option", children: [_jsx("span", { className: "export-icon", children: "\uD83D\uDCF1" }), _jsxs("div", { className: "export-info", children: [_jsx("strong", { children: "\u5C0F\u7A0B\u5E8F\u7248\u672C" }), _jsx("p", { children: "\u9002\u914D\u5FAE\u4FE1\u5C0F\u7A0B\u5E8F\u7684\u4E92\u52A8\u670D\u52A1" })] })] })] }), _jsx("div", { className: "export-note", children: _jsx("p", { children: "\u63D0\u793A\uFF1ADemo \u7248\u672C\u6682\u4E0D\u652F\u6301\u771F\u5B9E\u4E0B\u8F7D\uFF0C\u5B8C\u6574\u7248\u5C06\u652F\u6301\u4E00\u952E\u5BFC\u51FA\u4EE5\u4E0A\u683C\u5F0F\u3002" }) })] }), _jsxs("div", { className: "modal-footer", children: [_jsx("button", { className: "btn btn-outline", onClick: () => setShowExportModal(false), children: "\u53D6\u6D88" }), _jsx("button", { className: "btn btn-primary", onClick: () => {
                                        alert('导出功能演示完成！完整版将支持真实下载。');
                                        setShowExportModal(false);
                                    }, children: "\u786E\u8BA4\u5BFC\u51FA" })] })] }) }))] }));
}
export default Workbench;
