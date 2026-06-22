import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import './Preview.css';
// 关卡对话内容配置
const levelDialogs = {
    '儿童心理健康': {
        1: {
            title: '第一关 · 认识情绪',
            question: '下面这张脸最可能是什么情绪？',
            emoji: '😊',
            options: [
                { text: '开心', correct: true },
                { text: '难过' },
                { text: '生气' },
                { text: '害怕' }
            ]
        },
        2: {
            title: '第二关 · 呼吸放松',
            question: '当你感到紧张时，哪种方法可以帮助你放松？',
            emoji: '🌬',
            options: [
                { text: '大声喊叫' },
                { text: '深呼吸', correct: true },
                { text: '憋气' },
                { text: '快速跑动' }
            ]
        },
        3: {
            title: '第三关 · 积极思维',
            question: '遇到困难时，哪种想法更积极？',
            options: [
                { text: '我肯定做不到' },
                { text: '我可以试试看', correct: true },
                { text: '太难了，放弃吧' },
                { text: '别人会笑话我' }
            ]
        },
        4: {
            title: '第四关 · 社交练习',
            question: '同伴抢了你的玩具，你会怎么做？',
            scene: '🧒🧸🧒',
            options: [
                { text: '大声哭闹' },
                { text: '打回去' },
                { text: '说出感受并商量', correct: true },
                { text: '默默离开' }
            ]
        },
        5: {
            title: '第五关 · 求助训练',
            question: '当你遇到无法解决的问题时，应该怎么做？',
            options: [
                { text: '自己一直想办法' },
                { text: '向老师或家长求助', correct: true },
                { text: '假装没发生' },
                { text: '生气发脾气' }
            ]
        }
    },
    '社区老人康复训练': {
        1: {
            title: '第一关 · 身体状态确认',
            question: '今天您的身体感觉如何？',
            options: [
                { text: '很好，精力充沛' },
                { text: '一般，有些疲惫' },
                { text: '不太好，有不适感' },
                { text: '需要记录详细情况', correct: true }
            ]
        },
        2: {
            title: '第二关 · 关节热身',
            question: '请跟随视频做手指操练习',
            emoji: '🖐',
            options: [
                { text: '开始练习', correct: true },
                { text: '稍后再做' },
                { text: '已经完成' },
                { text: '需要帮助' }
            ]
        },
        3: {
            title: '第三关 · 平衡练习',
            question: '单脚站立练习，保持10秒',
            emoji: '🧘',
            options: [
                { text: '开始练习', correct: true },
                { text: '需要扶着椅子' },
                { text: '已经完成' },
                { text: '休息一下' }
            ]
        },
        4: {
            title: '第四关 · 步态训练',
            question: '请按照指导进行行走练习',
            options: [
                { text: '开始行走练习', correct: true },
                { text: '需要协助' },
                { text: '已经完成' },
                { text: '今天不练习' }
            ]
        },
        5: {
            title: '第五关 · 家属反馈',
            question: '请家属填写今日训练反馈',
            options: [
                { text: '填写反馈表', correct: true },
                { text: '稍后填写' },
                { text: '无需填写' },
                { text: '已填写完成' }
            ]
        }
    },
    '校园安全教育': {
        1: {
            title: '第一关 · 识别欺凌',
            question: '以下哪种行为属于欺凌？',
            options: [
                { text: '朋友之间的玩笑' },
                { text: '故意多次嘲笑某人', correct: true },
                { text: '正常的游戏互动' },
                { text: '偶尔的争执' }
            ]
        },
        2: {
            title: '第二关 · 防诈骗演练',
            question: '陌生人打电话说你是中奖了，需要提供银行卡信息，你应该？',
            options: [
                { text: '提供信息领奖' },
                { text: '挂断电话，告诉家长', correct: true },
                { text: '先问问详细信息' },
                { text: '转发给朋友' }
            ]
        },
        3: {
            title: '第三关 · 向老师求助',
            question: '遇到危险情况时，最正确的做法是？',
            options: [
                { text: '自己想办法解决' },
                { text: '立即告诉老师或家长', correct: true },
                { text: '等事情过去再说' },
                { text: '告诉同学' }
            ]
        },
        4: {
            title: '第四关 · 同伴支持',
            question: '看到同学被欺负，你应该怎么做？',
            options: [
                { text: '假装没看见' },
                { text: '一起去欺负他' },
                { text: '安慰他并告诉老师', correct: true },
                { text: '嘲笑他' }
            ]
        },
        5: {
            title: '第五关 · 情景复盘',
            question: '今天学到的安全知识，你打算如何应用？',
            options: [
                { text: '记住并告诉家人', correct: true },
                { text: '忘记算了' },
                { text: '只在学校用' },
                { text: '不需要应用' }
            ]
        }
    }
};
const roles = [
    { id: 'resident', name: '社区居民', icon: '🏘', desc: '体验社区康复与就业服务' },
    { id: 'student', name: '学生', icon: '🎓', desc: '体验校园心理与安全教育' },
    { id: 'patient', name: '患者', icon: '🏥', desc: '体验慢病随访宣教服务' }
];
const templateRoleMap = {
    '儿童心理健康': 'student',
    '社区老人康复训练': 'resident',
    '校园安全教育': 'student',
    '慢病随访宣教': 'patient',
    '家庭教育支持': 'resident',
    '社区就业技能训练': 'resident'
};
function Preview() {
    const [searchParams] = useSearchParams();
    const templateParam = searchParams.get('template');
    const levelParam = searchParams.get('level');
    const [role, setRole] = useState('student');
    const [stage, setStage] = useState(0);
    const [currentLevel, setCurrentLevel] = useState(1);
    const [showAnswer, setShowAnswer] = useState(false);
    const currentRole = roles.find((r) => r.id === role);
    // 根据 URL 参数设置角色和关卡
    useEffect(() => {
        if (templateParam && templateRoleMap[templateParam]) {
            setRole(templateRoleMap[templateParam]);
        }
        if (levelParam) {
            const levelNum = parseInt(levelParam);
            if (levelNum > 0) {
                setCurrentLevel(levelNum);
                setStage(1);
            }
        }
    }, [templateParam, levelParam]);
    // 获取当前关卡对话内容
    const getLevelContent = () => {
        if (templateParam && levelDialogs[templateParam] && levelDialogs[templateParam][currentLevel]) {
            return levelDialogs[templateParam][currentLevel];
        }
        // 默认内容
        return {
            title: `第${currentLevel}关`,
            question: '这是一个互动问题',
            options: [
                { text: '选项 A' },
                { text: '选项 B', correct: true },
                { text: '选项 C' },
                { text: '选项 D' }
            ]
        };
    };
    const levelContent = getLevelContent();
    // 关卡列表
    const getLevelList = () => {
        if (templateParam && levelDialogs[templateParam]) {
            return Object.keys(levelDialogs[templateParam]).map((key) => ({
                id: parseInt(key),
                name: levelDialogs[templateParam][parseInt(key)].title.split(' · ')[0]
            }));
        }
        return [
            { id: 1, name: '第一关' },
            { id: 2, name: '第二关' },
            { id: 3, name: '第三关' }
        ];
    };
    const levelList = getLevelList();
    // 点击关卡
    const handleLevelClick = (levelId) => {
        setCurrentLevel(levelId);
        setStage(1);
        setShowAnswer(false);
    };
    // 选择答案
    const handleOptionClick = (correct) => {
        setShowAnswer(true);
        if (correct) {
            // 正确答案的反馈
        }
    };
    // 下一个关卡
    const handleNextLevel = () => {
        if (currentLevel < levelList.length) {
            setCurrentLevel(currentLevel + 1);
            setShowAnswer(false);
        }
        else {
            setStage(3);
        }
    };
    return (_jsxs("div", { className: "page preview-page", children: [_jsx("div", { className: "page-header", children: _jsxs("div", { className: "page-header-content", children: [_jsx("h1", { className: "page-title", children: "\u7528\u6237\u7AEF\u4F53\u9A8C\u9884\u89C8" }), _jsxs("p", { className: "page-subtitle", children: ["\u6A21\u62DF\u5C45\u6C11\u3001\u5B66\u751F\u3001\u60A3\u8005\u4E09\u7C7B\u7528\u6237\u5728\u624B\u673A\u7AEF\u4F53\u9A8C\u4E92\u52A8\u670D\u52A1\u7684\u771F\u5B9E\u754C\u9762\u4E0E\u6D41\u7A0B\u3002", templateParam && ` 当前模板：${templateParam}`] })] }) }), _jsxs("div", { className: "page-body preview-body", children: [_jsx("div", { className: "role-switcher", children: roles.map((r) => (_jsxs("button", { className: `role-chip ${role === r.id ? 'active' : ''}`, onClick: () => setRole(r.id), children: [_jsx("span", { className: "role-chip-icon", children: r.icon }), _jsx("span", { className: "role-chip-name", children: r.name })] }, r.id))) }), _jsxs("div", { className: "level-selector", children: [_jsx("div", { className: "level-selector-title", children: "\u9009\u62E9\u5173\u5361" }), _jsx("div", { className: "level-selector-list", children: levelList.map((l) => (_jsx("button", { className: `level-selector-item ${currentLevel === l.id ? 'active' : ''}`, onClick: () => handleLevelClick(l.id), children: l.name }, l.id))) })] }), _jsxs("div", { className: "preview-stage", children: [_jsxs("div", { className: "phone-frame", children: [_jsx("div", { className: "phone-notch" }), _jsxs("div", { className: "phone-screen", children: [_jsxs("div", { className: "phone-statusbar", children: [_jsx("span", { children: "9:41" }), _jsx("span", { className: "phone-status-icons", children: "\u25CF\u25CF\u25CF 5G \u25AE" })] }), _jsxs("div", { className: "phone-appbar", children: [_jsx("span", { className: "app-back", onClick: () => setStage(0), children: "\u2039" }), _jsx("span", { className: "app-title", children: "CareGame \u4E92\u52A8\u670D\u52A1" }), _jsx("span", { className: "app-more", children: "\u22EF" })] }), _jsxs("div", { className: "phone-content", children: [stage === 0 && (_jsxs("div", { className: "phone-view intro-view", children: [_jsx("div", { className: "intro-emoji", children: currentRole.icon }), _jsxs("h2", { className: "intro-title", children: ["\u6B22\u8FCE\u4F60\uFF0C", currentRole.name, "\uFF01"] }), _jsx("p", { className: "intro-desc", children: currentRole.desc }), _jsxs("div", { className: "intro-card", children: [_jsxs("div", { className: "intro-card-row", children: [_jsx("span", { children: "\u670D\u52A1\u4E3B\u9898" }), _jsx("strong", { children: templateParam || '情绪识别与表达' })] }), _jsxs("div", { className: "intro-card-row", children: [_jsx("span", { children: "\u9884\u8BA1\u65F6\u957F" }), _jsxs("strong", { children: ["\u7EA6 ", levelList.length * 5, " \u5206\u949F"] })] }), _jsxs("div", { className: "intro-card-row", children: [_jsx("span", { children: "\u5173\u5361\u6570" }), _jsxs("strong", { children: [levelList.length, " \u5173"] })] })] }), _jsx("button", { className: "phone-btn", onClick: () => setStage(1), children: "\u5F00\u59CB\u4F53\u9A8C" })] })), stage === 1 && (_jsxs("div", { className: "phone-view level-view", children: [_jsx("div", { className: "level-progress", children: _jsx("div", { className: "level-progress-bar", style: { width: `${(currentLevel / levelList.length) * 100}%` } }) }), _jsx("div", { className: "level-tag", children: levelContent.title }), _jsx("h3", { className: "level-q", children: levelContent.question }), levelContent.emoji && _jsx("div", { className: "level-face", children: levelContent.emoji }), levelContent.scene && (_jsxs("div", { className: "level-scene", children: [_jsx("span", { className: "scene-emoji", children: levelContent.scene }), _jsx("p", { children: "\u60C5\u666F\u6A21\u62DF" })] })), _jsx("div", { className: "level-options", children: levelContent.options.map((opt, idx) => (_jsxs("button", { className: `level-opt ${showAnswer && opt.correct ? 'correct' : ''} ${showAnswer && !opt.correct ? 'wrong' : ''}`, onClick: () => handleOptionClick(opt.correct), disabled: showAnswer, children: [opt.text, showAnswer && opt.correct && ' ✓'] }, idx))) }), showAnswer && (_jsx("div", { className: "level-feedback", children: levelContent.options.find(o => o.correct) ? '回答正确！继续下一关吧。' : '继续尝试！' })), _jsx("button", { className: "phone-btn", onClick: handleNextLevel, children: currentLevel < levelList.length ? '下一关' : '完成全部' })] })), stage === 3 && (_jsxs("div", { className: "phone-view done-view", children: [_jsx("div", { className: "done-medal", children: "\uD83C\uDFC6" }), _jsx("h2", { className: "done-title", children: "\u606D\u559C\u5B8C\u6210\u5168\u90E8\u5173\u5361\uFF01" }), _jsxs("p", { className: "done-desc", children: ["\u4F60\u5DF2\u7ECF\u638C\u63E1\u4E86", templateParam || '情绪识别与表达', "\u7684\u6838\u5FC3\u6280\u80FD"] }), _jsxs("div", { className: "done-stats", children: [_jsxs("div", { className: "done-stat", children: [_jsx("div", { className: "done-stat-num", children: levelList.length }), _jsx("div", { className: "done-stat-label", children: "\u901A\u5173\u6570" })] }), _jsxs("div", { className: "done-stat", children: [_jsx("div", { className: "done-stat-num", children: "90" }), _jsx("div", { className: "done-stat-label", children: "\u5F97\u5206" })] }), _jsxs("div", { className: "done-stat", children: [_jsx("div", { className: "done-stat-num", children: "\u2B50\u2B50\u2B50" }), _jsx("div", { className: "done-stat-label", children: "\u8BC4\u4EF7" })] })] }), _jsxs("div", { className: "done-feedback", children: [_jsx("strong", { children: "\u670D\u52A1\u53CD\u9988" }), _jsx("p", { children: "\u4F60\u89C9\u5F97\u8FD9\u6B21\u4F53\u9A8C\u5BF9\u4F60\u6709\u5E2E\u52A9\u5417\uFF1F" }), _jsx("div", { className: "feedback-stars", children: "\u2605\u2605\u2605\u2605\u2605" })] }), _jsx("button", { className: "phone-btn", onClick: () => {
                                                                    setStage(0);
                                                                    setCurrentLevel(1);
                                                                    setShowAnswer(false);
                                                                }, children: "\u518D\u6B21\u4F53\u9A8C" })] }))] })] })] }), _jsxs("div", { className: "stage-nav", children: [_jsx("div", { className: "stage-nav-title", children: "\u4F53\u9A8C\u6D41\u7A0B" }), _jsxs("div", { className: "stage-list", children: [_jsxs("button", { className: `stage-item ${stage === 0 ? 'active' : ''} ${stage > 0 ? 'passed' : ''}`, onClick: () => setStage(0), children: [_jsx("span", { className: "stage-dot", children: stage > 0 ? '✓' : 1 }), _jsx("span", { className: "stage-name", children: "\u6B22\u8FCE\u9875" })] }), levelList.map((l, idx) => (_jsxs("button", { className: `stage-item ${currentLevel === l.id && stage === 1 ? 'active' : ''} ${currentLevel > l.id || stage === 3 ? 'passed' : ''}`, onClick: () => handleLevelClick(l.id), children: [_jsx("span", { className: "stage-dot", children: (currentLevel > l.id || stage === 3) ? '✓' : idx + 2 }), _jsx("span", { className: "stage-name", children: l.name })] }, l.id))), _jsxs("button", { className: `stage-item ${stage === 3 ? 'active' : ''}`, onClick: () => setStage(3), children: [_jsx("span", { className: "stage-dot", children: stage === 3 ? '🏆' : levelList.length + 2 }), _jsx("span", { className: "stage-name", children: "\u5B8C\u6210\u9875" })] })] }), _jsx("div", { className: "stage-tip", children: "\u63D0\u793A\uFF1A\u70B9\u51FB\u5DE6\u4FA7\u5173\u5361\u5217\u8868\u6216\u4E0A\u65B9\u6D41\u7A0B\u8282\u70B9\u5207\u6362\u4F53\u9A8C\u9636\u6BB5\u3002" })] })] })] })] }));
}
export default Preview;
