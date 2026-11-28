import { NetworkCanvas } from './components/NetworkCanvas'
import { ScoreCompare } from './components/ScoreCompare'
import './App.css'

const pillars = [
  {
    title: '干净出口谱系',
    body: '节点来自低污染住宅与移动出口，减少机房指纹与批量污染痕迹。',
  },
  {
    title: '环境一致性',
    body: '时区、语言、TLS 与设备画像对齐，避免“分数看起来高、细节对不上”。',
  },
  {
    title: '持续净网',
    body: '实时剔除被标记出口，把环境监测维持在可信区间，而不是一次性冲分。',
  },
]

export default function App() {
  return (
    <div className="page">
      <header className="nav">
        <a className="nav__brand" href="#top" aria-label="LUCID 首页">
          <span className="nav__mark" aria-hidden="true" />
          LUCID
        </a>
        <nav className="nav__links" aria-label="主导航">
          <a href="#problem">痛点</a>
          <a href="#score">分数</a>
          <a href="#method">方法</a>
        </nav>
        <a className="nav__cta" href="#access">
          申请接入
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <NetworkCanvas />
          <div className="hero__veil" aria-hidden="true" />
          <div className="hero__content">
            <p className="hero__brand">LUCID</p>
            <h1 id="hero-title">纯净代理网络</h1>
            <p className="hero__lede">
              环境监测太低时，流量再便宜也站不住。LUCID 用干净出口把信任分拉回可用区间。
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#access">
                提升环境分
              </a>
              <a className="btn btn--ghost" href="#score">
                看分数对比
              </a>
            </div>
          </div>
          <div className="hero__meter" aria-hidden="true">
            <span>ENV</span>
            <strong>94</strong>
          </div>
        </section>

        <section className="section problem" id="problem">
          <div className="section__inner">
            <p className="eyebrow">问题</p>
            <h2>环境监测太低，链路先塌</h2>
            <p className="section__lede">
              脏出口、机房指纹、时区错位——任何一项都会把环境分打穿，后续策略全部失效。
            </p>
            <ul className="problem__list">
              <li>
                <strong>出口污染</strong>
                <span>共享 IP 被反复标记，分数长期趴在警戒线以下。</span>
              </li>
              <li>
                <strong>画像撕裂</strong>
                <span>浏览器说一套，网络特征另一套，检测模型直接降权。</span>
              </li>
              <li>
                <strong>无法复用</strong>
                <span>临时冲分不可持续，换号换端仍被同一脏谱系拖累。</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="section score" id="score">
          <div className="section__inner">
            <p className="eyebrow">对比</p>
            <h2>从警戒线拉回可信区间</h2>
            <p className="section__lede">
              同一业务路径下，切换 LUCID 纯净节点后，环境监测分数显著回升。
            </p>
            <ScoreCompare />
          </div>
        </section>

        <section className="section method" id="method">
          <div className="section__inner">
            <p className="eyebrow">方法</p>
            <h2>纯净，不是伪装一层皮</h2>
            <p className="section__lede">
              我们只做一件事：让出口环境本身可信，再把路由与画像锁在同一谱系里。
            </p>
            <div className="pillars">
              {pillars.map((item) => (
                <article key={item.title} className="pillar">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section access" id="access">
          <div className="section__inner access__panel">
            <p className="hero__brand access__brand">LUCID</p>
            <h2>接入纯净代理网络</h2>
            <p className="section__lede">
              先测环境分，再扩容节点。适合对信任分敏感、需要稳定出口的产品与增长团队。
            </p>
            <form
              className="access__form"
              onSubmit={(e) => {
                e.preventDefault()
                const form = e.currentTarget
                const data = new FormData(form)
                const email = String(data.get('email') || '').trim()
                if (!email) return
                form.reset()
                const note = form.querySelector('.access__thanks')
                if (note) note.textContent = '已记录，我们会联系你开通试用。'
              }}
            >
              <label className="sr-only" htmlFor="email">
                工作邮箱
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="工作邮箱"
                autoComplete="email"
              />
              <button className="btn btn--primary" type="submit">
                申请试用
              </button>
              <p className="access__thanks" aria-live="polite" />
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>LUCID</span>
        <span>纯净代理网络 · 环境监测可信</span>
      </footer>
    </div>
  )
}
