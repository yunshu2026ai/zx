/* 知行会落地页 · 资料合集 16 条（逐条确认保留）
   detail/audience 为基于原说明扩写的介绍性内容；不含真实文件正文与下载链接（待用户提供）
*/
const RESOURCES = [
  {title:'FDE：到客户现场去', category:'business', type:'站内全文', action:'开始阅读', description:'从本地沙龙、入企培训到项目交付，讲清找客户、做样品、报价验收与行业复制的实操路径。', note:'站内全文 · 原 17 页手册', cover:'doc',
   detail:['FDE 前线部署工程师的角色定位与工作边界','从获客、样品到报价验收的完整交付路径','行业复制与能力转移的实操方法'], audience:'想做企业 AI 落地的服务者、实施工程师'},
  {title:'AI超市落地手册', category:'business', type:'站内全文', action:'开始阅读', description:'讲清 AI 超市的产品形态、赚钱逻辑、行业切入与落地步骤，适合直接对照执行。', note:'站内全文 · 无需预约', cover:'book',
   detail:['AI 超市的产品形态与运转模式','赚钱逻辑与行业切入的判断方法','从设计到落地的执行步骤'], audience:'想切入 AI 服务市场的创业者、企业服务商'},
  {title:'企业 AI 化改造：你必须懂的十件事', category:'business', type:'站内全文', action:'开始阅读', description:'从钱路、销售、隐性知识、数据、智能体到组织治理，建立企业 AI 化的十个关键判断。', note:'站内全文 · 无需预约', cover:'book',
   detail:['企业 AI 化的钱路与投入产出的判断','隐性知识、数据与智能体的关系梳理','组织治理与安全合规的关键事项'], audience:'企业负责人、数字化转型决策者'},
  {title:'日更神器', category:'content', type:'站内工具', action:'打开工具', description:'填一句今天的素材，生成三条选题、一段文案、一条 60 秒口播和三条评论引导。', note:'站内直接用 · 无需登录', cover:'spark', url:'./tools/daily.html',
   detail:['从当日素材生成三条不同角度的选题','按平台适配文案长度与结构','60 秒口播脚本含时间轴'], audience:'内容创作者、个体创业者、短视频运营'},
  {title:'提示词工厂', category:'content', type:'站内工具', action:'打开工具', description:'把模糊需求拆成角色、背景、任务、约束、格式、自检六段，生成可直接复制的提示词。', note:'站内直接用 · 无需登录', cover:'spark', url:'./tools/prompt.html',
   detail:['六类场景：内容、客户、分析、方案、团队、助理','生成结构完整的提示词，复制即用','附三条加强句与常见误区'], audience:'经常搭建智能体、写提示词的人'},
  {title:'IP 内容生产工作台', category:'content', type:'站内全文', action:'开始阅读', description:'把内容生产拆成五个工位：素材池、加工、分发、承接、回收。一条流水线，一周七小时。', note:'站内全文 · 无需预约', cover:'doc',
   detail:['五个工位：素材池、加工、分发、承接、回收','一条素材的三种成品：观点、方法、案例','可执行的周流程与三个常见断点'], audience:'做个人 IP、知识付费的创业者'},
  {title:'用 AI 做 IP 的十二段提示词', category:'content', type:'站内全文', action:'开始阅读', description:'覆盖人设、定位、选题、文案、私域、公众号和销售等 IP 关键环节。', note:'站内全文 · 无需预约', cover:'book',
   detail:['人设与定位的提示词模板','选题、文案与公众号内容的生成方法','私域运营与销售环节的提示词应用'], audience:'做个人 IP、内容运营的人'},
  {title:'提示词大全', category:'content', type:'站内全文', action:'开始阅读', description:'围绕 IP 定位与内容生产整理的提示词资料，适合按场景直接查阅。', note:'站内全文 · 无需预约', cover:'book',
   detail:['按场景分类的提示词速查','IP 定位与内容生产的常用模板','可直接复用的提示词片段'], audience:'需要快速查用提示词的内容创作者'},
  {title:'关于 AI 主动成交的六件事', category:'business', type:'站内全文', action:'开始阅读', description:'从 AI 变现、需求创造与信任建立，重新理解"主动成交"的商业逻辑。', note:'站内全文 · 无需预约', cover:'doc',
   detail:['AI 变现的底层逻辑','如何主动创造客户需求','信任建立与成交转化的关系'], audience:'销售负责人、创业者'},
  {title:'香火模式', category:'business', type:'站内全文', action:'开始阅读', description:'先让客户低门槛体验价值，再决定是否深入合作的一套商业思路。', note:'站内全文 · 无需预约', cover:'doc',
   detail:['低门槛体验的设计思路','从体验到深度合作的转化路径','降低客户决策成本的方法'], audience:'做企业服务、咨询的创业者'},
  {title:'关于知识付费的六件事', category:'business', type:'站内全文', action:'开始阅读', description:'从用户改变、内容产品与商业关系出发，理解知识付费的底层逻辑。', note:'站内全文 · 无需预约', cover:'book',
   detail:['知识付费的本质是用户改变','内容产品的设计与交付逻辑','知识付费中的商业关系处理'], audience:'做课程、知识付费的人'},
  {title:'用 AI 赚钱的 6 条军规', category:'business', type:'站内全文', action:'开始阅读', description:'从赚钱规律、场景选择到组织落地，建立一套可执行的 AI 商业化判断框架。', note:'站内全文 · 无需预约', cover:'doc',
   detail:['AI 商业化的基本规律','场景选择的价值判断标准','从工具到组织落地的执行框架'], audience:'想用 AI 做商业变现的创业者'},
  {title:'帝王竞技场', category:'mindset', type:'站内全文', action:'开始阅读', description:'五个老板最常卡住的决策，每场配一段可复制的对练提示词，让 AI 当对手而不是参谋。', note:'站内全文 · 无需预约', cover:'orbit',
   detail:['五场决策对练：新业务、换人、涨价、接单、融资','每场附完整提示词，复制即用','过关标准与三个禁忌'], audience:'老板、创业者、管理层'},
  {title:'天道竞技场', category:'mindset', type:'站内全文', action:'开始阅读', description:'五个底层追问：护城河真假、规则变了怎么办、钱从谁口袋里来、离了你会怎样、十年后还在不在。', note:'站内全文 · 无需预约', cover:'orbit',
   detail:['五场经营追问，一周打一场','护城河真假的四条检验','从个体户到资产的三种状态'], audience:'经营者、企业决策者'},
  {title:'问道·太初之镜', category:'mindset', type:'站内全文', action:'开始阅读', description:'五面镜子，把平时绕过去的东西摆到桌面上。不替代心理咨询，只负责让你看见。', note:'站内全文 · 无需预约', cover:'orbit',
   detail:['五面镜子：怕什么、装什么、想要什么、回避什么、没有评价会怎样','每面附提示词与追问方向','明确边界：不替代心理咨询与医疗'], audience:'做自我探索、认知反思的人'},
  {title:'镜中观照智能体', category:'mindset', type:'站内全文', action:'开始阅读', description:'每周二十分钟，四步把这一周捋一遍：事实、情绪、模式、选择。', note:'站内全文 · 无需预约', cover:'orbit',
   detail:['四步周复盘：事实、情绪、模式、选择','三种常见惯性模式识别','每步附可直接复制的提示词'], audience:'希望每周梳理状态、看清惯性模式的人'}
];

const COVER_SVG = {
  doc:'<path d="M20 40l70-26 70 26-70 26-70-26Z" fill="#A78BFA"/><path d="M20 40v70l70 26V66L20 40Z" fill="#6D28D9"/><path d="M160 40v70l-70 26V66l70-26Z" fill="#4C1D95"/><path d="M45 63l48-18M45 78l36-13" stroke="#22D3EE" stroke-width="3" stroke-linecap="round"/><circle cx="125" cy="92" r="9" fill="#22D3EE"/>',
  book:'<path d="M30 45L130 20v105L30 150V45Z" fill="url(#g1)"/><path d="M140 24l30 8v104l-30-7V24Z" fill="#123863"/><path d="M30 150l100-25 40 11-100 25-40-11Z" fill="#C4B5FD"/><path d="M50 70l60-14M50 90l48-11M50 110l55-13" stroke="#22D3EE" stroke-width="3" stroke-linecap="round"/><defs><linearGradient id="g1" x1="30" y1="20" x2="130" y2="150" gradientUnits="userSpaceOnUse"><stop stop-color="#7C3AED"/><stop offset="1" stop-color="#312E81"/></linearGradient></defs>',
  spark:'<path d="M100 18l14 46 46 14-46 14-14 46-14-46-46-14 46-14 14-46Z" fill="#8B5CF6"/><circle cx="100" cy="78" r="10" fill="#22D3EE"/><circle cx="42" cy="40" r="4" fill="#22D3EE"/><circle cx="158" cy="120" r="5" fill="#A78BFA"/>',
  orbit:'<circle cx="100" cy="75" r="20" fill="#A78BFA"/><ellipse cx="100" cy="75" rx="66" ry="26" fill="none" stroke="#22D3EE" stroke-width="2" transform="rotate(-20 100 75)"/><ellipse cx="100" cy="75" rx="66" ry="26" fill="none" stroke="#8B5CF6" stroke-width="2" transform="rotate(40 100 75)"/><circle cx="158" cy="52" r="6" fill="#22D3EE"/><circle cx="46" cy="98" r="5" fill="#8B5CF6"/>'
};

function renderResources(){
  var grid=document.getElementById('resourceGrid');
  if(!grid) return;
  grid.innerHTML=RESOURCES.map(function(it,i){
    return '<article class="rcard" data-res="'+i+'" tabindex="0" role="button" aria-label="查看'+it.title+'详情">'+
      '<div class="rcard__cover"><svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+COVER_SVG[it.cover]+'</svg></div>'+
      '<div class="rcard__body"><span class="rcard__type">'+it.type+'</span>'+
      '<span class="rcard__idx">'+String(i+1).padStart(2,'0')+' / 16</span>'+
      '<h3 class="rcard__title">'+it.title+'</h3>'+
      '<p class="rcard__desc">'+it.description+'</p>'+
      '<p class="rcard__note">'+it.note+'</p>'+
      '<div class="rcard__btn"><span>'+it.action+'</span><b>'+((it.url||it.action==='开始阅读')?'→':'↗')+'</b></div></div></article>';
  }).join('');
  grid.querySelectorAll('.rcard').forEach(function(card){
    card.addEventListener('click',function(){ openRes(parseInt(card.dataset.res,10)); });
    card.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();openRes(parseInt(card.dataset.res,10));} });
  });
}

function openRes(i){ var it=RESOURCES[i]; window.location.href=(it&&it.url)?it.url:'./r/'+String(i+1).padStart(2,'0')+'.html'; }
function closeRes(){
  var dlg=document.getElementById('resDialog');
  if(!dlg) return;
  dlg.hidden=true;
  document.body.style.overflow='';
}
renderResources();
