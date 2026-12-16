const asset=key=>'assets/'+key+'.webp?v=20261216b';
const cases=[
{title:"拾客 · 客户记忆助手",file:"return",type:1,shot:"memory",problem:"客户问“上次那件还有吗？”时，店员在会话旁就能查到款式、尺码和购买偏好。",input:"店员打开林小满的会话，右侧同步显示她的档案。上次买的款式、颜色和尺码放在一起。",flow:"她买过奶油白 M 码开衫，还提过怕面料扎。助手把这些线索带进回复草稿，店员可以直接改。",check:"如果买过好几件，先和顾客确认款式。缺货时可以记下一条到货提醒，回复由店员决定。",note:"客户档案随会话切换，店员确认款式后再回复。"},
{title:"工业阀门智能报价台",file:"prices",type:2,shot:"quote",problem:"批量匹配询价清单与价格库，标出疑似误读的型号，避免错价进入报价单。",input:"同一份询价可能是微信文字、Excel 或截图。把型号、口径、材质和数量整理成明细，供销售核对。",flow:"按规格查询价格库，再按加价比例计算单价和小计。图中有 9 行询价，其中 8 行已计价，另 1 行留待复核。",check:"第 231 行的型号里，字母 F 可能被读成了数字 8。这一行留空，销售对照原图纠正后再出报价单。",note:"按已确认的规格计价，待复核行不计入小计。"},
{title:"工程图纸参数更新",file:"drawing",type:2,problem:"按报价明细关联图纸模板，逐项对照参数与零件材质，复核后导出 PDF。",input:"选中报价单上的产品，用系列、规格和版本号关联已审核的图纸模板。",flow:"保留图形，只更新模板里约定的口径、压力、零件材质等字段。改动前后并排列出，方便逐项核查。",check:"找不到唯一模板、缺参数或涉及结构变化时转给技术员。参数核对通过，再导出随报价发送的 PDF。",note:"图纸版本与材质变动并列显示，方便技术员逐项核对。"},
{title:"微信散单整理台",file:"list",type:3,problem:"合并多次追加与修改的订货消息，自动标记漏填的尺码，生成待确认订单。",input:"店员粘贴同一个客户的几条消息。比如“杏色 M 码要两件”“再加一件黑的”。",flow:"按款式、颜色和尺码合成待确认订单，保留每一项对应的原话。后面又改数量时，标出变动。",check:"黑色那件没说尺码，单独提示追问。客户确认最终明细后，才生成给仓库的拣货清单。",note:"保留每次改单的原话，补齐尺码后再确认订单。"},
{title:"销售语音跟进台",file:"voice",type:1,problem:"从拜访录音中整理回访时间与待办事项，点击任务可定位到原始语音。",input:"销售录一段拜访小结，比如“样品已经寄了，周五问问试用情况，再把报价单补给他”。",flow:"把已办事项和接下来要做的事分开，生成一份能改的回访清单，旁边保留原话。",check:"销售选定客户，确认“周五”具体是哪天，再把提醒放进日程。下次联系时能翻到上次的约定。",note:"从跟进任务回看录音中的对应时间点。"},
{title:"采购询价比价台",file:"compare",type:3,problem:"统一整箱和单件报价，算清含运费的到货成本，条件不全的报价暂不排名。",input:"把几家供应商的报价按商品规格排在一起，保留单位、包装数量、运费和交期等信息。",flow:"在采购数量相同、税费口径一致的条件下，换算到每件的到货成本。点开单价就能看原始报价和计算过程。",check:"没填运费的先标出来，不当成包邮。采购员补齐条件，再结合起订量和到货时间决定向谁下单。",note:"按同一采购数量折算，缺少运费的供应商暂不排名。"}
];
cases.unshift(cases.splice(1,1)[0]);
const tones=["#2352ac","#166962","#335885","#855436","#564a9b","#216378"];
const $=s=>document.querySelector(s),cats=['全部','销售跟进','报价出图','订单采购'],icon=$('.arr').outerHTML;
const status=c=>c.shot?'产品原型':'方案设计';
let selected=0,current=0;
$('.tabs').innerHTML=cats.map((c,i)=>'<button data-tab="'+i+'">'+c+'</button>').join('');
function filter(t){
selected=t;
document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.tab)===t));
$('.grid').innerHTML=cases.map((c,i)=>!t||c.type===t?'<button class="card" data-case="'+i+'"><span class="coverbox" style="--tone:'+tones[i]+'"><img alt="" class="cover" src="'+asset(c.file)+'"></span><div class="cardbody"><h3>'+c.title+'<span class="arrow">'+icon+'</span></h3><p>'+c.problem+'</p><span class="stage '+(c.shot?'live':'')+'"><i></i>'+status(c)+'　/　'+cats[c.type]+'</span></div></button>':'').join('');
$('.count').textContent='[ '+String($('.grid').children.length).padStart(2,'0')+' ]';
}
function show(i){
current=i;const c=cases[i],d=$('#detail');
$('#category').textContent=cats[c.type]+'　/　'+status(c);
const buttons=c.shot?'<button data-screen="0" aria-pressed="true">工作台设计</button><button data-screen="1" aria-pressed="false">原型截图</button>':'<strong>工作台设计</strong>';
d.querySelector('article').innerHTML='<div class="displaycase"><div class="preview"><div class="shots">'+buttons+'</div><button class="shot" aria-label="放大工作台界面" data-zoom><img alt="'+c.title+'工作台" src="'+asset(c.file)+'"><span>放大查看 ⤢</span></button><div class="note">'+c.note+'</div></div><div class="story"><h2 id="project">'+c.title+'</h2><p>'+c.problem+'</p><div class="steps">'+[c.input,c.flow,c.check].map((v,k)=>'<div class="step"><strong>'+['业务输入','处理逻辑','人工复核'][k]+'</strong><p>'+v+'</p></div>').join('')+'</div><div class="bottom"><button class="btn" data-contact>咨询类似项目 '+icon+'</button><button class="next">下一项 →</button></div></div></div>';
if(!d.open)d.showModal();d.scrollTop=0;d.querySelector('.close').focus({preventScroll:true});
}
document.addEventListener('click',e=>{
let b=e.target.closest('button');
if(!b)return;
if(b.hasAttribute('data-tab'))filter(+b.dataset.tab);
if(b.hasAttribute('data-case'))show(+b.dataset.case);
if(b.classList.contains('close'))b.closest('dialog').close();
if(b.classList.contains('next')){let n=current;do{n=(n+1)%cases.length}while(selected&&cases[n].type!==selected);show(n)}
if(b.hasAttribute('data-screen')){
const c=cases[current];$('#detail .shot img').src=asset(b.dataset.screen==='1'?c.shot:c.file);
document.querySelectorAll('[data-screen]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
}
if(b.hasAttribute('data-zoom')){$('#zoomTitle').textContent=cases[current].title+'　/　'+status(cases[current]);$('#zoom img').src=$('#detail .shot img').src;$('#zoom').showModal();$('#zoom div+div').scrollLeft=0;$('#zoom div+div').scrollTop=0;$('#zoom').scrollTop=0}
if(b.hasAttribute('data-contact')){$('#copy').textContent='复制微信号';$('.msg').textContent=$('#detail').open?'添加时可以备注“我看了'+cases[current].title+'，我们也有个类似的问题……”':'可备注您的行业与需求，初次沟通无需发送客户资料。';$('#hello').showModal()}
});
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
$('#copy').onclick=async()=>{let node=$('.copy strong'),ok=false;try{await navigator.clipboard.writeText(node.textContent);ok=true}catch{let r=document.createRange();r.selectNodeContents(node);let s=getSelection();s.removeAllRanges();s.addRange(r);try{ok=document.execCommand('copy')}catch{}}
$('#copy').textContent=ok?'已复制 ✓':'手动复制';$('.msg').textContent=ok?'微信号已复制，去微信「添加朋友」里粘贴即可。':'请选中上方微信号，长按或按复制快捷键。'};
filter(0);
function menu(isOpen){
  $('.menu').setAttribute('aria-expanded',String(isOpen));
  $('#nav').classList.toggle('open',isOpen);
}
document.addEventListener('click',e=>menu(!!e.target.closest('.menu')&&!$('#nav').classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 const v=$('.visual img');
 $('.splash').addEventListener('pointermove',e=>{let r=e.currentTarget.getBoundingClientRect();v.style.transform='translate('+((e.clientX/r.width-.5)*26)+'px,'+(((e.clientY-r.top)/r.height-.5)*16)+'px) rotate('+((e.clientX/r.width-.5)*4)+'deg)'});
 $('.splash').addEventListener('pointerleave',()=>v.style.transform='none');
}