/* Papelada: search, guides, route, checklists and assistant. Page layouts are in design.js. */
{
const G=window.GUIDES||[];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let L=store.get('papelada-lang',(navigator.language||'pt').toLowerCase().startsWith('en')?'en':'pt');
if(L!='pt'&&L!='en')L='pt';

const T={
pt:{title:"A papelada em Portugal, passo a passo",h1:"A papelada portuguesa, um balcão de cada vez",
lede:"Cartão de Cidadão, casamento, divórcio, heranças, reforma, comprar casa, carro, impostos, autorização de residência. Cada guia diz que documentos levar, onde ir, quanto custa e o que acontece ao balcão.",
search:"Procurar um serviço",ph:"Ex.: divórcio, passaporte, IRS, carro",
facts:[["guias",""],["€0","para registar um bebé"],["1","número para tudo: o NIF"]],
cats:{arrive:"Chegar a Portugal",identity:"Identificação e documentos",family:"Família",work:"Trabalho, impostos e apoios",home:"Casa",car:"Carro e condução"},
none:"Nada encontrado. Tente outra palavra.",near:"Não encontrámos exatamente isso. Talvez procure um destes:",
routeH:"Acabou de chegar? O seu percurso, por ordem",routeP:"Cada passo precisa de papéis do anterior. Diga-nos a sua situação e mostramos só os passos que se aplicam.",
who:"Nacionalidade",non:"País fora da UE",eu:"País da UE, EEE ou Suíça",work:"Situação profissional",employed:"Trabalhador por conta de outrem",freelance:"Trabalhador independente (recibos verdes)",company:"Gerente ou sócio de empresa",retired:"Reformado ou com rendimentos próprios",drive:"Vou conduzir em Portugal",car:"Vou trazer o meu carro",
dlH:"Prazos que, se falhar, custam dinheiro",
back:"← Todos os guias",official:"Página oficial ↗",cost:"Custo",where:"Onde",time:"Prazo / duração",whoN:"Para quem",bring:"O que levar",ready:"prontos",copies:"Leve originais e uma fotocópia de cada. Documentos estrangeiros costumam precisar de apostila e tradução certificada.",
how:"O que acontece, passo a passo",sayH:"O que dizer ao balcão",online:"Pode tratar online?",tips:"Informações úteis",source:"Fonte",checked:"Verificado em dezembro de 2026.",
check:"Atenção: confirme este valor na página oficial antes de ir.",okNote:"Valores confirmados em fontes oficiais.",related:"Também pode precisar de",
glH:"As palavras que vai ouvir ao balcão",
gl:[["Senha","O papel numerado que tira na máquina à entrada. Cada letra corresponde a um serviço: escolha o certo, ou terá de esperar duas vezes."],["Marcação","Um agendamento. Muitos serviços só têm algumas vagas por dia para quem vai sem marcação."],["Finanças","A Autoridade Tributária. Online: Portal das Finanças."],["Loja do Cidadão","Vários serviços num só sítio: Finanças, Segurança Social, IMT, Registos e outros."],["Espaço Cidadão","Balcão mais pequeno, muitas vezes na junta ou câmara, que trata pedidos simples."],["Conservatória","Registo civil, predial, automóvel ou comercial (IRN): casamentos, divórcios, heranças, Cartão de Cidadão."],["Chave Móvel Digital","Autenticação pelo telemóvel para entrar em quase todos os portais do Estado."],["Comprovativo","Prova ou recibo. Peça sempre um e guarde o PDF: o próximo serviço vai pedi-lo."]],
foot:"<p><strong>Leia primeiro.</strong> Este é um guia independente, não é uma fonte oficial nem aconselhamento jurídico. Taxas e procedimentos mudam com frequência e cada balcão aplica as regras à sua maneira. Cada guia tem ligação à página oficial: confirme lá antes de ir. Valores verificados em dezembro de 2026; os assinalados a amarelo vêm de fontes secundárias.</p><p>As suas listas de documentos ficam guardadas apenas neste navegador.</p>",
words:"Glossário",order:"O seu percurso",
whereQ:"Onde obter?",askDoc:"Perguntar ao assistente",seeGuide:"Ver o guia →",officialShort:"Página oficial ↗",askQ:"Onde obtenho este documento: \"{d}\"? (guia: {g})",
fab:"Perguntar ao assistente",chatH:"Assistente Papelada",send:"Enviar",chatPh:"Ex.: onde arranjo o requerimento de divórcio?",
chatNote:"O assistente responde com a informação deste site. Não é aconselhamento jurídico: confirme sempre na página oficial.",
hello:"Olá! Escreva o documento ou o assunto (ex.: requerimento de divórcio, certidão de nascimento, carta de condução) e digo-lhe onde o obter e que guia ler.",
sugg:["Onde arranjo o requerimento de divórcio?","Como peço uma certidão de nascimento?","Onde se faz a apostila de um documento?"],
alsoSee:"Guias relacionados:",seeGuides:"Veja o guia completo:",noAns:"Não encontrei uma resposta direta. Tente com outras palavras, ou veja estes guias:"},
en:{title:"Portugal paperwork, step by step",h1:"Portugal's paperwork, one counter at a time",
lede:"Citizen card, marriage, divorce, inheritance, pension, buying a home, cars, taxes, residence permits. Each guide tells you which documents to bring, where to go, what it costs and what happens at the desk.",
search:"Find a service",ph:"e.g. divorce, passport, tax return, car",
facts:[["guides",""],["€0","to register a baby"],["1","number for everything: your NIF"]],
cats:{arrive:"Arriving in Portugal",identity:"ID and documents",family:"Family",work:"Work, taxes and benefits",home:"Home",car:"Cars and driving"},
none:"Nothing found. Try another word.",near:"No exact match. Did you mean one of these?",
routeH:"Just arrived? Your route, in order",routeP:"Each step needs papers from the one before. Tell us your situation and the list keeps only the steps that apply to you.",
who:"Nationality",non:"Non-EU country",eu:"EU, EEA or Switzerland",work:"Work situation",employed:"Employee",freelance:"Self-employed (freelance)",company:"Company owner or director",retired:"Retired or living on own income",drive:"I'll drive here",car:"I'm bringing a car",
dlH:"Deadlines that cost money if you miss them",
back:"← All guides",official:"Official page ↗",cost:"Cost",where:"Where",time:"Deadline / time",whoN:"Who needs it",bring:"What to bring",ready:"ready",copies:"Bring originals and one photocopy of each. Foreign documents usually need an apostille and a certified translation.",
how:"What happens, step by step",sayH:"Say at the counter",online:"Can you do it online?",tips:"Good to know",source:"Source",checked:"Checked December 2026.",
check:"Heads up: confirm this figure on the official page before you go.",okNote:"Figures confirmed against official sources.",related:"You may also need",
glH:"The words you'll hear at the counter",
gl:[["Senha","The numbered ticket from the machine at the door. Each letter is a different service: pick the right one, or you'll queue twice."],["Marcação","An appointment. Many offices keep only a few slots a day for walk-ins."],["Finanças","The tax office. Online: Portal das Finanças."],["Loja do Cidadão","A citizen shop with several agencies under one roof: tax, social security, IMT, registries and more."],["Espaço Cidadão","A smaller desk, often in a parish or town hall, for simple requests."],["Conservatória","A civil, land, car or business registry (IRN): marriages, divorces, inheritance, ID cards."],["Chave Móvel Digital","Mobile sign-in that opens almost every government portal."],["Comprovativo","Proof or receipt. Always ask for one and keep the PDF; the next office will want it."]],
foot:"<p><strong>Read this first.</strong> This is an independent guide, not an official source and not legal advice. Fees and procedures change often in Portugal, and local offices apply rules differently. Every guide links to the official page; check it before you go. Figures checked in December 2026; those flagged in yellow come from secondary sources.</p><p>Your ticked checklists are saved in this browser only.</p>",
words:"Glossary",order:"Your route",
whereQ:"Where do I get this?",askDoc:"Ask the assistant",seeGuide:"See the guide →",officialShort:"Official page ↗",askQ:"Where do I get this document: \"{d}\"? (guide: {g})",
fab:"Ask the assistant",chatH:"Papelada assistant",send:"Send",chatPh:"e.g. where do I get the divorce request form?",
chatNote:"The assistant answers from this site's information. It isn't legal advice: always check the official page.",
hello:"Hi! Type the document or topic (e.g. divorce request, birth certificate, driving licence) and I'll tell you where to get it and which guide to read.",
sugg:["Where do I get the divorce request form?","How do I order a birth certificate?","Where do I get a document apostilled?"],
alsoSee:"Related guides:",seeGuides:"See the full guide:",noAns:"I couldn't find a direct answer. Try other words, or see these guides:"}};
const t=k=>T[L][k];

const CATS=["identity","family","work","home","car","arrive"];
const ORDER=["nif","bank","rent","niss","address","eu-residence","permit","health","driving","car-import","business","ifici","irs","permanent","citizenship"];
const RULE={"eu-residence":p=>p.who=="eu",permit:p=>p.who=="non",niss:p=>p.work!="retired",business:p=>p.work=="freelance"||p.work=="company","car-import":p=>p.car,ifici:p=>p.work!="retired",driving:p=>p.drive};
const DEAD=[
["birth",{pt:["Registar um bebé","Até 20 dias após o nascimento"],en:["Register a baby","Within 20 days of birth"]}],
["unemployment",{pt:["Pedir subsídio de desemprego","Até 90 dias após ficar sem trabalho"],en:["Claim unemployment benefit","Within 90 days of losing your job"]}],
["parental",{pt:["Pedir subsídio parental","Até 6 meses após o nascimento"],en:["Claim parental benefit","Within 6 months of the birth"]}],
["inheritance",{pt:["Participar a herança às Finanças","Até ao fim do 3.º mês após o óbito"],en:["Report an inheritance to Finanças","By the end of the 3rd month after death"]}],
["used-car",{pt:["Registar um carro comprado","Até 60 dias após a compra"],en:["Register a car you bought","Within 60 days of buying"]}],
["irs",{pt:["Entregar o IRS","1 de abril a 30 de junho"],en:["File your tax return","1 April to 30 June"]}],
["rent",{pt:["Registar o contrato de arrendamento","Até ao fim do mês seguinte ao início"],en:["Lease registered by the landlord","By the end of the month after it starts"]}],
["eu-residence",{pt:["Registo de cidadão da UE","30 dias após os primeiros 3 meses"],en:["Register as an EU resident","30 days after your first 3 months"]}],
["driving",{pt:["Trocar carta estrangeira","Até 185 dias após fixar residência"],en:["Exchange a foreign licence","Within 185 days of becoming resident"]}]];

let P=Object.assign({who:"non",work:"employed",car:false,drive:true},store.get('papelada-path',{}));
let ticks=store.get('papelada-docs',{});
let q="";
const app=document.getElementById('app'),nav=document.getElementById('navlinks');
const byId=id=>G.find(g=>g.id==id);
const C=g=>g[L];


const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
// Typo-tolerant search: each query word may match a word in the guide exactly, by prefix, or within a few letters (edit distance).
const lev=(a,b)=>{if(a==b)return 0;let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:1));p=c}return p[b.length]};
const STOP=new Set(["de","da","do","das","dos","a","o","e","um","uma","the","a","an","of","to","my","meu","minha","para","como","how","i","eu","get","pedir"]);
const words=s=>norm(s).replace(/[^a-z0-9€ ]+/g,' ').split(/\s+/).filter(Boolean);
const strong=g=>g._s||(g._s=[...new Set(words([g.pt.title,g.pt.nav,g.en.title,g.en.nav,g.name,(g.k||[]).join(' ')].join(' ')))]);
const toks=g=>g._t||(g._t=[...new Set([...strong(g),...words([g.pt.lede,g.en.lede].join(' '))])]);
const wordScore=(w,ts)=>{let best=0;const tol=w.length<=3?0:w.length<=5?1:w.length<=8?2:3;
  for(const t of ts){if(t==w)return 3;if(t.startsWith(w)||(w.length>=4&&t.includes(w))){best=Math.max(best,2.5);continue}
    if(tol){const d=Math.min(lev(w,t),t.length>w.length?lev(w,t.slice(0,w.length)):9);if(d<=tol)best=Math.max(best,2-d/(tol+1))}}
  return best};
const score=(g,qq=q,stop=STOP)=>{const ws=words(qq).filter(w=>!stop.has(w));if(!ws.length)return 1;const ts=toks(g),ss=strong(g);let s=0,hit=0;for(const w of ws){const v=Math.max(wordScore(w,ss)*1.6,wordScore(w,ts));if(v>0)hit++;s+=v}return hit?s*(hit/ws.length):0};
let SC=null;
const match=g=>!q.trim()||(SC.get(g.id)||0)>=SC.cut;
const rank=()=>{if(!q.trim()){SC=null;return}SC=new Map(G.map(g=>[g.id,score(g)]));const top=Math.max(0,...SC.values());SC.cut=top>0?Math.max(top*.45,.5):Infinity};
const W=window.WHERE||[];
function whereHtml(d,title,cur){
  const h=W.find(w=>w.re.test(norm(d))),ask=`<button type="button" class="pp-askdoc" data-q="${esc(t('askQ').replace('{d}',d).replace('{g}',title))}">${esc(t('askDoc'))}</button>`;
  if(!h)return `<div class="pp-where">${ask}</div>`;
  const link=h.link&&h.link!='#'+cur?(h.link[0]=='#'?`<a href="${esc(h.link)}">${esc(t('seeGuide'))}</a>`:`<a href="${esc(h.link)}">${esc(t('officialShort'))}</a>`):'';
  return `<details class="gk-details pp-where"><summary><span>${esc(t('whereQ'))}</span></summary><div class="gk-details__text"><p>${esc(h[L])}</p>${link} ${ask}</div></details>`;
}
/* ---------- new page parts, shared by both designs ---------- */
const X={
pt:{indep:"Guia independente. Não é um site oficial do Estado.",common:"Tarefas comuns",guides:"Guias",route:"Percurso",dl:"Prazos",gloss:"Glossário",ask:"Assistente",subj:"Escolha por assunto",all:n=>`Ver os ${n} guias`,count:n=>`${n} guias`,more:n=>`Mostrar os ${n} passos`,less:"Mostrar menos",start:"Comece aqui",next:"A seguir no seu percurso",also:"Também pode precisar de",results:"Resultados",others:"Outros assuntos",machine:"Escolha o assunto",first:"Primeiro passo",stops:["Antes de ir","No balcão","Depois"],skip:"Saltar para o conteúdo",home:"Início",clear:"Limpar pesquisa"},
en:{indep:"Independent guide. Not an official government website.",common:"Common tasks",guides:"Guides",route:"Your route",dl:"Deadlines",gloss:"Glossary",ask:"Assistant",subj:"Choose by subject",all:n=>`See all ${n} guides`,count:n=>`${n} guides`,more:n=>`Show all ${n} steps`,less:"Show fewer",start:"Start here",next:"Next on your route",also:"You may also need",results:"Results",others:"Other subjects",machine:"Choose a subject",first:"First step",stops:["Before you go","At the counter","Afterwards"],skip:"Skip to content",home:"Home",clear:"Clear search"}};
const x=k=>X[L][k];
const COMMON=["cc","nif","irs","birth","used-car","divorce"];
const svg=p=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON={
arrive:svg('<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M8 8v12M16 8v12"/>'),
identity:svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.8 16c.5-1.5 1.5-2.200 2.700-2.200s2.200.7 2.700 2.200M14 10h4M14 14h4"/>'),
family:svg('<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.300"/><path d="M2.500 20c0-4 2.200-7 5.500-7s5.500 3 5.500 7M15 14.300c3.500-1 6.500 1.500 6.500 5.700"/>'),
work:svg('<path d="M6 3h12v18l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500L6 21zM9.500 8h5M9.500 12h5M9.500 16h2.500"/>'),
home:svg('<path d="M3 11.500 12 4l9 7.500M5.500 9.500V20h13V9.500M10 20v-6h4v6"/>'),
car:svg('<path d="M4 16v-4l2-5.500h12l2 5.500v4zM4 12h16M6 16v2.500M18 16v2.500M7.500 14h.01M16.500 14h.01"/>')};
const EURO=svg('<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500a4.500 4.500 0 1 0 0 7M7 11h6M7 13.500h5"/>'),CLOCK=svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>');
const labels=c=>`<span class="labels"><span class="lab">${EURO}<span class="vh">${esc(t('cost'))}: </span>${esc(c.cost)}</span><span class="lab">${CLOCK}<span class="vh">${esc(t('time'))}: </span>${esc(c.time)}</span></span>`;
const card=g=>`<li class="gcard"><a href="#${g.id}">${esc(C(g).title)}</a><span class="ptname" lang="pt">${esc(g.name)}</span>${labels(C(g))}</li>`;
const inCat=k=>G.filter(g=>g.cat==k);
const routeIds=()=>ORDER.filter(id=>byId(id)&&(!RULE[id]||RULE[id](P)));
let openRoute=false;
const search=()=>`<form class="search" role="search" id="qf"><label for="q">${esc(t('search'))}</label><div class="search__row"><input id="q" type="search" autocomplete="off" placeholder="${esc(t('ph'))}" value="${esc(q)}"><button type="submit">${svg('<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>')}<span class="vh">${esc(t('search'))}</span></button></div></form>`;
function resultsHtml(){
  rank();
  if(!q.trim())return '';
  let msg='',list;
  if(SC.cut==Infinity){msg=`<p>${esc(t('near'))}</p>`;list=G.map(g=>[g,Math.min(...words(q).map(w=>Math.min(...toks(g).map(k=>lev(w,k)))))]).sort((a,b)=>a[1]-b[1]).slice(0,4).map(v=>v[0])}
  else list=G.filter(match).sort((a,b)=>SC.get(b.id)-SC.get(a.id));
  return `<h2>${esc(x('results'))}</h2>${msg}<ul class="gcards">${list.map(card).join('')}</ul><button type="button" class="linkbtn" id="clear">${esc(x('clear'))}</button>`;
}
const radios=(name,opts,val)=>`<div class="opts">${opts.map(([v,l])=>`<label class="opt"><input type="radio" name="${name}" value="${v}" ${v==val?'checked':''}><span>${esc(l)}</span></label>`).join('')}</div>`;
const picker=()=>`<form class="picker" id="picker"><fieldset><legend>${esc(t('who'))}</legend>${radios('who',[["non",t('non')],["eu",t('eu')]],P.who)}</fieldset>
<fieldset><legend>${esc(t('work'))}</legend>${radios('work',["employed","freelance","company","retired"].map(v=>[v,t(v)]),P.work)}</fieldset>
<div class="opts"><label class="opt"><input type="checkbox" name="drive" ${P.drive?'checked':''}><span>${esc(t('drive'))}</span></label><label class="opt"><input type="checkbox" name="car" ${P.car?'checked':''}><span>${esc(t('car'))}</span></label></div></form>`;
function routeHtml(){
  const ids=routeIds(),lim=innerWidth<760?5:8,show=openRoute?ids:ids.slice(0,lim);
  return `<ol class="route">${show.map((id,i)=>{const c=C(byId(id));return `<li class="rstep"><span class="rnum" aria-hidden="true">${i+1}</span><span class="rtxt"><a href="#${id}">${esc(c.nav)}</a><span>${c.when?esc(c.when):''}</span></span><b class="rcost">${esc(c.cost)}</b></li>`}).join('')}</ol>${ids.length>lim?`<button type="button" class="btn btn--alt" id="moreroute" aria-expanded="${openRoute}">${esc(openRoute?x('less'):x('more')(ids.length))}</button>`:''}`;
}
const deadlines=()=>`<ul class="dead">${DEAD.filter(d=>byId(d[0])).map(d=>`<li><a href="#${d[0]}">${esc(d[1][L][0])}</a><span>${esc(d[1][L][1])}</span></li>`).join('')}</ul>`;
const catCard=(k,i)=>{const l=inCat(k);return `<article class="cat"><h3>${ICON[k]}<a href="#cat-${k}">${esc(t('cats')[k])}</a></h3><ul>${l.slice(0,3).map(g=>`<li><a href="#${g.id}">${esc(C(g).nav)}</a><span>${esc(C(g).cost)}</span></li>`).join('')}</ul>${l.length>3?`<a class="more" href="#cat-${k}">${esc(x('all')(l.length))} →</a>`:''}</article>`};
const cats=()=>`<div class="cats">${CATS.map(catCard).join('')}</div>`;
const quick=()=>COMMON.map(byId).filter(Boolean);
/* guide parts */
const facts=(c)=>[['cost',c.cost,c.costNote],['where',c.office],['time',c.time],['whoN',c.who]].map(f=>`<div class="fact fact--${f[0]}"><dt>${esc(t(f[0]))}</dt><dd>${esc(f[1])}${f[2]?`<small>${esc(f[2])}</small>`:''}</dd></div>`).join('');
const warn=c=>c.chk?`<p class="warn"><strong>${esc(t('check'))}</strong> ${esc(c.chk)}</p>`:`<p class="oknote">${esc(t('okNote'))}</p>`;
const official=g=>`<a class="btn" href="${esc(g.src[1])}">${esc(t('official'))}</a>`;
const docs=(g,c)=>`<div class="prog"><span id="prog"></span><i><b id="bar"></b></i></div><ul class="docs">${c.docs.map((d,i)=>`<li><input type="checkbox" id="d-${g.id}-${i}" data-i="${i}" ${(ticks[g.id]||[]).includes(i)?'checked':''}><label for="d-${g.id}-${i}">${esc(d)}</label>${whereHtml(d,c.title,g.id)}</li>`).join('')}</ul><p class="copies">${esc(t('copies'))}</p>`;
const steps=c=>`<ol class="steps">${c.steps.map((s,i)=>`<li><span class="snum" aria-hidden="true">${i+1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join('')}</ol>`;
const say=g=>`<figure class="say"><figcaption>${esc(t('sayH'))}</figcaption><blockquote lang="pt">“${esc(g.say)}”</blockquote></figure>`;
const online=c=>`<h2>${esc(t('online'))}</h2><p>${esc(c.online)}</p>`;
const tips=c=>`<h2>${esc(t('tips'))}</h2><ul class="tips">${c.tips.map(v=>`<li>${esc(v)}</li>`).join('')}</ul>`;
const source=g=>`<p class="src">${esc(t('source'))}: <a href="${esc(g.src[1])}">${esc(g.src[0])}</a>. ${esc(t('checked'))}</p>`;
const crumbs=g=>`<nav class="crumbs" aria-label="Breadcrumb"><a href="#">${esc(x('home'))}</a><span aria-hidden="true">/</span><a href="#cat-${g.cat}">${esc(t('cats')[g.cat]||'')}</a></nav>`;
function onward(g){
  const ids=routeIds(),i=ids.indexOf(g.id),nx=i>=0&&ids[i+1]?byId(ids[i+1]):null,rel=(g.rel||[]).map(byId).filter(r=>r&&r!=nx);
  return `<section class="onward wrap">${nx?`<div><h2>${esc(x('next'))}</h2><a class="nextcard" href="#${nx.id}"><span class="rnum" aria-hidden="true">${i+2}</span><strong>${esc(C(nx).title)}</strong>${labels(C(nx))}</a></div>`:''}${rel.length?`<div><h2>${esc(x('also'))}</h2><ul class="rel">${rel.map(r=>`<li><a href="#${r.id}">${esc(C(r).title)}</a></li>`).join('')}</ul></div>`:''}</section>`;
}
const H={esc,t,x,C,G,L:()=>L,byId,ICON,CATS,search,picker,deadlines,cats,quick,labels,facts,warn,official,docs,steps,say,online,tips,source,crumbs,onward,routeIds,routeBox:()=>`<div id="routebox">${routeHtml()}</div>`};
function home(){
  document.title=t('title');app.innerHTML=DESIGN.home(H);
  const hero=app.querySelector('.hero'),box=document.createElement('section');box.className='results wrap';box.id='results';box.setAttribute('aria-live','polite');hero.after(box);
  const qi=document.getElementById('q');
  const upd=()=>{q=qi.value;box.innerHTML=resultsHtml();app.classList.toggle('searching',!!q.trim())};
  qi.addEventListener('input',upd);upd();
  document.getElementById('qf').addEventListener('submit',e=>{e.preventDefault();upd();if(q.trim())box.scrollIntoView({block:'start'})});
  box.addEventListener('click',e=>{if(e.target.id=='clear'){qi.value='';upd();qi.focus()}});
  const rb=document.getElementById('routebox');
  document.getElementById('picker').addEventListener('submit',e=>e.preventDefault());
  document.getElementById('picker').addEventListener('change',e=>{const f=e.currentTarget;P={who:f.who.value,work:f.work.value,car:f.car.checked,drive:f.drive.checked};store.set('papelada-path',P);rb.innerHTML=routeHtml()});
  rb.addEventListener('click',e=>{if(e.target.id=='moreroute'){openRoute=!openRoute;rb.innerHTML=routeHtml();document.getElementById('moreroute').focus()}});
}
let CUR=null;
function guide(g){
  CUR=g;const c=C(g);document.title=c.title+" · Papelada.pt";app.classList.remove('searching');
  app.innerHTML=DESIGN.guide(H,g,c)+onward(g);
  const upd=()=>{const n=(ticks[g.id]||[]).length;document.getElementById('prog').textContent=`${n} / ${c.docs.length} ${t('ready')}`;document.getElementById('bar').style.width=(n/c.docs.length*100)+'%'};
  app.querySelectorAll('.docs input').forEach(b=>b.addEventListener('change',()=>{const i=+b.dataset.i;let a=ticks[g.id]||[];a=b.checked?[...new Set([...a,i])]:a.filter(v=>v!==i);ticks[g.id]=a;store.set('papelada-docs',ticks);upd()}));upd();
}
function catPage(k){app.classList.remove('searching');document.title=t('cats')[k]+" · Papelada.pt";
  app.innerHTML=`<div class="wrap page"><nav class="crumbs" aria-label="Breadcrumb"><a href="#">${esc(x('home'))}</a></nav><h1 class="cath">${ICON[k]}${esc(t('cats')[k])}</h1><ul class="gcards">${inCat(k).map(card).join('')}</ul><h2>${esc(x('others'))}</h2><ul class="rel rel--row">${CATS.filter(v=>v!=k).map(v=>`<li><a href="#cat-${v}">${ICON[v]}${esc(t('cats')[v])}</a></li>`).join('')}</ul></div>`}
function wordsPage(){app.classList.remove('searching');document.title=t('glH')+" · Papelada.pt";
  app.innerHTML=`<div class="wrap page"><nav class="crumbs" aria-label="Breadcrumb"><a href="#">${esc(x('home'))}</a></nav><h1>${esc(t('glH'))}</h1><dl class="gloss">${t('gl').map(v=>`<div><dt lang="pt">${esc(v[0])}</dt><dd>${esc(v[1])}</dd></div>`).join('')}</dl></div>`}
function chrome(){
  document.documentElement.lang=L;
  document.getElementById('l-pt').setAttribute('aria-pressed',L=='pt');document.getElementById('l-en').setAttribute('aria-pressed',L=='en');
  document.getElementById('indep').textContent=x('indep');document.getElementById('skip').textContent=x('skip');
  nav.innerHTML=[['cats','guides'],['order','route'],['deadlines','dl'],['words','gloss']].map(n=>`<li><a href="#${n[0]}">${esc(x(n[1]))}</a></li>`).join('');
  document.getElementById('foot').innerHTML=t('foot');
  chatText();
}
function route(){
  const id=location.hash.slice(1),g=byId(id);
  nav.querySelectorAll('a').forEach(a=>{const h=a.getAttribute('href').slice(1);if(h==id||(h=='cats'&&(g||id.startsWith('cat-'))))a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  if(g){guide(g);scrollTo(0,0);return}
  CUR=null;
  if(id.startsWith('cat-')&&CATS.includes(id.slice(4))){catPage(id.slice(4));scrollTo(0,0);return}
  if(id=='words'){wordsPage();scrollTo(0,0);return}
  if(id&&!switching)q='';
  home();const el=id&&document.getElementById(id);if(el)el.scrollIntoView();else scrollTo(0,0);
}
// Changing language draws the page again: stay at the same place instead of jumping to the section in the address.
let switching=false;
function setLang(l){
  if(l==L)return;
  const parts=()=>[...app.querySelectorAll('h1,h2,h3,li,dt')],y=scrollY,list=parts();
  const fixed=e=>{for(;e&&e!=app;e=e.parentElement)if(getComputedStyle(e).position=='sticky')return true;return false};
  let at=-1,top=0;if(y>0)list.forEach((e,i)=>{const r=e.getBoundingClientRect();if(r.height&&r.top>=80&&r.top<innerHeight&&(at<0||r.top<top)&&!fixed(e)){at=i;top=r.top}});
  L=l;store.set('papelada-lang',L);switching=true;chrome();route();switching=false;
  scrollTo({top:y,behavior:'instant'});
  const now=parts();if(at>=0&&now.length==list.length)scrollBy({top:now[at].getBoundingClientRect().top-top,behavior:'instant'});
}
document.getElementById('l-pt').addEventListener('click',()=>setLang('pt'));
document.getElementById('l-en').addEventListener('click',()=>setLang('en'));
addEventListener('hashchange',route);
// A link to the page you're already on fires no hashchange: handle it so no link ever looks dead.
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')==location.hash&&location.hash){e.preventDefault();route()}});
/* ---------- Assistant: answers from this site's own guides and "where to get it" notes. No AI, no server. ---------- */
const fab=document.getElementById('ask-open'),chat=document.getElementById('chat'),log=document.getElementById('chat-log'),form=document.getElementById('chat-f'),inp=document.getElementById('chat-in'),sendB=document.getElementById('chat-send'),sugg=document.getElementById('chat-sugg');
let msgs=[];
const ASK_STOP=new Set([...STOP,"onde","obtenho","obter","arranjo","arranjar","consigo","peco","faco","fazer","se","faz","este","esta","isto","documento","documentos","guia","guide","quero","queria","preciso","precisa","posso","tenho","qual","quanto","que","no","na","em","com","por","where","do","does","can","this","these","document","need","want","what","which","is","are","in","at","for","get","find","onde"]);
const hintToks=h=>h._s||(h._s=[...new Set(words(h.re.source.replace(/\\[bs]/g,' ')))].filter(w=>w.length>1));
const hintWeak=h=>h._w||(h._w=[...new Set(words(h.pt+' '+h.en))]);
const hintScore=(h,text)=>{const ws=words(text).filter(w=>!ASK_STOP.has(w));if(!ws.length)return 0;let s=0,hit=0;for(const w of ws){const v=Math.max(wordScore(w,hintToks(h))*1.6,wordScore(w,hintWeak(h))*.5);if(v>0)hit++;s+=v}return hit?s*(hit/ws.length)**2:0};
function chatText(){
  fab.textContent=x('ask');fab.setAttribute('aria-label',t('fab'));document.getElementById('chat-h').textContent=t('chatH');sendB.textContent=t('send');inp.placeholder=t('chatPh');
  document.getElementById('chat-note').textContent=t('chatNote');
  msgs=msgs.map(m=>m.u?m:{q:m.q,h:reply(m.q)});renderLog();
}
const gLink=g=>`<a href="#${g.id}">${esc(C(g).title)} →</a>`;
function reply(text){
  const direct=W.find(h=>h.re.test(norm(text)));
  const hs=W.map(h=>[h,h==direct?99:hintScore(h,text)]).sort((a,b)=>b[1]-a[1]);
  const gs=G.map(g=>[g,score(g,text,ASK_STOP)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
  const topG=gs.length?gs[0][1]:0,guides=gs.filter(x=>x[1]>=Math.max(topG*.6,1.5)).slice(0,3).map(x=>x[0]);
  const h=hs[0][1]>=2.4?hs[0][0]:null;
  let out='';
  if(h){out+=`<p>${esc(h[L])}</p>`;if(h.link)out+=h.link[0]=='#'?(byId(h.link.slice(1))?`<p>${gLink(byId(h.link.slice(1)))}</p>`:''):`<p><a href="${esc(h.link)}">${esc(t('officialShort'))}</a></p>`}
  const rest=guides.filter(g=>!h||h.link!='#'+g.id);
  if(rest.length){const g0=rest[0],c=C(g0);
    if(!h)out+=`<p><strong>${esc(c.title)}</strong><br>${esc(t('where'))}: ${esc(c.office)}<br>${esc(t('cost'))}: ${esc(c.cost)} · ${esc(c.time)}</p>`;
    out+=`<p>${esc(t(h?'alsoSee':'seeGuides'))}</p><div class="pp-glinks">${rest.map(gLink).join('')}</div>`}
  if(!out){const ws=words(text).filter(w=>!ASK_STOP.has(w));
    const near=ws.length?[...G].map(g=>[g,Math.min(...ws.map(w=>Math.min(...toks(g).map(x=>lev(w,x)))))]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0]):G.slice(0,3);
    out=`<p>${esc(t('noAns'))}</p><div class="pp-glinks">${near.map(gLink).join('')}</div>`}
  return out;
}
const bubble=m=>m.u?`<div class="gk-msg gk-msg--me">${esc(m.q)}</div>`:`<div class="gk-msg gk-msg--them">${m.h}</div>`;
function renderLog(){
  log.innerHTML=`<div class="gk-msg gk-msg--them">${esc(t('hello'))}</div>`+msgs.map(bubble).join('');
  sugg.innerHTML=msgs.length?'':t('sugg').map(s=>`<button type="button">${esc(s)}</button>`).join('');
  log.scrollTop=log.scrollHeight;
}
function ask(text){
  text=String(text||'').trim();if(!text)return;
  msgs.push({u:1,q:text},{q:text,h:reply(text)});msgs=msgs.slice(-30);renderLog();
}
function openChat(){chat.hidden=false;renderLog();inp.focus()}
function closeChat(){chat.hidden=true;fab.focus()}
fab.addEventListener('click',openChat);
document.getElementById('chat-x').addEventListener('click',closeChat);
addEventListener('keydown',e=>{if(e.key=='Escape'&&!chat.hidden)closeChat()});
form.addEventListener('submit',e=>{e.preventDefault();const v=inp.value;inp.value='';ask(v)});
sugg.addEventListener('click',e=>{const b=e.target.closest('button');if(b)ask(b.textContent)});
app.addEventListener('click',e=>{const b=e.target.closest('.pp-askdoc');if(b){openChat();ask(b.dataset.q)}});
log.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')&&innerWidth<700)closeChat()});
chrome();route();
}
