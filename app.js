const $=q=>document.querySelector(q),body=document.body;
const paths=[
'M3 10 12 3 21 10V21H15V14H9V21H3Z',
'M3 21a9 8 0 0 1 18 0M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
'M2 7H22V21H2ZM8 7V3H16V7M2 12Q12 16 22 12M12 12V16',
'M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17',
'M1 9 12 4 23 9 12 14ZM6 12V17Q12 21 18 17V12M22 10V17',
'M2 5H9L12 8H22V20H2Z',
'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0V18a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
'M5 2H14L19 7V22H5ZM14 2V8H19M9 12H15M9 16H15',
'M2 5H22V19H2ZM2 6 12 14 22 6',
'M16 12a4 4 0 1 0-8 0 4 4 0 1 0 8 0M12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M5 19L7 17M17 7L19 5',
'M21 14A9 9 0 0 1 10 3A9.2 9.2 0 1 0 21 14Z',
'M15 6 9 12 15 18','M3 5H21M3 12H21M3 19H21',
'M2 2H10V10H2ZM14 14H22V22H14ZM6 10V18H14M10 6H18V14',
'M8 6 2 12 8 18M16 6 22 12 16 18M14 3 10 21'];
const icon=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`;
const marks=['croc.png','tbank.jpg','gn.png','lux.svg','bee.ico','alfa.png','equifax.ico','aiti.jpg','raif.ico'];
const mark=i=>`<img class="mark m${i}" alt="" src="mark-${marks[i]}">`;
paths.push('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15L22 22M7 10L9 12L13 8','M3 4H9V10H3ZM15 14H21V20H15ZM15 4H21V10H15ZM9 7H15M12 7V17H15','M3 12A9 9 0 1 0 6 5L3 8M3 3V8H8M12 7V12L16 14','M20 10Q20 15 12 22Q4 15 4 10A8 8 0 0 1 20 10ZM15 10A3 3 0 1 1 9 10 3 3 0 1 1 15 10','M3 5H21V17H3ZM8 21H16M12 17V21','M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12H22M12 2Q3 12 12 22Q21 12 12 2');
paths.push('M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z');
const en=new URLSearchParams(location.search).get('lang')==='en';
const phone=en?'+38668125126':'+79261205205';
let dark=localStorage.theme==='dark';
const tr=s=>s.split('|')[+en]||s.split('|')[0],ids=['home','about','experience','skills','education','projects','architecture','resume','contacts'];
let labels;
function render(){
document.documentElement.lang=en?'en':'ru';
body.classList.toggle('dark',dark);
labels=['Главная|Home','Обо мне|About me','Опыт работы|Experience','Технологии|Technologies','Образование|Education','Портфолио|Projects','Архитектура|Architecture','Резюме|Résumé','Контакты|Contact'].map(tr);
const name=tr('Дмитрий Шевченко|Dmitrii Shevchenko'),cv='Dmitrii_Shevchenko_'+(en?'EN':'RU')+'.pdf';
const role=tr('Старший системный аналитик|Senior Systems Analyst');
document.title=name+' · '+tr('Портфолио|Data Portfolio');
const section=(i,html)=>`<section id="${ids[i]}"><h2>${icon(i)}${labels[i]}</h2>${html}</section>`,panel=s=>'<div class="panel">'+s+'</div>';
$('aside').innerHTML=`<div class="logo"><strong>DS<em>.</em></strong><b>${tr('Портфолио|Data Portfolio')}</b><button aria-label="${tr('Свернуть|Collapse')}" onclick="menu()">${icon(11)}</button></div>
<div class="switch">${['Светлая|Light','Тёмная|Dark'].map((s,i)=>`<button class="${i==dark?'on':''}" onclick="theme(${i})">${icon(9+i)}${tr(s)}</button>`).join('')}</div>
<div class="profile"><img class="avatar" alt="" src="dmitrii.webp"><b>${name}<small>${role}</small></b></div>
<nav>${ids.map((id,i)=>(i==1?'<label>'+tr('Карьера|Career')+'</label>':i==5?'<label>'+tr('Работы|Work')+'</label>':'')+`<a href="#${id}">${icon(i)}${labels[i]}</a>`).join('')}</nav><footer><small>© 2026 ${name}</small></footer>`;
$('header').innerHTML=`<button id="menu" aria-label="${tr('Меню|Menu')}" onclick="menu()">${icon(12)}</button>${tr('Портфолио|Portfolio')} <span>/</span> <b></b>`;
$('article').innerHTML=`<div id="home" class="hero panel"><div><div class="kicker">${tr('Старший системный аналитик / КХД|Senior Systems Analyst / DWH')}</div><h1>${name.replace(' ','<br>')}<em>.</em></h1>
<b>${tr('15+ лет в ИТ, банках и телекоме|15+ years in IT, banking and telecom')}</b>
<p>${tr('Проектирую хранилища данных и интеграции банковских сервисов. Вместе с командой прохожу весь путь от требований бизнеса до запуска в продакшен.|I design data warehouses and banking integrations. I work with product and engineering teams from the first business requirements through production release.')}</p>
<div class="actions"><a class="btn primary" href="#projects">${icon(5)}${tr('Смотреть проекты|View projects')}</a><a class="btn" href="#resume">${icon(7)}${labels[7]}</a></div></div><div class="art"><img src="dmitrii.webp" alt="${name}" fetchpriority="high"></div></div>
<div class="features">${[[6,'#16bc8c','DWH','Хранилища данных|Data warehouses','Greenplum · Oracle · Hadoop'],[13,'#3488ed','ETL / ELT','Потоки данных|Data pipelines','SQL · dbt · Airflow · SAS'],[14,'#17b1c9','API','Интеграции|Integrations','UML · Postman · YAML']].map(([i,c,t,h,d])=>`<div class="feature" style="--c:${c}">${icon(i)}<div><small>${t}</small><b>${tr(h)}</b><small>${d}</small></div></div>`).join('')}</div>`+
section(1,panel(`<div class="bio"><div><h3>${tr('Как я подхожу к задачам|How I approach problems')}</h3>
<p>${tr('У меня классическое инженерное образование. Мне нравится разбираться в причинно-следственных связях и понимать, почему процесс устроен именно так.|I trained as an engineer. I enjoy tracing cause and effect and understanding why a process works the way it does.')}</p>
${[
['Зачем это бизнесу?|What does the business need?', 'Когда собираю требования, начинаю с цели. Например, если заказчику нужен новый отчёт, я спрашиваю, какое решение он будет принимать по этим данным.|I start gathering requirements by asking about the goal. If someone asks for a new report, I ask what decision they plan to make with the data.'],
['Как получить результат?|How do we get there?', 'От ожидаемого результата иду к деталям. Выясняю, какие данные нужны, откуда их взять, как преобразовать и по каким признакам мы поймём, что система работает правильно.|I work back from the desired outcome to identify the data we need, where to find it, how to transform it and how to verify that the system works as intended.'],
['Где возникло расхождение?|Where did the discrepancy start?', 'При разборе инцидента восстанавливаю ход событий. Если в отчёте неверная цифра, прослеживаю её путь до источника и ищу первый шаг, на котором фактический результат разошёлся с ожидаемым.|When investigating an incident, I reconstruct what happened. If a number in a report looks wrong, I trace it back to its source and find the first step where the actual result diverged from what we expected.']
].map(([q,a],i)=>`<div class="step">${icon(15+i)}<div><b>${tr(q)}</b><p>${tr(a)}</p></div></div>`).join('')}</div>
<div class="facts"><b>${role} · CROC</b>
${['Любляна, Словения|Ljubljana, Slovenia','Работаю удалённо. Есть право на работу в Словении.|I work remotely and am authorized to work in Slovenia.','Русский — родной<br>Английский — B2|Native Russian<br>English B2'].map((a,i)=>`<p>${icon(18+i)}<span>${tr(a)}</span></p>`).join('')}</div></div>`))+
section(2,panel(jobs.map(([c,d,r,p],i)=>`<details class="line" ${i?'':'open'}><summary>${mark(i)}<small>${d+(i?'':tr('сейчас|present'))}</small><b>${tr(c)}</b><span>${tr(r)}</span></summary>${i?`<p>${tr(p)}</p>`:`<div class="clients"><small>${tr('Проекты для банков|Banking clients')}</small>
${[0,1].map(n=>`<div class="client">${mark(n?5:8)}<div><b>${tr(projects[n][0])}</b><p>${tr(n?'Проектировал платежи и переводы для мобильного и интернет-банка. Описывал взаимодействие микросервисов и проверял API.|I designed payment and transfer flows for mobile and online banking, specified service interactions and tested APIs.':'Спроектировал модели данных и довёл до промышленного запуска 20 витрин Greenplum. Разработал пять отчётов в MS Report Builder.|I designed data models, delivered 20 Greenplum data marts to production and built five reports in MS Report Builder.')}</p></div></div>`).join('')}</div>`}</details>`).join('')))+
section(3,panel([['Базы и хранилища|Databases and warehouses','Greenplum · PostgreSQL · Oracle · MS SQL Server · Hadoop · Hive · HDFS'],['Моделирование|Modeling','Data Vault · Многомерное моделирование · Маппинг источников и приёмников · Происхождение данных|Data Vault · Dimensional Modeling · Source-to-Target · Data Lineage'],['Обработка данных|Data processing','SQL · HiveQL · T-SQL · Python · SAS · dbt'],['Оркестрация|Orchestration','Airflow — мониторинг и запуск DAG. Spark — запуск готовых скриптов через обёртку.|Airflow — monitoring and running DAGs. Spark — running existing scripts via a wrapper.'],['Интеграции и разработка|Integration and delivery','Postman · Compass · UML · Visual Paradigm · Git · YAML · Jira · Confluence']].map(([t,d],i)=>`<div class="line skill">${icon([6,3,14,17,13][i])}<b>${tr(t)}</b><small style="font-size:15px">${tr(d)}</small></div>`).join('')))+
section(4,panel(`<h3>${tr('МГТУ им. Н. Э. Баумана|Bauman Moscow State Technical University')} · 2012</h3><p>${tr('Факультет «Информатика и системы управления». Проектирование и технология производства электронной вычислительной аппаратуры.|Informatics and Control Systems. Design and Manufacturing Technology of Computer Equipment.')}</p><p>${tr('Курсы Google Data Analytics (2024), системное мышление (2017), Python и машинное обучение (2016), Transact-SQL (2014).|Google Data Analytics courses (2024), Systems Thinking (2017), Python and Machine Learning (2016), Transact-SQL (2014).')}</p>`))+
section(5,'<div class="grid">'+projects.map(([c,h,p,t],j)=>`<details class="panel" open><summary>${mark([8,5,2,4][j])}<small>${tr(c)}</small><b>${tr(h)}</b></summary><p>${tr(p)}</p><p style="font-size:14px">${t}</p></details>`).join('')+'</div>')+
section(6,panel(`<h3>${tr('Как формируется справка для клиента|Tracing data for customer certificates')}</h3><p>${tr('В Райффайзенбанке я проследил путь данных от исходной базы до Siebel и задокументировал связи между системами. Ниже показана упрощённая схема потока.|At Raiffeisen Bank, I traced the data from its source to Siebel and documented the links between systems. This is a simplified view of the flow.')}</p><div class="flow"><b>${icon(6)}Oracle</b><i></i><b>${icon(3)}Hadoop</b><i></i><b>${icon(16)}${tr('Шина интеграции|Integration bus')}</b><i></i><b>${icon(19)}Siebel</b></div>`))+
section(7,panel(`<h3>${name} · ${role}</h3><div class="actions"><a class="btn primary" download href="${cv}">${icon(7)}${tr('Скачать резюме (PDF)|Download résumé (PDF)')}</a></div>`))+
section(8,`<div class="actions"><a class="btn primary" href="mailto:viamount@gmail.com">${icon(8)}viamount@gmail.com</a><a class="btn" href="tel:${phone}">${icon(21)}${phone}</a><a class="btn" href="https://www.linkedin.com/in/dmitrii-shevchenko-2806a439/">LinkedIn</a></div>`);
sync()}
function sync(){let i=ids.findLastIndex(id=>document.getElementById(id).getBoundingClientRect().top<=100);if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)i=8;i=Math.max(0,i);$('header b').textContent=labels[i];document.querySelectorAll('nav a').forEach((a,n)=>a.classList.toggle('active',n===i))}
function menu(){body.classList.toggle(matchMedia('(max-width:980px)').matches?'open':'collapsed')}
function theme(i){dark=!!i;localStorage.theme=dark?'dark':'light';body.classList.toggle('dark',dark);document.querySelectorAll('aside .switch button').forEach((b,j)=>b.classList.toggle('on',j===i))}
document.addEventListener('click',e=>{if(e.target.closest('nav a')||(!e.target.closest('aside,#menu')))body.classList.remove('open')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')body.classList.remove('open')});
render();addEventListener('scroll',sync);addEventListener('resize',sync);
const initialHash=location.hash;
if(ids.includes(initialHash.slice(1)))requestAnimationFrame(()=>{if(location.hash===initialHash){document.getElementById(initialHash.slice(1)).scrollIntoView();sync()}});
document.fonts.ready.then(sync);

