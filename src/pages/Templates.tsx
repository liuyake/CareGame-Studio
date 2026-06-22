import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Templates.css'

interface Template {
  id: string
  name: string
  category: string
  desc: string
  features: string[]
  scenes: string
  levels: number
  duration: string
  banner: string
  icon: string
}

const templates: Template[] = [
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
]

const categories = ['全部', '学校', '社区', '医院', '公益']

function Templates() {
  const [active, setActive] = useState('全部')

  const filtered =
    active === '全部'
      ? templates
      : templates.filter((t) => t.category.includes(active))

  return (
    <div className="page templates-page">
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">模板市场</h1>
          <p className="page-subtitle">
            六大典型公共服务模板，覆盖心理健康、康复训练、安全教育、慢病随访、
            家庭教育与就业技能，一键套用即可开始生成。
          </p>
        </div>
      </div>

      <div className="page-body">
        <div className="tpl-filters">
          {categories.map((c) => (
            <button
              key={c}
              className={`tpl-filter ${active === c ? 'active' : ''}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="tpl-grid">
          {filtered.map((t) => (
            <div className="tpl-card card" key={t.id}>
              <div className={`tpl-banner ${t.banner}`}>
                <span className="tpl-icon">{t.icon}</span>
                <span className="tpl-category">{t.category}</span>
              </div>
              <div className="tpl-body">
                <h3 className="tpl-name">{t.name}</h3>
                <p className="tpl-desc">{t.desc}</p>
                <div className="tpl-features">
                  {t.features.map((f) => (
                    <span className="tpl-feature" key={f}>{f}</span>
                  ))}
                </div>
                <div className="tpl-meta">
                  <div className="tpl-meta-item">
                    <span className="meta-label">关卡</span>
                    <span className="meta-value">{t.levels} 关</span>
                  </div>
                  <div className="tpl-meta-item">
                    <span className="meta-label">时长</span>
                    <span className="meta-value">{t.duration}</span>
                  </div>
                </div>
                <div className="tpl-scene">适用场景：{t.scenes}</div>
                <div className="tpl-actions">
                  <Link to={`/workbench?template=${encodeURIComponent(t.name)}`} className="btn btn-primary tpl-btn">套用生成</Link>
                  <Link to={`/preview?template=${encodeURIComponent(t.name)}`} className="btn btn-outline tpl-btn">体验预览</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Templates
