<script setup lang="ts">
import { APP_VERSION, APP_VERSION_TEXT } from '../version'

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const installGuides = [
  {
    icon: '🍎',
    title: 'iPad / iPhone',
    browser: 'Safari',
    steps: [
      '用 Safari 打开本站。',
      '点工具栏的“分享”按钮（方框向上箭头）。',
      '选择“添加到主屏幕”，再点“添加”。',
      '之后从主屏幕图标进入，即可全屏使用。'
    ],
    note: 'iOS 上请用 Safari 安装；Chrome 等第三方浏览器通常没有“添加到主屏幕”。'
  },
  {
    icon: '🤖',
    title: '安卓平板 / 手机',
    browser: 'Chrome / Edge / 三星浏览器',
    steps: [
      '用 Chrome 打开本站，点右上角“⋮”。',
      '选择“安装应用”或“添加到主屏幕”。',
      'Edge 选“安装应用”；三星浏览器选“添加页面到 → 主屏幕”。',
      '确认后，桌面会出现“自学成才”图标。'
    ],
    note: '不同品牌浏览器菜单名称略有差异，找“安装”或“添加到主屏幕”即可。'
  },
  {
    icon: '💻',
    title: 'Windows / Mac',
    browser: 'Chrome / Edge',
    steps: [
      '用 Chrome 或 Edge 打开本站。',
      '点地址栏右侧的“安装”图标；或打开浏览器菜单。',
      '选择“安装 自学成才”。',
      '安装后可从桌面或开始菜单启动。'
    ],
    note: '桌面端安装后同样支持离线打开已缓存页面。'
  }
]

const faqs = [
  {
    q: '为什么换一台设备后，错题和成绩都不见了？',
    a: '因为数据只保存在当前设备的当前浏览器里，没有账号，也不会上传到服务器。换设备、换浏览器或换网址，都会看到一份新的空白数据。'
  },
  {
    q: '清除缓存会把数据删掉吗？',
    a: '如果清理时勾选了“Cookie 和网站数据”“网站数据”“本地存储”等选项，就会删除。只清理图片缓存通常不影响，但最稳妥的做法是清理前先在错题本页导出备份。'
  },
  {
    q: '删除主屏幕图标后，数据还在吗？',
    a: '不一定。尤其在 iOS 上，删除主屏幕图标可能同时清除该站点的本地数据。删除前请先导出错题本备份。'
  },
  {
    q: '页面或题库没有更新怎么办？',
    a: '本站是 PWA，会缓存页面资源。侧边栏“检查更新”下方会显示当前版本（构建时间）；点“检查更新”会先对比版本号，有新版会自动更新。如果顶部出现“发现新版本”，也可以点“立即刷新”，或关闭页面重新打开。'
  },
  {
    q: '可以离线使用吗？',
    a: '打开过一次后，应用外壳和已访问资源会被缓存，弱网或离线时通常还能打开；但首次访问、新内容和新题库仍需要联网。'
  },
  {
    q: '为什么有些章节没有“整卷”或综合大题？',
    a: '整卷和章节小整卷需要足够多的综合题。像“运动的描述”这种以概念为主的章节，或综合题不足的章节，会自动回退到 10 题短测，避免硬凑题目。'
  },
  {
    q: '可以多设备同步 / 多账号吗？',
    a: '目前不支持。当前版本刻意采用“纯静态 + 本机存储”的方案，成本极低、无需登录，但代价就是不能跨设备同步。'
  },
  {
    q: '字号太小怎么办？',
    a: '左侧边栏底部有“字号 A- / A+”，可以调大正文和题目字号；iPad 上也可以直接用系统缩放。'
  }
]
</script>

<template>
  <div class="help">
    <div class="crumb">
      <RouterLink to="/">首页</RouterLink>
      <span>/</span>
      <span>使用说明</span>
    </div>

    <h1 class="page-title">❓ 使用说明 / 帮助</h1>
    <p class="page-sub">
      先看“数据存储”一节：本站数据只存在本机，没有服务器备份。
    </p>
    <p class="page-sub" :title="`构建版本号：${APP_VERSION}`">
      当前版本：{{ APP_VERSION_TEXT }}
    </p>

    <nav class="toc">
      <button @click="scrollTo('start')">快速开始</button>
      <button @click="scrollTo('data')">数据存储</button>
      <button @click="scrollTo('install')">安装到主屏幕</button>
      <button @click="scrollTo('flow')">学习流程</button>
      <button @click="scrollTo('exam')">练习与考试</button>
      <button @click="scrollTo('faq')">常见问题</button>
    </nav>

    <section id="start" class="card">
      <h2>一、快速开始</h2>
      <div class="steps">
        <div class="step">
          <span class="num">1</span>
          <div>
            <b>选年级和学科</b>
            <p>首页选择“高一上”，再点物理或化学。</p>
          </div>
        </div>
        <div class="step">
          <span class="num">2</span>
          <div>
            <b>按章节学习</b>
            <p>进入章节 → 小节，先看正文、思维导图和动画。</p>
          </div>
        </div>
        <div class="step">
          <span class="num">3</span>
          <div>
            <b>做练习和过关</b>
            <p>小节练习 → 单元过关 → 整卷限时训练。</p>
          </div>
        </div>
        <div class="step">
          <span class="num">4</span>
          <div>
            <b>复盘薄弱点</b>
            <p>错题本重做；用知识点总览查看薄弱知识点。</p>
          </div>
        </div>
      </div>
    </section>

    <section id="data" class="card">
      <h2>二、数据存在哪里（重要）</h2>
      <div class="warning">
        <b>本站没有服务器备份。</b>
        为了零成本运行，所有学习数据都保存在你当前设备的当前浏览器里（localStorage），
        不会上传、不会同步，也没有账号系统。
      </div>

      <h3>会保存哪些数据？</h3>
      <ul>
        <li>错题本、错题次数和掌握状态；</li>
        <li>单元过关、整卷训练的历史成绩；</li>
        <li>最近学习记录、上次年级/科目、字号偏好。</li>
      </ul>

      <h3>哪些情况可能丢失？</h3>
      <ul class="danger-list">
        <li>清除浏览器缓存，且勾选了“Cookie 和网站数据 / 网站数据 / 本地存储”；</li>
        <li>使用无痕 / 隐私模式，关闭窗口后数据被清除；</li>
        <li>更换设备、更换浏览器，或改用另一个网址打开；</li>
        <li>删除主屏幕图标（尤其 iOS，可能同时清除站点数据）；</li>
        <li>浏览器自动清理、存储空间不足、系统重装或恢复出厂设置；</li>
        <li>部署地址变化：本地数据按“网址”隔离，换域名会看不到旧数据。</li>
      </ul>

      <h3>建议</h3>
      <ul>
        <li>固定用同一台设备、同一个浏览器学习；</li>
        <li>不要把“删除主屏幕图标”当成卸载普通 App 的轻量操作；</li>
        <li>定期到 <RouterLink to="/wrongbook">错题本</RouterLink> 点“导出备份”，把 JSON 文件存到网盘 / iCloud / 电脑；</li>
        <li>换设备时，可在新设备用“导入备份”恢复错题本。</li>
      </ul>
      <p class="note">
        目前只有错题本支持导出 / 导入；成绩、最近学习和偏好暂不包含在备份文件中。
      </p>
    </section>

    <section id="install" class="card">
      <h2>三、推荐设备与安装到主屏幕</h2>
      <p class="lead">
        推荐用 <b>iPad</b>：屏幕大、手写和阅读体验好。本站支持 PWA，
        可以“添加到主屏幕”，像 App 一样全屏打开。
      </p>

      <div class="install-grid">
        <div v-for="g in installGuides" :key="g.title" class="install-card">
          <div class="install-head">
            <span class="install-icon">{{ g.icon }}</span>
            <div>
              <b>{{ g.title }}</b>
              <span class="browser">{{ g.browser }}</span>
            </div>
          </div>
          <ol>
            <li v-for="(s, i) in g.steps" :key="i">{{ s }}</li>
          </ol>
          <p class="install-note">{{ g.note }}</p>
        </div>
      </div>

      <div class="tip">
        <b>安装后：</b>从主屏幕图标进入，界面更接近原生 App，已访问页面在弱网/离线时也能打开。
        如果顶部提示“发现新版本”，点“立即刷新”即可更新。
      </div>
    </section>

    <section id="flow" class="card">
      <h2>四、推荐学习流程</h2>
      <ol class="flow">
        <li><b>看：</b>小节正文 + 思维导图 + 动画，先理解概念和过程。</li>
        <li><b>练：</b>做本节练习，按“基础 / 中档 / 拔高”筛选，先稳基础再攻拔高。</li>
        <li><b>测：</b>做单元过关；有综合题的章节会自动使用 60 分章节小整卷。</li>
        <li><b>综合：</b>用“整卷限时训练”按高考题型和分值练时间分配。</li>
        <li><b>补：</b>错题本重做；知识点总览里点“错 N”直接筛出薄弱知识点。</li>
      </ol>
    </section>

    <section id="exam" class="card">
      <h2>五、练习与考试规则</h2>
      <ul>
        <li><b>难度：</b>基础、中档、拔高；中高难度题通常有分步详解。</li>
        <li><b>多选：</b>整卷中全对得满分，漏选得一半分，错选不得分。</li>
        <li><b>综合大题：</b>不自动判分；交卷后对照参考答案，自己点“答对 / 未答对”。</li>
        <li><b>单元过关：</b>综合题足够的章节用 60 分 / 30 分钟小整卷，否则用 10 题短测。</li>
        <li><b>整卷训练：</b>物理 17 题 / 90 分钟，化学 15 题 / 75 分钟，满分 100。</li>
        <li><b>计时：</b>时间到会自动交卷；交卷后可以再做一次或换一套卷。</li>
      </ul>
    </section>

    <section id="search" class="card">
      <h2>六、搜索与知识点</h2>
      <ul>
        <li>顶部搜索框可以搜题干、解析和知识点标签，例如“追及相遇”“离子共存”“传送带”。</li>
        <li>学科首页的“知识点总览”按章节/小节列出所有知识点和题量。</li>
        <li>知识点右侧的“错 N”可以直接跳到错题本，并自动按该知识点筛选。</li>
      </ul>
    </section>

    <section id="faq" class="card">
      <h2>七、常见问题</h2>
      <details v-for="f in faqs" :key="f.q">
        <summary>{{ f.q }}</summary>
        <p>{{ f.a }}</p>
      </details>
    </section>

    <section class="card">
      <h2>八、隐私与成本</h2>
      <p>
        本站是纯静态学习站点，不要求注册，不收集账号信息，不上传学习数据。
        数据留在本机，既保护隐私，也让站点可以零服务器成本运行。
        代价是：没有云同步、没有服务器备份，换设备和清缓存前请自行导出备份。
      </p>
    </section>

    <div class="back">
      <RouterLink to="/">← 返回首页</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.help {
  max-width: 900px;
}
.crumb {
  font-size: 12px;
  color: #64748b;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.crumb a {
  color: #60a5fa;
  text-decoration: none;
}
.toc {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 16px 0 4px;
}
.toc button {
  font-size: 12px;
  color: #93c5fd;
  background: #172554;
  border: 1px solid #1e3a8a;
  border-radius: 999px;
  padding: 4px 11px;
  cursor: pointer;
  font-family: inherit;
}
.toc button:hover {
  background: #1e3a8a;
}
.card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 18px 20px;
  margin-top: 14px;
}
.card h2 {
  margin: 0 0 12px;
  font-size: 17px;
  color: #fbbf24;
}
.card h3 {
  margin: 16px 0 8px;
  font-size: 14px;
  color: #93c5fd;
}
.card p,
.card li {
  font-size: 13.5px;
  line-height: 1.85;
  color: #cbd5e1;
}
.card ul,
.card ol {
  margin: 8px 0;
  padding-left: 22px;
}
.card a {
  color: #60a5fa;
}
.warning {
  background: #450a0a;
  border: 1px solid #991b1b;
  color: #fecaca;
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 13.5px;
  line-height: 1.8;
}
.warning b {
  color: #fecaca;
}
.danger-list li {
  color: #fca5a5;
}
.note {
  font-size: 12.5px;
  color: #94a3b8;
}
.lead {
  color: #cbd5e1;
}
.steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}
.step {
  display: flex;
  gap: 10px;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 12px;
}
.step .num {
  flex: 0 0 24px;
  height: 24px;
  border-radius: 50%;
  background: #1d4ed8;
  color: #eff6ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
}
.step b {
  color: #e2e8f0;
  font-size: 13.5px;
}
.step p {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: #94a3b8;
}
.install-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 12px;
  margin-top: 12px;
}
.install-card {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 14px;
}
.install-head {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 8px;
}
.install-icon {
  font-size: 22px;
}
.install-head b {
  display: block;
  color: #e2e8f0;
  font-size: 13.5px;
}
.browser {
  font-size: 11px;
  color: #64748b;
}
.install-card ol {
  margin: 6px 0;
  padding-left: 20px;
}
.install-card li {
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.75;
}
.install-note {
  font-size: 11.5px;
  color: #94a3b8;
  margin: 6px 0 0;
}
.tip {
  margin-top: 12px;
  background: #172554;
  border: 1px solid #1e3a8a;
  border-radius: 10px;
  padding: 10px 14px;
  font-size: 12.5px;
  color: #bfdbfe;
  line-height: 1.8;
}
.flow li {
  margin-bottom: 4px;
}
details {
  border-top: 1px solid #334155;
  padding: 10px 0;
}
details:first-of-type {
  border-top: 0;
}
summary {
  cursor: pointer;
  font-size: 13.5px;
  font-weight: 600;
  color: #e2e8f0;
}
details p {
  margin: 8px 0 2px;
  color: #94a3b8;
}
.back {
  margin-top: 22px;
}
.back a {
  color: #60a5fa;
  text-decoration: none;
  font-size: 13px;
}
.back a:hover {
  text-decoration: underline;
}
</style>
