import { useState } from 'react'
import './ExportPage.css'

interface ExportOption {
  id: string
  name: string
  desc: string
  icon: string
  format: string
  size: string
  color: string
}

const options: ExportOption[] = [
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
]

function ExportPage() {
  const [selected, setSelected] = useState<string[]>(['h5'])
  const [exporting, setExporting] = useState(false)
  const [done, setDone] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
    setDone(false)
  }

  const handleExport = () => {
    if (selected.length === 0) return
    setShowModal(true)
  }

  const confirmExport = () => {
    setShowModal(false)
    setExporting(true)
    setDone(false)
    setTimeout(() => {
      setExporting(false)
      setDone(true)
    }, 2000)
  }

  return (
    <div className="page export-page">
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">导出发布</h1>
          <p className="page-subtitle">
            一键导出 H5 服务包、社区投放页、学校课程页、服务清单与反馈报告，
            让生成的互动服务快速触达各类公共服务场景。
          </p>
        </div>
      </div>

      <div className="page-body">
        <div className="export-grid">
          {options.map((opt) => {
            const checked = selected.includes(opt.id)
            return (
              <div
                className={`export-card card ${checked ? 'checked' : ''}`}
                key={opt.id}
                onClick={() => toggle(opt.id)}
              >
                <div className={`export-banner ${opt.color}`}>
                  <span className="export-icon">{opt.icon}</span>
                </div>
                <div className="export-body">
                  <div className="export-head">
                    <h3 className="export-name">{opt.name}</h3>
                    <span className={`export-check ${checked ? 'on' : ''}`}>
                      {checked ? '✓' : ''}
                    </span>
                  </div>
                  <p className="export-desc">{opt.desc}</p>
                  <div className="export-meta">
                    <span className="export-format">{opt.format}</span>
                    <span className="export-size">{opt.size}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* 导出操作区 */}
        <div className="export-action card">
          <div className="export-action-info">
            <div className="export-action-title">已选择 {selected.length} 个导出项</div>
            <div className="export-action-desc">
              {selected.length > 0
                ? options
                    .filter((o) => selected.includes(o.id))
                    .map((o) => o.name)
                    .join('、')
                : '请至少选择一个导出选项'}
            </div>
          </div>
          <button
            className="btn btn-primary export-btn"
            onClick={handleExport}
            disabled={selected.length === 0 || exporting}
          >
            {exporting ? '正在导出…' : done ? '✓ 已完成导出' : '开始导出发布'}
          </button>
        </div>

        {/* 导出结果 */}
        {done && (
          <div className="export-result card">
            <div className="export-result-head">
              <span className="export-result-icon">📦</span>
              <div>
                <div className="export-result-title">导出完成</div>
                <div className="export-result-desc">
                  以下文件已生成，可下载或直接发布到对应渠道。
                </div>
              </div>
            </div>
            <div className="export-result-list">
              {selected.map((id) => {
                const opt = options.find((o) => o.id === id)!
                return (
                  <div className="result-item" key={id}>
                    <span className="result-icon">{opt.icon}</span>
                    <div className="result-info">
                      <div className="result-name">{opt.name}</div>
                      <div className="result-format">{opt.format} · {opt.size}</div>
                    </div>
                    <button className="result-download">下载</button>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* 导出提示弹窗 */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>导出服务包</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="export-preview-list">
                {selected.map((id) => {
                  const opt = options.find((o) => o.id === id)!
                  return (
                    <div className="export-preview-item" key={id}>
                      <span className="export-preview-icon">{opt.icon}</span>
                      <div className="export-preview-info">
                        <strong>{opt.name}</strong>
                        <p>{opt.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="export-note">
                <p>提示：Demo 版本暂不支持真实下载，完整版将支持一键导出以上格式并生成可部署文件。</p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>
                取消
              </button>
              <button className="btn btn-primary" onClick={confirmExport}>
                确认导出
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExportPage
