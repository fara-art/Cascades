const $=s=>document.querySelector(s),fmt=n=>n.toLocaleString('ru-RU'),key='starcase-v1'
const titles='Лунная пыль|Полярное сияние|Туманность|Солнечный шторм|Красный карлик|Ледяное кольцо|Рассвет Венеры|Звёздный ветер|Осколок Марса|Аметистовая ночь|Хвост кометы|Пояс Ориона|Сатурн|Линия света|Голубой гигант|Альтаир|Космический лёд|Горизонт|Белый карлик|Вега|Сверхновая|Пульсар|Нептун|Золотая орбита|Сириус|Персей|Кассиопея|Андромеда|Квазар|Сердце галактики'.split('|')
const names='Лунный кварц|Комета Веги|Звезда Солярис|Рубиновая призма|Хвост Авроры|Полярная звезда|Аметист Ориона|Комета Персея|Звезда Альтаир|Солнечный кристалл|Синяя искра|Звезда Эос|Осколок льда|Пыль Сириуса|Звезда Астра|Кварц Феникса|Комета Лиры|Звезда Нова|Опал Титана|Огонь Марса|Звезда Ригель|Призма Нептуна|Ледяная комета|Звезда Лира|Нефрит Венеры|Пламя Эриды|Звезда Капелла|Кристалл Весты|Комета Атлас|Звезда Арктур|Сердце Ориона|Звезда Денеб|Корона Альтаира|Северный венец|Звезда Антарес|Гелиос|Звезда Спика|Око Андромеды|Звезда Мира|Звезда Садр|Свет Эридана|Звезда Альбирео'.split('|')
const rar=['Обычный','Редкий','Эпический','Легендарный'], colors=['#73b0fb','#58cbae','#ae8af2','#ff9958'], hues=[192,139,245,0,332,157,285,32]
const cases=titles.map((name,i)=>({name,i,r:i%4,price:[100,250,450,750][i%4]+Math.floor(i/4)*75,h:hues[i%8]+Math.floor(i/8)*12}))
const icons={cases:'<path d="m3 7 9-4 9 4v11l-9 4-9-4zm0 0 9 4 9-4m-9 4v11"/>',upgrade:'<path d="m4 14 8-8 8 8M4 20l8-8 8 8"/>',inventory:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M8 6V3h8v3m-7 6h6"/>',profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',sliders:'<path d="M3 6h18M3 17h18"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="17" r="2"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>'}
const icon=k=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>'
const pages={cases:'Кейсы',upgrade:'Апгрейды',inventory:'Инвентарь',profile:'Профиль'}
let state=JSON.parse(localStorage.getItem(key)||'null')||{money:5000,items:[],count:0,best:null,last:0},page=pages[location.hash.slice(1)]?location.hash.slice(1):'cases',filter=-1,sort='default',slide=0
const featured=[2,1,3],save=()=>{localStorage.setItem(key,JSON.stringify(state));$('#balance').textContent=fmt(state.money)},coin=n=>'<span class="coin">✦</span> '+fmt(n)
const crate=c=>'<img class="crate" src="assets/stone'+c.r+'.webp" style="--h:0deg" alt="">',art=id=>'<img class="find" src="assets/find'+id+'.webp" alt="">'
const label=c=>'<span class="rar" style="--t:'+colors[c.r]+'">'+rar[c.r]+'</span>'
const lootGrades = ['Обычная','Необычная','Редкая','Эпическая','Легендарная','Мифическая']
const gradeColors = ['#b2bccb','#75d3ae','#92baff','#c39afb','#ffbf7d','#ffa6cc']
function grade(it) { return it.grade ?? (it.id >= 30 ? 5 : it.id % 5) }
function badge(it) { return '<span class="grade" style="--grade:'+gradeColors[grade(it)]+'">'+lootGrades[grade(it)]+'</span>' }
function find(c,k){
  const id = k === 5 ? 30+c.i%12 : (c.i*5+k)%30
  return {id,name:names[id],grade:k,value:Math.round(c.price*[.45,.8,1.3,2.1,4,8][k]),level:1}
}
function recordStar(it) {
  if (it.id < 30 && it.id%3 !== 2) return
  const best = state.rarestStar
  if (!best || grade(it)>grade(best) || (grade(it)===grade(best) && it.value>best.value)) state.rarestStar={...it}
}
if (!('rarestStar' in state)) {
  state.rarestStar=null
  for (const it of [...state.items,state.best].filter(Boolean)) recordStar(it)
}
const bestItems=[{id:2,value:3000},{id:6,value:2650},{id:1,value:2100},{id:3,value:1800}]
function hero(){let c=cases[featured[slide]];return '<section class="hero"><div class="hero-art">'+crate(c)+'</div><div class="hero-copy"><span class="tag">✧ &nbsp; КЕЙС НЕДЕЛИ</span><h1>'+c.name+'</h1><p>Звёзды, кометы и кристаллы в одной коллекции.</p><button class="primary" data-case="'+c.i+'">Открыть кейс '+icon('arrow')+'</button></div><div class="dots">'+featured.map((_,j)=>'<button data-slide="'+j+'" class="'+(j===slide?'on':'')+'" aria-label="Кейс недели '+(j+1)+'"></button>').join('')+'</div><small>ОРБИТАЛЬНАЯ СЕРИЯ &nbsp; / &nbsp; SC–0'+(c.i+1)+'</small></section>'}
function drops(){let arr=[...bestItems,...(state.best?[state.best]:[])].sort((a,b)=>b.value-a.value).slice(0,4);return '<section class="drops"><div class="drop-title"><span class="fire">✧</span><div><small>HIGHLIGHTS</small><strong>Топ дропов</strong></div></div>'+arr.map(it=>'<div class="drop">'+art(it.id)+'<div><b>'+names[it.id]+'</b><small>'+coin(it.value)+'</small></div></div>').join('')+'</section>'}
function catalog(){let list=cases.filter(c=>filter===-1||c.r===filter);if(sort!=='default')list.sort((a,b)=>(a.price-b.price)*(sort==='asc'?1:-1));return '<section class="catalog"><div class="heading"><h2>Каталог кейсов <sup>'+list.length+'</sup></h2><label class="sorting">'+icon('sliders')+'<select aria-label="Сортировка" id="sort">'+[['default','По умолчанию'],['asc','Сначала дешевле'],['desc','Сначала дороже']].map(([k,t])=>'<option value="'+k+'" '+(sort===k?'selected':'')+'>'+t+'</option>').join('')+'</select></label></div><div class="filters">'+['Все кейсы','Обычные','Редкие','Эпические','Легендарные'].map((n,j)=>'<button class="'+(filter===j-1?'active':'')+'" data-filter="'+(j-1)+'">'+(j?'<i style="background:'+colors[j-1]+'"></i>':'')+n+'</button>').join('')+'</div><div class="grid">'+list.map(c=>'<button class="casecard" data-case="'+c.i+'" style="--t:'+colors[c.r]+'">'+label(c)+'<span class="num">SC / '+String(c.i+1).padStart(3,'0')+'</span><div class="stage">'+crate(c)+'</div><div class="caption"><b>'+c.name+'</b><span>'+coin(c.price)+'</span></div></button>').join('')+'</div></section>'}
function inventoryPage() {
  const sellAll = state.items.length ? '<button class="secondary" data-sellall>Продать всё</button>' : ''
  const empty = '<div class="empty">'+icon('inventory')+'<h2>Коллекция пока пуста</h2><p>Открой первый кейс, чтобы получить предмет.</p><button class="primary" data-nav="cases">К кейсам '+icon('arrow')+'</button></div>'
  const items = state.items.map(it => '<article>'+art(it.id)+badge(it)+'<small>УРОВЕНЬ '+it.level+'</small><h3>'+it.name+'</h3><p>'+coin(it.value)+'</p><button class="secondary" data-sell="'+it.uid+'">Продать</button></article>')
  return '<div class="heading"><h1>Инвентарь</h1>'+sellAll+'</div><p>Твои звёзды, кометы и кристаллы.</p>'+(items.length ? '<div class="itemgrid">'+items.join('')+'</div>' : empty)
}
function openWallet(){
  modal('<h2>Баланс</h2><p class="wallet-total">'+coin(state.money)+'</p><p>Пополнить виртуальными звёздами</p><div class="credits">'+[1000,5000,10000].map(n=>'<button class="secondary" data-credit="'+n+'">+ '+fmt(n)+'</button>').join('')+'</div>')
}
function trophy(title,it){
  return '<article class="trophy"><small>'+title+'</small>'+(it?art(it.id)+'<h3>'+it.name+'</h3>'+badge(it)+'<p>'+coin(it.value)+'</p>':'<div class="ghost">✧</div><p>Пока нет находки</p>')+'</article>'
}
function profilePage(){
  const total=state.items.reduce((sum,it)=>sum+it.value,0)
  const daily=Date.now()-state.last>=86400000
  return '<section class="pilot-banner"><div><h1>Профиль пилота</h1><p>Открыто кейсов <b>'+fmt(state.count)+'</b></p><button class="secondary" data-wallet>Баланс '+coin(state.money)+' ＋</button></div><img src="assets/pilot.webp" alt="Пилот в скафандре"></section><div class="pilot-grid"><article><small>МОЙ ИНВЕНТАРЬ</small><h2>'+state.items.length+' шт.</h2><p>Стоимость коллекции '+coin(total)+'</p><button class="secondary" data-nav="inventory">Инвентарь</button> <button class="secondary" data-sellall '+(state.items.length?'':'disabled')+'>Продать всё</button></article>'+trophy('ТОП-ДРОП',state.best)+trophy('САМАЯ РЕДКАЯ ЗВЕЗДА',state.rarestStar)+'</div><button class="secondary" data-gift '+(daily?'':'disabled')+'>'+(daily?'Ежедневный бонус · ✦ 1 000':'Ежедневный бонус получен')+'</button>'
}
function render(){save();$('#nav').innerHTML=Object.entries(pages).filter(([k])=>k!=='profile').map(([k,n])=>'<button data-nav="'+k+'" class="'+(k===page?'selected':'')+'">'+icon(k)+n+'</button>').join('');$('.avatar').innerHTML='<img src="assets/pilot.webp" alt="">';$('#app').innerHTML=page==='cases'?hero()+drops()+catalog():page==='profile'?profilePage():page==='upgrade'?upgradePage():inventoryPage();fillDial()}
const dlg=$('#modal');function modal(html){$('#body').innerHTML=html;if(!dlg.open)dlg.showModal()}
function inspect(i){let c=cases[i];modal(label(c)+crate(c)+'<h2>'+c.name+'</h2><p>Возможные находки</p><div class="loot">'+[0,1,2,3,4,5].map((k)=>{let it=find(c,k);return '<div>'+art(it.id)+'<small>'+it.name+'</small>'+badge(it)+'</div>'}).join('')+'</div><button class="primary wide" data-open="'+i+'" '+(state.money<c.price?'disabled':'')+'>'+(state.money<c.price?'Недостаточно звёзд':'Открыть за '+coin(c.price))+'</button>')}
function notify(t){$('#toast').textContent=t;$('#toast').className='show';clearTimeout(notify.timer);notify.timer=setTimeout(()=>$('#toast').className='',2100)}
function nav(k){dlg.close();page=k;location.hash=k;render();window.scrollTo(0,0)}
window.onhashchange=()=>{page=pages[location.hash.slice(1)]?location.hash.slice(1):'cases';render()}
document.addEventListener('change',e=>{if(e.target.id==='sort'){sort=e.target.value;render()}})
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b){if(e.target===dlg)dlg.close();return}let d=b.dataset
if(b.classList.contains('close'))dlg.close()
else if(d.nav)nav(d.nav)
else if('slide'in d){slide=+d.slide;render()}
else if('filter'in d){filter=+d.filter;render()}
else if('case'in d)inspect(+d.case)
else if('open'in d)openReel(cases[+d.open])
else if(d.pick){chosen=d.pick;render()}
else if(d.mult){$('#multiple').value=d.mult;setMultiplier()}
else if('wallet'in d)openWallet()
else if(d.credit && [1000,5000,10000].includes(+d.credit)){state.money+=Number(d.credit);render();openWallet();notify('Начислено '+fmt(+d.credit)+' звёзд')}
else if('spin'in d)spinUpgrade()
else if('sellall'in d){modal('<h2>Продать все предметы?</h2><p>В коллекции '+state.items.length+' шт. Ты получишь '+coin(state.items.reduce((s,it)=>s+it.value,0))+'.</p><button class="primary" data-confirm>Продать всё</button>')}
else if('confirm'in d){state.money+=state.items.reduce((s,it)=>s+it.value,0);state.items=[];dlg.close();render();notify('Коллекция продана')}
else if(d.sell){const it=state.items.find(i=>i.uid===d.sell);if(it){state.money+=it.value;state.items=state.items.filter(i=>i!==it);render();notify('Предмет продан')}}
else if('gift'in d&&Date.now()-state.last>=86400000){state.money+=1000;state.last=Date.now();render();notify('Получено 1 000 звёзд')}
})
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
function openReel(c) {
  if (state.money < c.price) return
  const roll = Math.random()
  const winner = find(c, roll < .48 ? 0 : roll < .78 ? 1 : roll < .93 ? 2 : roll < .985 ? 3 : roll < .995 ? 4 : 5)
  winner.uid = crypto.randomUUID?.() || String(Date.now()+Math.random())
  state.money -= c.price
  state.items.push(winner)
  recordStar(winner)
  state.count++
  if (!state.best || winner.value > state.best.value) state.best = {...winner}
  render()
  const stop = 52
  const cells = Array.from({length:stop+5}, (_, i) => {
    const item = i === stop ? winner : find(c, Math.floor(Math.random()*6))
    return '<div class="reel-cell">'+art(item.id)+'<b>'+item.name+'</b>'+badge(item)+'</div>'
  })
  modal('<small>ОТКРЫТИЕ КЕЙСА</small><h2>'+c.name+'</h2><div class="reel-frame"><div class="reel-track">'+cells.join('')+'</div></div>')
  const track = $('.reel-track')
  const cell = track.children[stop]
  const center = 'calc(50cqw - '+(cell.offsetLeft + cell.offsetWidth/2)+'px)'
  const animation = track.animate([{transform:'translateX(0)'},{transform:'translateX('+center+')'}], {
    duration:reduceMotion()?100:6800, easing:'cubic-bezier(.12,.65,.16,1)', fill:'forwards'
  })
  animation.onfinish = () => {
    if (!dlg.open || !track.isConnected) return
    modal('<small>ТВОЯ НАХОДКА</small><div class="reveal">'+art(winner.id)+'</div><h2>'+winner.name+'</h2>'+badge(winner)+'<p>Стоимость · '+coin(winner.value)+'</p><button class="primary" data-nav="inventory">В инвентарь</button> <button class="secondary" data-case="'+c.i+'">Ещё раз</button>')
  }
}

let chosen = null
let multiple = 2
const cometCatalog = []
for (let tier=0; tier<6; tier++) {
  for (let n=0; n<10; n++) {
    const id = n*3+1
    cometCatalog.push({id, name:names[id], value:Math.round(75 * 1.5**n * 100**tier), level:tier+1})
  }
}
function targetFor(item) {
  if (!item || !Number.isFinite(multiple) || multiple<=1) return null
  const value = Math.round(item.value * multiple)
  if (!Number.isSafeInteger(value) || value<=item.value) return null
  const nearest = cometCatalog.reduce((best,t) => Math.abs(t.value-value)<Math.abs(best.value-value)?t:best)
  return {...nearest,value}
}
function dial(chance) {
  return '<div class="dial" data-chance="'+chance+'" style="--start:'+(180-chance*180)+'deg;--arc:'+chance*360+'deg"><div class="needle"></div><div class="dial-center"><strong>'+percentText(chance)+'</strong><small>ШАНС УСПЕХА</small></div></div>'
}
function percentText(chance) {
  return (chance*100).toLocaleString('ru-RU',{maximumSignificantDigits:4})+'%'
}
let shownChance=0, frame=0
function fillDial(){
  cancelAnimationFrame(frame)
  const el=$('.upgrade-bench .dial')
  if(!el){shownChance=0;return}
  const from=shownChance, to=Number(el.dataset.chance), start=performance.now()
  function draw(now){
    const t=reduceMotion()?1:Math.min(1,Math.max(0,(now-start)/540))
    shownChance=from+(to-from)*(1-(1-t)**3)
    el.style.setProperty('--arc',shownChance*360+'deg')
    el.style.setProperty('--start',(180-shownChance*180)+'deg')
    el.querySelector('strong').textContent=percentText(t===1?to:shownChance)
    if(t<1)frame=requestAnimationFrame(draw)
  }
  draw(start)
}
function setMultiplier(){
  const field=$('#multiple')
  multiple=Number(field.value.replace(',','.'))
  const item=state.items.find(i=>i.uid===chosen), target=targetFor(item)
  const bench=$('.upgrade-bench')
  bench.querySelector('.dial').outerHTML=dial(target?item.value/target.value:0)
  bench.lastElementChild.outerHTML=offer(target,'ЦЕЛЕВАЯ КОМЕТА','Выбери предмет и множитель больше 1')
  $('[data-spin]').disabled=!target
  document.querySelectorAll('[data-mult]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.mult===multiple)))
  fillDial()
}
document.addEventListener('input',e=>{if(e.target.id==='multiple')setMultiplier()})
function offer(item, title, placeholder) {
  return '<div class="offer"><small>'+title+'</small>'+(item?art(item.id)+'<h3>'+item.name+'</h3><span>'+coin(item.value)+'</span>':'<div class="ghost">✧</div><p>'+placeholder+'</p>')+'</div>'
}
function upgradePage() {
  const item = state.items.find(i => i.uid === chosen)
  const target = targetFor(item)
  const chance = target ? item.value/target.value : 0
  const picks = state.items.map(i => '<button data-pick="'+i.uid+'" aria-pressed="'+(i===item)+'">'+art(i.id)+'<b>'+i.name+'</b><span>'+coin(i.value)+'</span></button>')
  return '<h1>Апгрейды</h1><section class="upgrade-bench">'+offer(item,'ИСХОДНЫЙ ПРЕДМЕТ','Выбери находку из инвентаря')+dial(chance)+offer(target,'ЦЕЛЕВАЯ КОМЕТА',item?'Достигнута максимальная стоимость':'Подбирается по стоимости')+'</section><div class="upgrade-actions"><label class="mult-field">Множитель × <input id="multiple" type="text" inputmode="decimal" value="'+(Number.isFinite(multiple)?multiple:'')+'"></label><div class="mults">'+[2,5,100].map(m=>'<button data-mult="'+m+'" aria-pressed="'+(m===multiple)+'">×'+m+'</button>').join('')+'</div><button class="primary" data-spin '+(target?'':'disabled')+'>Запустить апгрейд</button></div><h2>Выбор предмета</h2>'+(picks.length?'<div class="pick-grid">'+picks.join('')+'</div>':'<p>Инвентарь пока пуст. Открой кейс, чтобы получить первую находку.</p><button class="secondary" data-nav="cases">К кейсам</button>')
}
function spinUpgrade() {
  const index = state.items.findIndex(i => i.uid === chosen)
  if (index < 0) return
  const item = state.items[index]
  const target = targetFor(item)
  if (!target) return
  const chance = item.value / target.value
  const angle = Math.random()*360
  const success = Math.abs(angle-180) < chance*180
  if (success) state.items[index] = {...target, uid:item.uid}
  else state.items.splice(index,1)
  chosen = null
  render()
  modal('<h2>Апгрейд ×'+multiple+'</h2>'+dial(chance)+'<p>'+item.name+' → '+target.name+'</p><div id="spin-result" role="status">Стрелка вращается…</div>')
  const result = $('#spin-result')
  const animation = $('#body .needle').animate([{transform:'rotate(0deg)'},{transform:'rotate('+(1440+angle)+'deg)'}], {duration:reduceMotion()?100:3200, easing:'cubic-bezier(.12,.7,.2,1)',fill:'forwards'})
  animation.onfinish = () => {
    if (!result.isConnected) return
    result.innerHTML = success?'<strong>Успех! '+target.name+' в инвентаре.</strong><p>'+coin(target.value)+'</p>':'<strong>Промах. Предмет израсходован.</strong>'
  }
}
render()
