import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BellRing,
  BookOpen,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Compass,
  createIcons,
  FileText,
  GraduationCap,
  Lightbulb,
  Map,
  Menu,
  MessageCircle,
  Milestone,
  Radar,
  RefreshCw,
  Route,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  X,
} from 'lucide';

const icons = {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BellRing,
  BookOpen,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  Lightbulb,
  Map,
  Menu,
  MessageCircle,
  Milestone,
  Radar,
  RefreshCw,
  Route,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  X,
};

type ServiceKey = 'baoyan' | 'kaoyan' | 'competition';
type AssistantKey = 'analysis' | 'information' | 'reminder';

interface ServiceContent {
  number: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  audience: string;
  icon: string;
}

const serviceContent: Record<ServiceKey, ServiceContent> = {
  baoyan: {
    number: '01',
    label: '保研规划',
    title: '把绩点、竞赛与院校选择，放进同一张路径图。',
    description: '从早期定位到夏令营、预推免，我们帮你识别当前优势与短板，把遥远的“想保研”拆成每学期可执行的行动。',
    points: ['专业定位与学情诊断', '夏令营 / 预推免节点规划', '材料打磨与面试辅导'],
    audience: '适合希望尽早明确保研差距、准备节奏与院校方向的同学',
    icon: 'graduation-cap',
  },
  kaoyan: {
    number: '02',
    label: '考研规划',
    title: '从择校到复试，让备考不再只靠一股劲。',
    description: '结合专业基础、目标院校与时间投入，制定阶段复习路径，并在关键节点持续校准，让努力真正沉淀为进步。',
    points: ['院校专业选择与难度分析', '公共课 / 专业课阶段规划', '复试准备与调剂信息支持'],
    audience: '适合需要明确择校方向、复习节奏或复试调剂策略的同学',
    icon: 'book-open',
  },
  competition: {
    number: '03',
    label: '竞赛辅导',
    title: '不只为了奖项，更让能力成为升学底气。',
    description: '围绕专业方向与升学目标选择适配竞赛，提供选题、组队、项目推进和成果表达建议，减少无效忙碌。',
    points: ['竞赛选择与时间协调', '项目选题与过程辅导', '成果梳理与材料呈现'],
    audience: '适合希望提升专业能力、丰富科研竞赛经历的同学',
    icon: 'trophy',
  },
};

const servicePanel = (key: ServiceKey): string => {
  const item = serviceContent[key];
  return `
    <div class="service-detail-copy">
      <span class="detail-number">${item.number} / ${item.label}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <div class="audience"><i data-lucide="compass"></i><span>${item.audience}</span></div>
    </div>
    <div class="service-detail-list">
      ${item.points.map((point, index) => `
        <div class="detail-list-item">
          <span>0${index + 1}</span>
          <strong>${point}</strong>
          <i data-lucide="check-circle-2"></i>
        </div>
      `).join('')}
      <button class="text-link" type="button" data-open-consult>和老师聊聊我的情况 <i data-lucide="arrow-up-right"></i></button>
    </div>
  `;
};

const assistantPanel = (key: AssistantKey): string => {
  if (key === 'information') {
    return `
      <div class="phone-panel-heading">
        <div><span class="phone-kicker">升学信息站</span><h4>关注的信息，不再错过</h4></div>
        <span class="live-badge"><span></span>持续更新</span>
      </div>
      <div class="info-filter"><span class="active">全部</span><span>夏令营</span><span>预推免</span><span>复试调剂</span></div>
      <div class="information-list">
        <article><span class="info-tag orange">夏令营</span><h5>目标院校夏令营通知</h5><p><i data-lucide="calendar-check"></i> 报名节点与材料要求集中查看</p></article>
        <article><span class="info-tag blue">预推免</span><h5>预推免招生动态</h5><p><i data-lucide="bell-ring"></i> 订阅关注方向，及时获取更新</p></article>
        <article><span class="info-tag green">复试调剂</span><h5>复试与调剂信息</h5><p><i data-lucide="search"></i> 按专业与院校筛选有效信息</p></article>
      </div>
    `;
  }

  if (key === 'reminder') {
    return `
      <div class="phone-panel-heading">
        <div><span class="phone-kicker">我的规划日历</span><h4>重要节点，心里有数</h4></div>
        <span class="round-icon"><i data-lucide="bell-ring"></i></span>
      </div>
      <div class="mini-calendar">
        <div class="calendar-top"><strong>本学期规划</strong><span>4 个关键节点</span></div>
        <div class="week-labels"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div>
        <div class="calendar-days"><span>8</span><span>9</span><span class="has-dot">10</span><span>11</span><span>12</span><span>13</span><span>14</span></div>
      </div>
      <div class="timeline-list">
        <div><span class="timeline-dot orange"></span><section><small>近期重点</small><strong>梳理专业核心课复习计划</strong></section><i data-lucide="chevron-right"></i></div>
        <div><span class="timeline-dot blue"></span><section><small>材料节点</small><strong>更新个人经历与竞赛材料</strong></section><i data-lucide="chevron-right"></i></div>
        <div><span class="timeline-dot gray"></span><section><small>阶段复盘</small><strong>与规划老师同步阶段进展</strong></section><i data-lucide="chevron-right"></i></div>
      </div>
    `;
  }

  return `
    <div class="phone-panel-heading">
      <div><span class="phone-kicker">我的学情档案</span><h4>看清优势，也看见下一步</h4></div>
      <span class="round-icon"><i data-lucide="radar"></i></span>
    </div>
    <div class="analysis-card">
      <div class="analysis-chart">
        <svg viewBox="0 0 200 170" role="img" aria-label="五维学情分析示意图">
          <g fill="none" stroke="#DCE9F3" stroke-width="1">
            <polygon points="100,18 171,69 144,151 56,151 29,69" />
            <polygon points="100,45 148,80 129,136 71,136 52,80" />
            <polygon points="100,72 125,91 116,118 84,118 75,91" />
            <path d="M100 18V85M171 69L100 85M144 151L100 85M56 151L100 85M29 69L100 85" />
          </g>
          <polygon points="100,34 150,77 128,129 66,138 48,77" fill="rgba(255,132,36,.22)" stroke="#FF841C" stroke-width="2.5" />
          <g fill="#FF841C"><circle cx="100" cy="34" r="3.5"/><circle cx="150" cy="77" r="3.5"/><circle cx="128" cy="129" r="3.5"/><circle cx="66" cy="138" r="3.5"/><circle cx="48" cy="77" r="3.5"/></g>
          <g fill="#72808B" font-size="11" font-family="sans-serif"><text x="100" y="10" text-anchor="middle">学业成绩</text><text x="178" y="68">竞赛科研</text><text x="151" y="162">实践经历</text><text x="49" y="162" text-anchor="end">英语能力</text><text x="22" y="68" text-anchor="end">专业基础</text></g>
        </svg>
      </div>
      <div class="analysis-summary"><span>学情分析</span><strong>优势有方向，提升有重点</strong><p>基于个人档案生成阶段性分析</p></div>
    </div>
    <div class="ability-row"><span><i></i>当前表现</span><span>五维学情画像</span></div>
  `;
};

export function initApp(): void {
  const app = document.getElementById('app');
  if (!app) {
    console.error('App element not found');
    return;
  }

  app.innerHTML = `
    <a class="skip-link" href="#main">跳转到主要内容</a>
    <header class="site-header" id="site-header">
      <div class="container header-inner">
        <a class="brand" href="#home" aria-label="瞻研教育首页">
          <img src="/zhanyan-logo.png" alt="" width="48" height="48" />
          <span class="brand-type"><strong>瞻研教育</strong><small>ZHANYAN EDUCATION</small></span>
          <span class="brand-parent">瞻研科技旗下产品</span>
        </a>
        <nav class="desktop-nav" aria-label="主导航">
          <a class="active" href="#home">首页</a>
          <a href="#services">升学服务</a>
          <a href="#method">规划方法</a>
          <a href="#assistant">规划助手</a>
          <a href="#about">关于瞻研</a>
        </nav>
        <button class="button button-small header-cta" type="button" data-open-consult>咨询规划老师 <i data-lucide="arrow-up-right"></i></button>
        <button class="menu-toggle" id="menu-toggle" type="button" aria-label="打开导航" aria-expanded="false" aria-controls="mobile-nav"><i data-lucide="menu"></i></button>
      </div>
      <nav class="mobile-nav" id="mobile-nav" aria-label="移动端导航" hidden>
        <a href="#home">首页</a><a href="#services">升学服务</a><a href="#method">规划方法</a><a href="#assistant">规划助手</a><a href="#about">关于瞻研</a>
        <button class="button" type="button" data-open-consult>咨询规划老师 <i data-lucide="arrow-right"></i></button>
      </nav>
    </header>

    <main id="main">
      <section class="hero" id="home">
        <div class="hero-grid" aria-hidden="true"></div>
        <div class="hero-glow" aria-hidden="true"></div>
        <div class="container hero-layout">
          <div class="hero-copy reveal">
            <div class="eyebrow"><span></span>瞻研科技旗下 · 大学生学业规划</div>
            <h1>把未来，<br /><em>规划成喜欢的样子。</em></h1>
            <p class="hero-description">从方向选择到升学冲刺，瞻研教育用清晰的规划路径和持续的陪伴辅导，帮你把保研、考研与竞赛准备，变成看得见的每一步。</p>
            <div class="hero-actions">
              <a class="button button-large" href="#services">找到我的升学路径 <i data-lucide="arrow-right"></i></a>
              <a class="button button-large button-ghost" href="#assistant"><span class="play-icon"><i data-lucide="sparkles"></i></span>了解规划助手</a>
            </div>
            <div class="hero-note"><span><i data-lucide="check"></i>一对一规划</span><span><i data-lucide="check"></i>全周期陪伴</span><span><i data-lucide="check"></i>按阶段复盘</span></div>
          </div>

          <div class="hero-visual reveal" aria-label="学业路径产品界面示意">
            <div class="visual-orbit orbit-one"></div><div class="visual-orbit orbit-two"></div>
            <div class="path-card">
              <div class="path-card-top"><div><span class="ui-kicker">MY ACADEMIC PATH</span><h2>我的学业路径</h2></div><span class="stage-badge">成长阶段</span></div>
              <div class="path-progress-label"><span>阶段完成度 <small>界面示意</small></span><strong>62%</strong></div>
              <div class="progress-track"><span style="width:62%"></span></div>
              <div class="path-steps">
                <div class="path-step done"><span class="step-marker"><i data-lucide="check"></i></span><div><strong>自我认知与方向定位</strong><small>完成兴趣、能力与学情评估</small></div><span class="step-status">已完成</span></div>
                <div class="path-step current"><span class="step-marker">02</span><div><strong>学业成绩与能力提升</strong><small>正在推进本阶段行动清单</small></div><span class="step-status">进行中</span></div>
                <div class="path-step"><span class="step-marker">03</span><div><strong>竞赛与科研积累</strong><small>匹配方向，沉淀关键经历</small></div></div>
                <div class="path-step"><span class="step-marker">04</span><div><strong>升学路径冲刺</strong><small>把握保研 / 考研关键节点</small></div></div>
              </div>
              <div class="next-step"><span class="next-icon"><i data-lucide="milestone"></i></span><div><small>下一步建议</small><strong>先完成本周专业核心课复盘</strong></div><i data-lucide="arrow-up-right"></i></div>
            </div>
            <div class="weekly-card">
              <div class="weekly-title"><span><i data-lucide="clipboard-check"></i></span><div><strong>本周行动清单</strong><small>小步推进，也在持续向前</small></div></div>
              <div class="task done"><i data-lucide="check"></i><span>梳理专业核心课重点</span></div>
              <div class="task done"><i data-lucide="check"></i><span>完成英语阶段训练</span></div>
              <div class="task"><span class="empty-check"></span><span>与规划老师沟通反馈</span></div>
            </div>
            <div class="floating-note"><i data-lucide="sparkles"></i><span>方向清晰<br /><strong>每一步更坚定</strong></span></div>
          </div>
        </div>
        <div class="container hero-principles reveal">
          <div><span class="principle-icon"><i data-lucide="target"></i></span><p><strong>1 对 1</strong><small>专属规划建议</small></p></div>
          <div><span class="principle-icon"><i data-lucide="route"></i></span><p><strong>多路径</strong><small>保研 / 考研 / 竞赛</small></p></div>
          <div><span class="principle-icon"><i data-lucide="map"></i></span><p><strong>可落地</strong><small>阶段行动清单</small></p></div>
          <div><span class="principle-icon"><i data-lucide="refresh-cw"></i></span><p><strong>有反馈</strong><small>持续跟踪与复盘</small></p></div>
        </div>
      </section>

      <section class="section services-section" id="services">
        <div class="container">
          <div class="section-heading reveal"><div><span class="section-kicker">CORE SERVICES · 核心服务</span><h2>不是替你走路，<br />而是帮你看清路。</h2></div><p>每位同学的基础与目标都不同。我们从真实情况出发，在关键选择上给建议，在具体行动中给方法。</p></div>
          <div class="service-tabs reveal" role="tablist" aria-label="核心服务">
            <button class="service-tab active" type="button" role="tab" aria-selected="true" data-service="baoyan">
              <span class="service-number">01</span><span class="service-icon"><i data-lucide="graduation-cap"></i></span><h3>保研规划</h3><p>定位差距，规划经历，把握夏令营与预推免关键节点。</p><span class="service-tags"><small>学情诊断</small><small>院校规划</small><small>面试辅导</small></span><span class="tab-arrow"><i data-lucide="arrow-up-right"></i></span>
            </button>
            <button class="service-tab" type="button" role="tab" aria-selected="false" data-service="kaoyan">
              <span class="service-number">02</span><span class="service-icon"><i data-lucide="book-open"></i></span><h3>考研规划</h3><p>从择校到备考再到复试调剂，让每段努力都有节奏。</p><span class="service-tags"><small>择校分析</small><small>复习规划</small><small>复试调剂</small></span><span class="tab-arrow"><i data-lucide="arrow-up-right"></i></span>
            </button>
            <button class="service-tab" type="button" role="tab" aria-selected="false" data-service="competition">
              <span class="service-number">03</span><span class="service-icon"><i data-lucide="trophy"></i></span><h3>竞赛辅导</h3><p>选对竞赛、做好项目，让专业积累真正服务于升学目标。</p><span class="service-tags"><small>竞赛匹配</small><small>项目辅导</small><small>成果呈现</small></span><span class="tab-arrow"><i data-lucide="arrow-up-right"></i></span>
            </button>
          </div>
          <div class="service-detail reveal" id="service-detail" role="tabpanel">${servicePanel('baoyan')}</div>
        </div>
      </section>

      <section class="section method-section" id="method">
        <div class="container">
          <div class="method-heading reveal"><span class="section-kicker">OUR METHOD · 规划方法</span><h2>一张路径图，四个成长阶段</h2><p>规划不是一次性方案，而是“定位—行动—反馈—校准”的持续循环。</p></div>
          <div class="method-path reveal">
            <div class="method-line" aria-hidden="true"><span></span></div>
            <article><div class="method-node"><span>01</span><i data-lucide="radar"></i></div><small>SEE YOURSELF</small><h3>学情诊断</h3><p>梳理成绩、经历、兴趣与目标，看清当前起点。</p><span class="method-output">输出：个人学情画像</span></article>
            <article><div class="method-node"><span>02</span><i data-lucide="map"></i></div><small>SET THE COURSE</small><h3>路径规划</h3><p>明确目标方向，拆解学期任务与升学关键节点。</p><span class="method-output">输出：阶段规划路径</span></article>
            <article><div class="method-node"><span>03</span><i data-lucide="trending-up"></i></div><small>MAKE IT REAL</small><h3>陪伴行动</h3><p>围绕课程、竞赛与升学准备，持续推进具体任务。</p><span class="method-output">输出：周期行动清单</span></article>
            <article><div class="method-node"><span>04</span><i data-lucide="refresh-cw"></i></div><small>REVIEW & GROW</small><h3>复盘校准</h3><p>根据阶段反馈及时调整，让规划始终贴合变化。</p><span class="method-output">输出：动态优化建议</span></article>
          </div>
          <div class="method-quote reveal"><i data-lucide="lightbulb"></i><p>不制造焦虑，只解决问题。<strong>让每一个“我该怎么办”，都变成清晰的“下一步”。</strong></p><button type="button" class="text-link" data-open-consult>和老师聊聊 <i data-lucide="arrow-right"></i></button></div>
        </div>
      </section>

      <section class="section assistant-section" id="assistant">
        <div class="assistant-decoration" aria-hidden="true"></div>
        <div class="container assistant-layout">
          <div class="assistant-copy reveal">
            <div class="mini-program-label"><span><i data-lucide="sparkles"></i></span>微信小程序 · 瞻研小助手</div>
            <h2>你的随身学业<br /><em>规划小助手</em></h2>
            <p>把学情分析、升学信息和关键节点装进口袋。无论准备保研还是考研，都能更快找到自己需要的信息。</p>
            <div class="assistant-tabs" role="tablist" aria-label="规划助手功能">
              <button class="assistant-tab active" type="button" role="tab" aria-selected="true" data-assistant="analysis"><span><i data-lucide="bar-chart-3"></i></span><div><strong>学情分析</strong><small>多维梳理个人情况，发现优势与提升重点</small></div><i data-lucide="chevron-right"></i></button>
              <button class="assistant-tab" type="button" role="tab" aria-selected="false" data-assistant="information"><span><i data-lucide="search"></i></span><div><strong>实时升学信息</strong><small>聚合夏令营、预推免、考研复试调剂信息</small></div><i data-lucide="chevron-right"></i></button>
              <button class="assistant-tab" type="button" role="tab" aria-selected="false" data-assistant="reminder"><span><i data-lucide="bell-ring"></i></span><div><strong>关键节点提醒</strong><small>把重要事项放进规划日历，减少遗漏</small></div><i data-lucide="chevron-right"></i></button>
            </div>
            <div class="wechat-search"><i data-lucide="message-circle"></i><span>微信搜索小程序<strong>「瞻研小助手」</strong></span></div>
          </div>
          <div class="phone-stage reveal">
            <div class="phone-caption caption-top"><span></span>信息更及时</div>
            <div class="phone-caption caption-bottom"><span></span>规划更清晰</div>
            <div class="phone-shell">
              <div class="phone-speaker"></div>
              <div class="phone-screen">
                <div class="phone-status"><span>9:41</span><div><span></span><span></span><span></span></div></div>
                <div class="phone-appbar"><div><small>你好，同学</small><strong>瞻研小助手</strong></div><span class="mini-avatar"><i data-lucide="graduation-cap"></i></span></div>
                <div class="phone-content" id="assistant-panel" role="tabpanel">${assistantPanel('analysis')}</div>
                <div class="phone-tabbar"><span class="active"><i data-lucide="map"></i>规划</span><span><i data-lucide="search"></i>信息</span><span><i data-lucide="calendar-check"></i>日历</span><span><i data-lucide="compass"></i>我的</span></div>
              </div>
            </div>
            <span class="interface-note">产品界面示意</span>
          </div>
        </div>
      </section>

      <section class="section about-section" id="about">
        <div class="container about-layout">
          <div class="about-visual reveal">
            <div class="about-grid" aria-hidden="true"></div>
            <span class="about-word">ZHANYAN</span>
            <div class="about-statement"><span>瞻，是看得更远</span><strong>研，是走得更深。</strong></div>
            <svg class="about-path" viewBox="0 0 460 230" fill="none" aria-hidden="true"><path d="M18 199C91 199 78 133 148 133C218 133 200 76 273 76C346 76 345 27 435 27" stroke="#fff" stroke-opacity=".42" stroke-width="2" stroke-dasharray="5 7"/><circle cx="18" cy="199" r="6" fill="#fff"/><circle cx="148" cy="133" r="6" fill="#fff"/><circle cx="273" cy="76" r="6" fill="#fff"/><circle cx="435" cy="27" r="8" fill="#FFD166"/></svg>
            <div class="about-brand-card"><img src="/zhanyan-logo.png" alt="" width="52" height="52"/><div><strong>瞻研教育</strong><span>瞻研科技旗下产品</span></div></div>
          </div>
          <div class="about-copy reveal"><span class="section-kicker">ABOUT US · 关于瞻研</span><h2>科技让信息更清晰，<br />教育让成长有温度。</h2><p>瞻研教育是瞻研科技旗下的大学生学业规划品牌。我们希望把教育规划经验与数字化工具结合，让同学在面对升学选择时，少一点迷茫，多一份确定。</p><p>老师提供有温度的规划与陪伴，小程序提供清晰的信息与工具。两者共同服务于一个目标：<strong>帮助学生找到适合自己的成长路径。</strong></p><div class="about-values"><div><span><i data-lucide="target"></i></span><strong>学生目标为先</strong><small>尊重每种选择与节奏</small></div><div><span><i data-lucide="file-text"></i></span><strong>真实信息为据</strong><small>让建议基于真实情况</small></div><div><span><i data-lucide="check-circle-2"></i></span><strong>长期成长为重</strong><small>不止关注一次升学结果</small></div></div></div>
        </div>
      </section>

      <section class="section faq-section" id="faq">
        <div class="container faq-layout">
          <div class="faq-heading reveal"><span class="section-kicker">Q & A · 常见问题</span><h2>开始之前，<br />你可能想了解</h2><p>还有其他问题？把你的年级、专业与目标告诉老师，我们一起梳理。</p><button type="button" class="button button-outline" data-open-consult>咨询规划老师 <i data-lucide="arrow-up-right"></i></button></div>
          <div class="faq-list reveal">
            <article class="faq-item open"><button type="button" aria-expanded="true"><span><small>01</small>大一开始规划会不会太早？</span><i data-lucide="chevron-down"></i></button><div class="faq-answer"><p>不会。早期规划不等于立刻决定保研或考研，而是先了解专业、保持成绩、探索兴趣，为未来保留更多选择。规划会随你的成长动态调整。</p></div></article>
            <article class="faq-item"><button type="button" aria-expanded="false"><span><small>02</small>还没确定保研还是考研，可以咨询吗？</span><i data-lucide="chevron-down"></i></button><div class="faq-answer" hidden><p>可以。老师会结合你的学情、专业特点与目标，梳理不同路径的准备重点和时间节点，帮助你逐步明确方向。</p></div></article>
            <article class="faq-item"><button type="button" aria-expanded="false"><span><small>03</small>竞赛辅导适合没有项目基础的同学吗？</span><i data-lucide="chevron-down"></i></button><div class="faq-answer" hidden><p>可以从基础开始。我们会先判断竞赛与专业方向的适配度，再根据时间和能力给出选题、组队与项目推进建议，避免盲目参赛。</p></div></article>
            <article class="faq-item"><button type="button" aria-expanded="false"><span><small>04</small>瞻研小助手小程序能提供哪些信息？</span><i data-lucide="chevron-down"></i></button><div class="faq-answer" hidden><p>小程序支持学情分析，并提供夏令营、预推免、考研复试调剂等升学信息。微信搜索「瞻研小助手」即可了解。</p></div></article>
          </div>
        </div>
      </section>

      <section class="contact-section" id="contact">
        <div class="container">
          <div class="contact-card reveal">
            <div class="contact-lines" aria-hidden="true"></div>
            <div class="contact-copy"><span class="section-kicker">START YOUR PATH</span><h2>下一步怎么走，<br />不必一个人想明白。</h2><p>添加瞻研老师，说说你的学校、年级与目标。<br />让我们从一次真诚的沟通开始。</p><div class="contact-actions"><button class="button button-large" type="button" data-open-consult>咨询瞻研老师 <i data-lucide="message-circle"></i></button><span>保研 · 考研 · 竞赛辅导</span></div></div>
            <div class="teacher-card teacher-qr-card"><div class="teacher-top"><span class="teacher-avatar">瞻</span><div><small>学业规划顾问</small><strong>瞻研老师</strong></div><span class="online-dot"></span></div><div class="teacher-qr"><img src="/zhanyan-teacher-qr.png" alt="瞻研老师微信二维码" width="650" height="676" loading="lazy" /></div><div class="teacher-wechat-id"><span>微信号</span><strong>ZY-Lin1105</strong></div><small class="teacher-hint">打开微信扫一扫，添加老师为朋友</small></div>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container footer-main"><div class="footer-brand"><a class="brand" href="#home"><img src="/zhanyan-logo.png" alt="" width="48" height="48"/><span class="brand-type"><strong>瞻研教育</strong><small>ZHANYAN EDUCATION</small></span></a><p>让大学每一步，走得更有方向。<br />瞻研科技旗下大学生学业规划品牌。</p></div><div class="footer-links"><div><strong>升学服务</strong><a href="#services">保研规划</a><a href="#services">考研规划</a><a href="#services">竞赛辅导</a></div><div><strong>了解瞻研</strong><a href="#method">规划方法</a><a href="#assistant">规划助手</a><a href="#about">关于我们</a></div><div><strong>联系我们</strong><button type="button" data-open-consult>瞻研老师</button><a href="#contact">咨询合作</a><span>微信咨询</span></div></div></div>
      <div class="container footer-bottom"><span>© 瞻研科技 · 瞻研教育</span><span>看见方向，走稳每一步。</span></div>
    </footer>

    <dialog class="consult-dialog" id="consult-dialog" aria-labelledby="consult-title">
      <button class="dialog-close" type="button" data-close-dialog aria-label="关闭咨询窗口"><i data-lucide="x"></i></button>
      <div class="dialog-brand"><img src="/zhanyan-logo.png" alt="" width="54" height="54"/><span>瞻研教育 · 一对一咨询</span></div>
      <div class="dialog-teacher"><span class="teacher-avatar">瞻</span><div><small>学业规划顾问</small><h2 id="consult-title">瞻研老师</h2></div></div>
      <div class="dialog-qr"><img src="/zhanyan-teacher-qr.png" alt="瞻研老师微信二维码，微信号 ZY-Lin1105" width="650" height="676" /></div>
      <div class="dialog-wechat-id"><span>微信号</span><strong>ZY-Lin1105</strong></div>
      <small class="dialog-note">打开微信扫一扫，或搜索微信号添加老师</small>
    </dialog>

    <aside class="desktop-pet" id="zhanzhan-pet" aria-label="瞻研教育吉祥物瞻瞻">
      <div class="pet-panel" id="pet-panel" hidden>
        <div class="pet-panel-top"><span>ZHAN ZHAN · 你的规划小伙伴</span><button id="pet-close" type="button" aria-label="收起瞻瞻气泡"><i data-lucide="x"></i></button></div>
        <strong>嗨，我是瞻瞻！</strong>
        <p><span class="pet-pun">笑起来，就是“瞻瞻”自喜。</span><br />今天想先了解哪一件事？</p>
        <div class="pet-actions">
          <a href="#services" data-pet-nav><i data-lucide="compass"></i>找方向</a>
          <a href="#assistant" data-pet-nav><i data-lucide="sparkles"></i>看小程序</a>
          <button type="button" data-open-consult><i data-lucide="message-circle"></i>问老师</button>
        </div>
      </div>
      <div class="pet-hello" id="pet-hello" aria-hidden="true">瞻瞻自喜，点我看看！<span></span></div>
      <button class="pet-button" id="pet-button" type="button" aria-label="打开瞻瞻的规划导航" aria-expanded="false" aria-controls="pet-panel">
        <img src="/zhanzhan-original.png" alt="" width="496" height="532" draggable="false" />
      </button>
    </aside>
  `;

  const refreshIcons = (): void => createIcons({ icons, attrs: { 'stroke-width': 1.8 } });
  refreshIcons();

  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const dialog = document.getElementById('consult-dialog') as HTMLDialogElement | null;
  const pet = document.getElementById('zhanzhan-pet');
  const petButton = document.getElementById('pet-button');
  const petPanel = document.getElementById('pet-panel');

  const setPetOpen = (open: boolean): void => {
    if (!pet || !petButton || !petPanel) return;
    petPanel.hidden = !open;
    pet.classList.toggle('is-open', open);
    petButton.setAttribute('aria-expanded', String(open));
    petButton.setAttribute('aria-label', open ? '收起瞻瞻的规划导航' : '打开瞻瞻的规划导航');
  };

  petButton?.addEventListener('click', () => setPetOpen(petPanel?.hidden ?? false));
  document.getElementById('pet-close')?.addEventListener('click', () => setPetOpen(false));
  document.querySelectorAll('[data-pet-nav]').forEach((link) => link.addEventListener('click', () => setPetOpen(false)));
  document.addEventListener('click', (event: MouseEvent) => {
    if (!(event.target instanceof Node) || pet?.contains(event.target)) return;
    setPetOpen(false);
  });
  window.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'Escape') setPetOpen(false);
  });

  const closeMenu = (): void => {
    if (!menuToggle || !mobileNav) return;
    mobileNav.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '打开导航');
    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
    refreshIcons();
  };

  menuToggle?.addEventListener('click', () => {
    if (!mobileNav) return;
    const willOpen = mobileNav.hidden;
    mobileNav.hidden = !willOpen;
    menuToggle.setAttribute('aria-expanded', String(willOpen));
    menuToggle.setAttribute('aria-label', willOpen ? '关闭导航' : '打开导航');
    menuToggle.innerHTML = `<i data-lucide="${willOpen ? 'x' : 'menu'}"></i>`;
    refreshIcons();
  });

  mobileNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

  const updateHeader = (): void => {
    header?.classList.toggle('scrolled', window.scrollY > 20);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const sections = document.querySelectorAll<HTMLElement>('main section[id]');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.desktop-nav a');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

  document.querySelectorAll<HTMLButtonElement>('[data-service]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.service as ServiceKey;
      document.querySelectorAll('[data-service]').forEach((tab) => {
        const active = tab === button;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      const panel = document.getElementById('service-detail');
      if (panel) {
        panel.innerHTML = servicePanel(key);
        bindConsultButtons(panel);
        refreshIcons();
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-assistant]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.assistant as AssistantKey;
      document.querySelectorAll('[data-assistant]').forEach((tab) => {
        const active = tab === button;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      const panel = document.getElementById('assistant-panel');
      if (panel) {
        panel.innerHTML = assistantPanel(key);
        refreshIcons();
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('.faq-item button').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const answer = item?.querySelector<HTMLElement>('.faq-answer');
      if (!item || !answer) return;
      const willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
      answer.hidden = !willOpen;
    });
  });

  function bindConsultButtons(scope: ParentNode = document): void {
    scope.querySelectorAll<HTMLButtonElement>('[data-open-consult]').forEach((button) => {
      if (button.dataset.bound === 'true') return;
      button.dataset.bound = 'true';
      button.addEventListener('click', () => {
        if (button.closest('#zhanzhan-pet')) setPetOpen(false);
        closeMenu();
        dialog?.showModal();
      });
    });
  }
  bindConsultButtons();

  document.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', () => dialog?.close()));
  dialog?.addEventListener('click', (event: MouseEvent) => {
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) dialog.close();
  });
}
