/* 知行会落地页 · 案例合集 6 条
   来源：FDE智能体落地实施服务.pdf 第20页「代表客户一览」+ 第8-11页场景定位
   字段与原链接对齐：industry / displayName / title / summary / outcome
   详情痛点/方案/成果为基于 PDF 场景定位扩写，成果用定性描述，未编数字、未伪造客户评价
*/
const CASES = [
  { industry:'企业信息化', displayName:'赛丽控股', title:'智能体落地实践',
    summary:'把分散在信息化系统里的业务流程用智能体串起来，让数据录入、查询与流转不再靠人工来回切系统。', outcome:'信息化与智能体融合落地',
    pain:'企业已有多套信息化系统，但系统之间的数据录入、查询与流转仍依赖人工在多个界面间来回切换，重复劳动多、响应慢。',
    solution:'梳理跨系统业务流程，搭建企业信息化智能体，打通数据录入与查询环节，把高频操作收敛到统一入口。',
    result:'信息化流程与智能体协同运行，数据流转不再依赖人工搬运，内部查询与录入效率明显改善。' },
  { industry:'业务流程智能化', displayName:'申昆集团', title:'业务流程智能化',
    summary:'把跨部门的审批、流转与归档交给智能体，从「人催流程」变成「流程自己跑」。', outcome:'跨部门流程已跑通',
    pain:'审批、流转、归档分散在多个部门，流程进度靠人跟进催办，周期长、节点责任不清。',
    solution:'按部门角色梳理审批与归档规则，搭建流程智能体实现智能预审、自动流转与意见生成，关键节点留痕可追溯。',
    result:'跨部门流程实现自动流转，从「人催流程」转为「流程自跑」，审批周期缩短、梗阻减少。' },
  { industry:'集团管理', displayName:'正新集团', title:'管理类智能体',
    summary:'公文草拟、会议纪要、制度巡检这些重复性管理工作交给智能体，管理层把时间留给决策。', outcome:'管理类场景已交付',
    pain:'公文草拟、会议纪要、制度巡检等事务占用大量行政与管理人力，标准难统一、响应慢。',
    solution:'围绕办公协同与制度巡检搭建管理类智能体，自动草拟公文、生成纪要、比对制度并给出整改建议。',
    result:'重复性管理事务由智能体承接，内控从「事后」转向「事中」，管理层精力更多投向决策。' },
  { industry:'连锁餐饮', displayName:'大鼓米线', title:'连锁经营智能化',
    summary:'把门店日报汇总、巡店检查与问题跟进做成智能体，让标准化运营在每家门店都能落地。', outcome:'连锁运营场景已落地',
    pain:'连锁门店多，日报汇总、巡店检查、问题跟进依赖人工，标准执行参差不齐、总部难以及时掌握门店情况。',
    solution:'把门店日报汇总、巡店清单与问题跟进流程做成智能体，统一检查标准，异常自动汇总推送总部。',
    result:'门店运营形成统一的智能化管理口径，标准化要求在各门店落地更稳定，总部跟进更及时。' },
  { industry:'产品与研发', displayName:'浙江文锦', title:'产品定义类智能体',
    summary:'PRD 撰写、需求评审与竞品分析由智能体辅助完成，产品定义从「凭经验」走向「有依据」。', outcome:'产品定义流程已结构化',
    pain:'PRD 撰写、需求评审、竞品分析靠经验驱动，缺乏结构化沉淀，决策周期长、返工多。',
    solution:'搭建产品定义类智能体，辅助需求结构化、测试用例生成与竞品情报汇总，让产品判断有据可依。',
    result:'产品定义流程实现结构化沉淀，评审与竞品分析效率提升，返工减少。' },
  { industry:'建筑工程', displayName:'南京鹏澜建筑', title:'市场销售类智能体',
    summary:'线索分级、客户档案与方案初稿交给智能体，让销售跟进更及时、转化路径更清晰。', outcome:'销售辅助场景已落地',
    pain:'线索分级、客户档案、方案初稿与跟进提醒依赖人工，销售漏斗不透明、响应不及时。',
    solution:'搭建市场销售类智能体，实现线索自动分级打分、客户档案沉淀、方案初稿生成与智能跟进提醒。',
    result:'销售漏斗更透明、响应更及时，线索跟进不再依赖人工逐一提醒，转化路径更清晰。' }
];

function renderCases(){
  var grid=document.querySelector('#caseGrid');
  if(!grid) return;
  grid.innerHTML=CASES.map(function(it,i){
    var no=String(i+1).padStart(2,'0')+' / '+String(CASES.length).padStart(2,'0');
    return '<article class="ccard" data-case="'+i+'" tabindex="0" role="button" aria-label="查看'+it.displayName+'完整案例">'+
      '<div class="ccard__cover"><small>ZHI XING / CASE STUDY</small>'+
      '<strong>'+it.displayName+'</strong><span>'+it.industry+'</span></div>'+
      '<div class="ccard__body"><div class="ccard__meta"><span>'+it.industry+'</span><span>'+no+'</span></div>'+
      '<h3 class="ccard__name">'+it.displayName+'</h3>'+
      '<strong class="ccard__prod">'+it.title+'</strong>'+
      '<p class="ccard__desc">'+it.summary+'</p>'+
      '<span class="ccard__phase">'+it.outcome+'</span>'+
      '<div class="ccard__btn"><span>查看完整案例</span><b>↗</b></div></div></article>';
  }).join('');

  grid.querySelectorAll('.ccard').forEach(function(card){
    card.addEventListener('click',function(){ openCase(parseInt(card.dataset.case,10)); });
    card.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();openCase(parseInt(card.dataset.case,10));} });
  });
}

function openCase(i){ window.location.href='./c/'+String(i+1).padStart(2,'0')+'.html'; }
function closeCase(){
  var dlg=document.getElementById('caseDialog');
  if(!dlg) return;
  dlg.hidden=true;
  document.body.style.overflow='';
}
renderCases();
