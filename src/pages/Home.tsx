import { Link } from 'react-router-dom'
import './Home.css'

const users = [
  {
    title: '学校',
    desc: '心理健康、安全教育、家庭教育等内容快速转化为可练习的互动课程',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    )
  },
  {
    title: '社区',
    desc: '老人康复训练、就业技能、慢病随访等公共服务以游戏化方式触达居民',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
        <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
      </svg>
    )
  },
  {
    title: '医院',
    desc: '慢病管理、患者宣教、康复指导形成可追踪的互动服务包',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2v20M2 12h20" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    )
  },
  {
    title: '公益组织',
    desc: '家庭教育支持、志愿者培训等公益内容低成本生成、可量化评估',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    )
  }
]

const values = [
  { icon: '🎯', title: '精准触达', desc: '面向不同人群生成适配的互动内容' },
  { icon: '⚡', title: '一键生成', desc: '三步完成从主题到服务包的产出' },
  { icon: '📊', title: '可评估', desc: '任务完成率与反馈数据全程可视' },
  { icon: '🌐', title: '多端投放', desc: 'H5、社区页、学校课程页一键发布' }
]

const templates = [
  { name: '儿童心理健康', color: 'banner-1' },
  { name: '社区老人康复训练', color: 'banner-2' },
  { name: '校园安全教育', color: 'banner-3' },
  { name: '慢病随访宣教', color: 'banner-4' },
  { name: '家庭教育支持', color: 'banner-5' },
  { name: '社区就业技能训练', color: 'banner-6' }
]

function Home() {
  return (
    <div className="home">
      {/* Hero 区 */}
      <section className="hero">
        <div className="hero-glow-2"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot"></span>
            AI 驱动 · 公共服务数字化 · 互动体验生成
          </div>
          <h1 className="hero-title">
            CareGame Studio
            <br />
            <span className="gradient-text">公共服务互动内容生成平台</span>
          </h1>
          <p className="hero-slogan">
            把<span className="highlight">公共服务知识</span>一键生成
            <span className="highlight">互动体验</span>
          </p>
          <div className="hero-actions">
            <Link to="/workbench" className="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              进入工作台
            </Link>
            <Link to="/templates" className="btn btn-ghost">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
              </svg>
              查看服务模板
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-num">4+</div>
              <div className="stat-label">服务场景</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">6+</div>
              <div className="stat-label">典型模板</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">3步</div>
              <div className="stat-label">生成流程</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">100%</div>
              <div className="stat-label">可评估</div>
            </div>
          </div>
        </div>
      </section>

      {/* 目标用户区 */}
      <section className="section users-section">
        <div className="section-header">
          <span className="section-tag">TARGET USERS</span>
          <h2 className="section-title">为四类公共服务机构而生</h2>
          <p className="section-desc">
            面向学校、社区、医院和公益组织，将专业知识转化为可体验的互动服务，
            让每一类机构都能低成本完成服务数字化升级。
          </p>
        </div>
        <div className="users-grid">
          {users.map((u) => (
            <div className="user-card card" key={u.title}>
              <div className="user-icon">{u.icon}</div>
              <h3 className="user-title">{u.title}</h3>
              <p className="user-desc">{u.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 价值介绍区 */}
      <section className="section value-section">
        <div className="value-content">
          <span className="section-tag" style={{ background: 'rgba(77,208,225,0.15)', color: 'var(--accent)' }}>
            CORE VALUE
          </span>
          <h2 className="value-title">
            让每一份<span className="gradient-text">公共服务</span>
            <br />
            都能被<span className="gradient-text">体验、练习、评估</span>
          </h2>
          <div className="value-pillars">
            {values.map((v) => (
              <div className="pillar" key={v.title}>
                <div className="pillar-icon">{v.icon}</div>
                <div className="pillar-title">{v.title}</div>
                <div className="pillar-desc">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 模板入口区 */}
      <section className="section templates-section">
        <div className="section-header">
          <span className="section-tag">TEMPLATES</span>
          <h2 className="section-title">六大典型服务模板</h2>
          <p className="section-desc">
            覆盖心理健康、康复训练、安全教育、慢病随访、家庭教育与就业技能，
            一键套用即可开始生成专属互动服务。
          </p>
        </div>
        <div className="templates-grid">
          {templates.map((t) => (
            <Link to="/templates" className="template-card card" key={t.name}>
              <div className={`template-banner ${t.color}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <div className="template-body">
                <span className="template-category">服务模板</span>
                <h3 className="template-title">{t.name}</h3>
                <p className="template-desc">点击进入模板市场查看详情并一键套用生成。</p>
                <span className="template-link">查看模板 →</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="templates-cta">
          <Link to="/templates" className="btn btn-primary">
            进入模板市场
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
