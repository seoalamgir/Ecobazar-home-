const IMG='images/',stars='★★★★<span style="color:#ccc">★</span>',bag='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8h14l-1 12H6zM9 8a3 3 0 016 0"/></svg>';
const P=[['Big Potatos'],['Chanise Cabbage',0,1],['Ladies Finger',1,0,'Out of Stock'],['Eggplant'],['Fresh Cauliflower'],['Green Apple'],['Green Capsicum'],['Green Chili'],['Green Cucumber',1,0,'Sale 50%'],['Green Littuce'],['Ladies Finger'],['Green Capsicum',0,1],['Red Chili'],['Red Tomato'],['Fresh Mango']];
grid.innerHTML=P.map((p,i)=>`<div class="col-6 col-md-4"><article class="pcard ${p[2]?'on':''}">${p[3]?`<span class="badge-t ${p[3][0]=='S'?'red':''}">${p[3]}</span>`:''}<div class="acts"><span>♡</span><span>◉</span></div><img src="${IMG}sp${i+1}.jpg" alt="${p[0]}"><div class="info"><div class="name">${p[0]}</div><div class="bot"><div><div class="price">$14.99${p[1]?' <span class="old" style="text-decoration:line-through;font-size:14px">$20.99</span>':''}</div><div class="stars">${stars}</div></div><button class="bag" aria-label="Add to cart">${bag}</button></div></div></article></div>`).join('');
document.querySelectorAll('.pcard').forEach(c=>c.onclick=()=>{document.querySelectorAll('.pcard').forEach(x=>x.classList.remove('on'));c.classList.add('on')});
const cs=[['Fresh Fruit (25)',134],['Vegetables',150],['Cooking',54],['Snacks',47],['Beverages',43],['Beauty & Health',38],['Bread & Bakery',15]];
cats.innerHTML=cs.map((c,i)=>`<label class="opt ${i==1?'on':''}"><span class="mk"></span>${c[0]} <small>(${c[1]})</small></label>`).join('');
cats.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{cats.querySelectorAll('.opt').forEach(x=>x.classList.remove('on'));o.classList.add('on')});
const r=['5.0','4.0 & up','3.0 & up','2.0 & up','1.0 & up'];
rate.innerHTML=r.map((t,i)=>`<label class="opt sq ${i==1?'on':''}"><span class="mk"></span><span class="stars">${'★'.repeat(5-i)}<span style="color:#ccc">${'★'.repeat(i)}</span></span> <span>${t}</span></label>`).join('');
rate.querySelectorAll('.opt').forEach(o=>o.onclick=()=>o.classList.toggle('on'));
tags.innerHTML=['Healthy','Low fat','Vegetarian','Kid foods','Vitamins','Bread','Meat','Snacks','Tiffin','Launch','Dinner','Breackfast','Fruit'].map(t=>`<span class="${t=='Low fat'?'on':''}">${t}</span>`).join('');
tags.querySelectorAll('span').forEach(s=>s.onclick=()=>s.classList.toggle('on'));
sale.innerHTML=[['Red Capsicum','$32.00'],['Chanise Cabbage','$24.00'],['Green Capsicum','$32.00']].map((p,i)=>`<div class="mini ${i==1?'on':''}"><img src="${IMG}ss${i+1}.jpg" alt="${p[0]}"><div><small>${p[0]}</small><b class="price">${p[1]}</b> <span class="old" style="text-decoration:line-through">$20.99</span><div class="stars">${stars}</div></div></div>`).join('');
let cur=1;const pg=['‹',1,2,3,4,5,'...',21,'›'];
function drawPager(){pager.innerHTML=pg.map(p=>`<a class="${p==cur?'on':''} ${p=='›'||p=='‹'?'nx':''}" data-p="${p}">${p}</a>`).join('');pager.querySelectorAll('a').forEach(a=>a.onclick=()=>{const v=a.dataset.p;if(v=='›')cur=Math.min(cur+1,21);else if(v=='‹')cur=Math.max(cur-1,1);else if(v!='...')cur=+v;drawPager()})}
drawPager();
