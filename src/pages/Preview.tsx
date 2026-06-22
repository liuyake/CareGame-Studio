import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import './Preview.css'

// 关卡对话内容配置
const levelDialogs: Record<string, Record<number, {
  title: string
  question: string
  options: { text: string; correct?: boolean }[]
  emoji?: string
  scene?: string
}>> = {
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
}

const roles = [
  { id: 'resident', name: '社区居民', icon: '🏘', desc: '体验社区康复与就业服务' },
  { id: 'student', name: '学生', icon: '🎓', desc: '体验校园心理与安全教育' },
  { id: 'patient', name: '患者', icon: '🏥', desc: '体验慢病随访宣教服务' }
]

const templateRoleMap: Record<string, string> = {
  '儿童心理健康': 'student',
  '社区老人康复训练': 'resident',
  '校园安全教育': 'student',
  '慢病随访宣教': 'patient',
  '家庭教育支持': 'resident',
  '社区就业技能训练': 'resident'
}

function Preview() {
  const [searchParams] = useSearchParams()
  const templateParam = searchParams.get('template')
  const levelParam = searchParams.get('level')
  
  const [role, setRole] = useState('student')
  const [stage, setStage] = useState(0)
  const [currentLevel, setCurrentLevel] = useState(1)
  const [showAnswer, setShowAnswer] = useState(false)

  const currentRole = roles.find((r) => r.id === role)!

  // 根据 URL 参数设置角色和关卡
  useEffect(() => {
    if (templateParam && templateRoleMap[templateParam]) {
      setRole(templateRoleMap[templateParam])
    }
    if (levelParam) {
      const levelNum = parseInt(levelParam)
      if (levelNum > 0) {
        setCurrentLevel(levelNum)
        setStage(1)
      }
    }
  }, [templateParam, levelParam])

  // 获取当前关卡对话内容
  const getLevelContent = () => {
    if (templateParam && levelDialogs[templateParam] && levelDialogs[templateParam][currentLevel]) {
      return levelDialogs[templateParam][currentLevel]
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
    }
  }

  const levelContent = getLevelContent()

  // 关卡列表
  const getLevelList = () => {
    if (templateParam && levelDialogs[templateParam]) {
      return Object.keys(levelDialogs[templateParam]).map((key) => ({
        id: parseInt(key),
        name: levelDialogs[templateParam][parseInt(key)].title.split(' · ')[0]
      }))
    }
    return [
      { id: 1, name: '第一关' },
      { id: 2, name: '第二关' },
      { id: 3, name: '第三关' }
    ]
  }

  const levelList = getLevelList()

  // 点击关卡
  const handleLevelClick = (levelId: number) => {
    setCurrentLevel(levelId)
    setStage(1)
    setShowAnswer(false)
  }

  // 选择答案
  const handleOptionClick = (correct?: boolean) => {
    setShowAnswer(true)
    if (correct) {
      // 正确答案的反馈
    }
  }

  // 下一个关卡
  const handleNextLevel = () => {
    if (currentLevel < levelList.length) {
      setCurrentLevel(currentLevel + 1)
      setShowAnswer(false)
    } else {
      setStage(3)
    }
  }

  return (
    <div className="page preview-page">
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">用户端体验预览</h1>
          <p className="page-subtitle">
            模拟居民、学生、患者三类用户在手机端体验互动服务的真实界面与流程。
            {templateParam && ` 当前模板：${templateParam}`}
          </p>
        </div>
      </div>

      <div className="page-body preview-body">
        {/* 角色切换 */}
        <div className="role-switcher">
          {roles.map((r) => (
            <button
              key={r.id}
              className={`role-chip ${role === r.id ? 'active' : ''}`}
              onClick={() => setRole(r.id)}
            >
              <span className="role-chip-icon">{r.icon}</span>
              <span className="role-chip-name">{r.name}</span>
            </button>
          ))}
        </div>

        {/* 关卡选择列表 */}
        <div className="level-selector">
          <div className="level-selector-title">选择关卡</div>
          <div className="level-selector-list">
            {levelList.map((l) => (
              <button
                key={l.id}
                className={`level-selector-item ${currentLevel === l.id ? 'active' : ''}`}
                onClick={() => handleLevelClick(l.id)}
              >
                {l.name}
              </button>
            ))}
          </div>
        </div>

        <div className="preview-stage">
          {/* 手机模拟框 */}
          <div className="phone-frame">
            <div className="phone-notch"></div>
            <div className="phone-screen">
              <div className="phone-statusbar">
                <span>9:41</span>
                <span className="phone-status-icons">●●● 5G ▮</span>
              </div>

              <div className="phone-appbar">
                <span className="app-back" onClick={() => setStage(0)}>‹</span>
                <span className="app-title">CareGame 互动服务</span>
                <span className="app-more">⋯</span>
              </div>

              <div className="phone-content">
                {/* 欢迎页 */}
                {stage === 0 && (
                  <div className="phone-view intro-view">
                    <div className="intro-emoji">{currentRole.icon}</div>
                    <h2 className="intro-title">欢迎你，{currentRole.name}！</h2>
                    <p className="intro-desc">{currentRole.desc}</p>
                    <div className="intro-card">
                      <div className="intro-card-row">
                        <span>服务主题</span>
                        <strong>{templateParam || '情绪识别与表达'}</strong>
                      </div>
                      <div className="intro-card-row">
                        <span>预计时长</span>
                        <strong>约 {levelList.length * 5} 分钟</strong>
                      </div>
                      <div className="intro-card-row">
                        <span>关卡数</span>
                        <strong>{levelList.length} 关</strong>
                      </div>
                    </div>
                    <button className="phone-btn" onClick={() => setStage(1)}>
                      开始体验
                    </button>
                  </div>
                )}

                {/* 关卡内容 */}
                {stage === 1 && (
                  <div className="phone-view level-view">
                    <div className="level-progress">
                      <div className="level-progress-bar" style={{ width: `${(currentLevel / levelList.length) * 100}%` }}></div>
                    </div>
                    <div className="level-tag">{levelContent.title}</div>
                    <h3 className="level-q">{levelContent.question}</h3>
                    {levelContent.emoji && <div className="level-face">{levelContent.emoji}</div>}
                    {levelContent.scene && (
                      <div className="level-scene">
                        <span className="scene-emoji">{levelContent.scene}</span>
                        <p>情景模拟</p>
                      </div>
                    )}
                    <div className="level-options">
                      {levelContent.options.map((opt, idx) => (
                        <button 
                          key={idx}
                          className={`level-opt ${showAnswer && opt.correct ? 'correct' : ''} ${showAnswer && !opt.correct ? 'wrong' : ''}`}
                          onClick={() => handleOptionClick(opt.correct)}
                          disabled={showAnswer}
                        >
                          {opt.text}
                          {showAnswer && opt.correct && ' ✓'}
                        </button>
                      ))}
                    </div>
                    {showAnswer && (
                      <div className="level-feedback">
                        {levelContent.options.find(o => o.correct) ? '回答正确！继续下一关吧。' : '继续尝试！'}
                      </div>
                    )}
                    <button className="phone-btn" onClick={handleNextLevel}>
                      {currentLevel < levelList.length ? '下一关' : '完成全部'}
                    </button>
                  </div>
                )}

                {/* 完成页 */}
                {stage === 3 && (
                  <div className="phone-view done-view">
                    <div className="done-medal">🏆</div>
                    <h2 className="done-title">恭喜完成全部关卡！</h2>
                    <p className="done-desc">你已经掌握了{templateParam || '情绪识别与表达'}的核心技能</p>
                    <div className="done-stats">
                      <div className="done-stat">
                        <div className="done-stat-num">{levelList.length}</div>
                        <div className="done-stat-label">通关数</div>
                      </div>
                      <div className="done-stat">
                        <div className="done-stat-num">90</div>
                        <div className="done-stat-label">得分</div>
                      </div>
                      <div className="done-stat">
                        <div className="done-stat-num">⭐⭐⭐</div>
                        <div className="done-stat-label">评价</div>
                      </div>
                    </div>
                    <div className="done-feedback">
                      <strong>服务反馈</strong>
                      <p>你觉得这次体验对你有帮助吗？</p>
                      <div className="feedback-stars">★★★★★</div>
                    </div>
                    <button className="phone-btn" onClick={() => {
                      setStage(0)
                      setCurrentLevel(1)
                      setShowAnswer(false)
                    }}>
                      再次体验
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 流程导航 */}
          <div className="stage-nav">
            <div className="stage-nav-title">体验流程</div>
            <div className="stage-list">
              <button
                className={`stage-item ${stage === 0 ? 'active' : ''} ${stage > 0 ? 'passed' : ''}`}
                onClick={() => setStage(0)}
              >
                <span className="stage-dot">{stage > 0 ? '✓' : 1}</span>
                <span className="stage-name">欢迎页</span>
              </button>
              {levelList.map((l, idx) => (
                <button
                  key={l.id}
                  className={`stage-item ${currentLevel === l.id && stage === 1 ? 'active' : ''} ${currentLevel > l.id || stage === 3 ? 'passed' : ''}`}
                  onClick={() => handleLevelClick(l.id)}
                >
                  <span className="stage-dot">{(currentLevel > l.id || stage === 3) ? '✓' : idx + 2}</span>
                  <span className="stage-name">{l.name}</span>
                </button>
              ))}
              <button
                className={`stage-item ${stage === 3 ? 'active' : ''}`}
                onClick={() => setStage(3)}
              >
                <span className="stage-dot">{stage === 3 ? '🏆' : levelList.length + 2}</span>
                <span className="stage-name">完成页</span>
              </button>
            </div>
            <div className="stage-tip">
              提示：点击左侧关卡列表或上方流程节点切换体验阶段。
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Preview