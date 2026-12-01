import { NetworkCanvas } from './components/NetworkCanvas'
import { ScoreCompare } from './components/ScoreCompare'
import './App.css'

const pillars = [
  {
    title: '专属干净出口',
    body: '独立线路与受管节点，降低共享拥塞与抖动，让访问路径更可预期。',
  },
  {
    title: '链路健康可见',
    body: '延迟、丢包与可用性实时可观测，异常节点自动摘除，不必盲猜。',
  },
  {
    title: '持续净网运维',
    body: '按区域与容量弹性调度，把网络健康分维持在稳定区间，而不是临时补丁。',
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
          <a href="#score">健康分</a>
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
              链路健康分太低时，业务再贵也跑不快。LUCID 用干净出口把延迟与稳定性拉回可用区间。
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#access">
                提升健康分
              </a>
              <a className="btn btn--ghost" href="#score">
                看分数对比
              </a>
            </div>
          </div>
          <div className="hero__meter" aria-hidden="true">
            <span>HEALTH</span>
            <strong>94</strong>
          </div>
        </section>

        <section className="section problem" id="problem">
          <div className="section__inner">
            <p className="eyebrow">问题</p>
            <h2>网络健康太低，体验先塌</h2>
            <p className="section__lede">
              拥塞出口、跨区绕路、节点抖动——任何一项都会把健康分打穿，请求排队、超时接踵而来。
            </p>
            <ul className="problem__list">
              <li>
                <strong>出口拥塞</strong>
                <span>共享带宽被挤占，高峰时段延迟飙升，吞吐掉到警戒线以下。</span>
              </li>
              <li>
                <strong>路径不稳</strong>
                <span>路由频繁跳变，同一业务忽快忽慢，排障成本居高不下。</span>
              </li>
              <li>
                <strong>难以复用</strong>
                <span>临时换线不可持续，扩容后仍被同一批劣质节点拖累。</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="section score" id="score">
          <div className="section__inner">
            <p className="eyebrow">对比</p>
            <h2>从警戒线拉回稳定区间</h2>
            <p className="section__lede">
              同一业务路径下，切换 LUCID 纯净节点后，网络健康分显著回升。
            </p>
            <ScoreCompare />
          </div>
        </section>

        <section className="section method" id="method">
          <div className="section__inner">
            <p className="eyebrow">方法</p>
            <h2>纯净，是工程质量</h2>
            <p className="section__lede">
              我们只做一件事：让出口本身干净稳定，再把观测、调度与容量锁在同一套运维体系里。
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
              先看健康分，再扩容节点。适合需要稳定出口与可观测链路的产品与工程团队。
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
        <span>纯净代理网络 · 链路健康可观测</span>
      </footer>
    </div>
  )
}
