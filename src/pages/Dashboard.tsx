import './Dashboard.css'

const kpis = [
  { label: '服务覆盖人数', value: '12,860', unit: '人', trend: '+18.5%', icon: '👥' },
  { label: '任务完成率', value: '86.4', unit: '%', trend: '+4.2%', icon: '✅' },
  { label: '平均体验时长', value: '23', unit: '分钟', trend: '+2.1%', icon: '⏱' },
  { label: '用户满意度', value: '4.7', unit: '/5', trend: '+0.3', icon: '⭐' }
]

const coverage = [
  { name: '儿童心理健康', value: 3260, percent: 82 },
  { name: '社区老人康复训练', value: 2840, percent: 71 },
  { name: '校园安全教育', value: 4120, percent: 92 },
  { name: '慢病随访宣教', value: 1580, percent: 63 },
  { name: '家庭教育支持', value: 720, percent: 48 },
  { name: '社区就业技能训练', value: 340, percent: 38 }
]

const risks = [
  { level: 'high', title: '慢病随访宣教完成率偏低', desc: '近 7 日完成率 63%，低于阈值 70%，建议优化任务难度', time: '2 小时前' },
  { level: 'mid', title: '家庭教育支持覆盖不足', desc: '当前覆盖 720 人，较上周下降 12%，建议加强推广', time: '5 小时前' },
  { level: 'low', title: '校园安全教育反馈良好', desc: '满意度 4.8/5，可作为优秀案例推广', time: '1 天前' }
]

const feedbacks = [
  { user: '李老师', role: '学校心理教师', content: '孩子们在游戏中很快理解了情绪概念，课堂参与度明显提升。', score: 5, time: '今天' },
  { user: '王阿姨', role: '社区居民', content: '康复训练很有趣，每天打卡已经坚持了两周，记忆力有改善。', score: 5, time: '昨天' },
  { user: '张医生', role: '社区全科医生', content: '慢病宣教内容专业，但部分题目对老人偏难，建议分级。', score: 4, time: '2 天前' },
  { user: '陈家长', role: '学生家长', content: '家庭教育支持的内容很实用，希望增加更多亲子互动场景。', score: 5, time: '3 天前' }
]

const trend = [42, 55, 48, 67, 72, 80, 86]

function Dashboard() {
  const maxTrend = Math.max(...trend)

  return (
    <div className="page dashboard-page">
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">管理数据看板</h1>
          <p className="page-subtitle">
            实时掌握服务覆盖、任务完成、风险提醒与用户反馈，让公共服务运营有据可依。
          </p>
        </div>
      </div>

      <div className="page-body">
        {/* KPI 指标卡 */}
        <div className="kpi-grid">
          {kpis.map((k) => (
            <div className="kpi-card card" key={k.label}>
              <div className="kpi-icon">{k.icon}</div>
              <div className="kpi-info">
                <div className="kpi-label">{k.label}</div>
                <div className="kpi-value">
                  {k.value}
                  <span className="kpi-unit">{k.unit}</span>
                </div>
                <div className="kpi-trend up">↑ {k.trend}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="dash-row">
          {/* 覆盖趋势 */}
          <div className="dash-panel card">
            <div className="dash-panel-head">
              <h3 className="dash-panel-title">近 7 日任务完成率趋势</h3>
              <span className="dash-panel-tag">单位 %</span>
            </div>
            <div className="trend-chart">
              {trend.map((v, i) => (
                <div className="trend-bar-wrap" key={i}>
                  <div className="trend-bar" style={{ height: `${(v / maxTrend) * 100}%` }}>
                    <span className="trend-value">{v}</span>
                  </div>
                  <span className="trend-day">D{i + 1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 服务覆盖分布 */}
          <div className="dash-panel card">
            <div className="dash-panel-head">
              <h3 className="dash-panel-title">各服务覆盖人数</h3>
              <span className="dash-panel-tag">单位 人</span>
            </div>
            <div className="coverage-list">
              {coverage.map((c) => (
                <div className="coverage-item" key={c.name}>
                  <div className="coverage-head">
                    <span className="coverage-name">{c.name}</span>
                    <span className="coverage-value">{c.value} 人</span>
                  </div>
                  <div className="coverage-bar">
                    <div
                      className="coverage-bar-inner"
                      style={{ width: `${c.percent}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="dash-row">
          {/* 风险提醒 */}
          <div className="dash-panel card">
            <div className="dash-panel-head">
              <h3 className="dash-panel-title">风险提醒</h3>
              <span className="dash-panel-tag risk">实时</span>
            </div>
            <div className="risk-list">
              {risks.map((r, i) => (
                <div className={`risk-item ${r.level}`} key={i}>
                  <div className="risk-level-dot"></div>
                  <div className="risk-body">
                    <div className="risk-title">{r.title}</div>
                    <div className="risk-desc">{r.desc}</div>
                    <div className="risk-time">{r.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 反馈报告 */}
          <div className="dash-panel card">
            <div className="dash-panel-head">
              <h3 className="dash-panel-title">用户反馈报告</h3>
              <span className="dash-panel-tag">最新</span>
            </div>
            <div className="feedback-list">
              {feedbacks.map((f, i) => (
                <div className="feedback-item" key={i}>
                  <div className="feedback-avatar">{f.user.charAt(0)}</div>
                  <div className="feedback-body">
                    <div className="feedback-head">
                      <span className="feedback-user">{f.user}</span>
                      <span className="feedback-role">{f.role}</span>
                      <span className="feedback-score">{'★'.repeat(f.score)}</span>
                    </div>
                    <div className="feedback-content">"{f.content}"</div>
                    <div className="feedback-time">{f.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
