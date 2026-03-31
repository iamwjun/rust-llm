import './App.css'
import { useEffect, useState } from 'react'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }
  const documents = [
    '[2026-3-19] 海外业务营销...',
    '[2026-3-19] 海外业务营销...',
    '[2026-3-19] 海外业务营销...',
    'LTC流程中数据-测试用 - 副...',
    '[2026-3-19] 海外业务营销...',
    '[2026-3-19] 海外业务营销...',
    '[2026-3-19] 海外业务营销...',
    '[2026-3-19] 海外业务营销...',
    '组织部门表.xlsx',
    '组织部门表.xlsx',
    '人员年度KPI.xlsx',
    '人员年度KPI.xlsx',
  ]

  const configs = [
    { title: 'Excel+Power BI双版本', time: '23 小时前' },
    { title: '2026-03-25 10:12::28', time: '1 天前' },
    { title: '关于JDL沟通总结', time: '1 天前' },
    { title: '2026-03-19 17:33:32', time: '' },
  ]

  return (
    <div className="app-container">
      {/* 顶部导航 */}
      <div className="app-header">
        <div className="app-header-content">
          <button>
            <svg className="svg-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span>知识库</span>
          <button onClick={toggleTheme} className="theme-toggle" title={`切换到${theme === 'light' ? '深色' : '浅色'}模式`}>
            {theme === 'light' ? (
              <svg className="svg-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg className="svg-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* 主布局 */}
      <div className="app-main">
        {/* 左侧：来源 */}
        <div className="left-panel">
          <div className="panel-header">
            <h2>来源</h2>
            <button>
              <svg className="svg-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          <div className="section-label">来源</div>

          <button className="add-button">
            <span>+</span>
            <span>添加来源</span>
          </button>

          <div className="document-list">
            {documents.map((doc, index) => (
              <div key={index} className="document-item">
                <svg className="document-icon" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                </svg>
                <span>{doc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 中间：对话 */}
        <div className="center-panel">
          <div className="center-header">
            <h2>对话</h2>
          </div>

          <div className="center-content">
            <div className="content-inner">
              <div className="user-message">
                怎样管理潜客户关系
              </div>

              <div className="error-box">
                <div className="error-content">
                  <div className="error-text">
                    怎样管理潜客户关系怎样管理潜客户关系怎样管理潜客户关系怎样管理潜客户关系怎样管理潜客户关系怎样管理潜客户关系怎样管理潜客户关系
                  </div>
                  <div className="user-message">
                    如何分析销售数据
                  </div>
                  <div className="error-text error-bg">
                    怎样管理潜客户关系怎样管理潜客户关系怎样管理潜客户关系怎样管理潜客户关系怎样管理潜客户关系怎样管理潜客户关系怎样管理潜客户关系
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 底部输入框 */}
          <div className="center-footer">
            <div className="input-wrapper">
              <input
                type="text"
                placeholder="开始输入..."
              />
              <button className="send-button">
                <svg className="svg-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* 右侧：Studio */}
        <div className="right-panel">
          <div className="panel-header">
            <h2>Studio</h2>
            <button>
              <svg className="svg-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          <div className="config-icon-wrapper">
            <div className="config-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="config-label">Studio</div>
          </div>

          <div className="config-list">
            {configs.map((config, index) => (
              <div key={index} className="config-item">
                <div className="config-item-content">
                  <div className="config-item-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="config-item-text">
                    <div className="config-item-title">{config.title}</div>
                    {config.time && <div className="config-item-time">{config.time}</div>}
                  </div>
                  <button className="config-item-menu">
                    <svg className="svg-icon-sm" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
