const IMG='images/',stars='★★★★<span style="color:#ccc">★</span>',bag='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8h14l-1 12H6zM9 8a3 3 0 016 0"/></svg>';
document.querySelectorAll('[data-products]').forEach(row=>{
 row.innerHTML=row.dataset.products.split(',').map((n,i)=>`<div class="col"><article class="pcard ${i==3?'on':''}"><img src="${IMG}p${i+1}.jpg" alt="${n}"><div class="name">${n}</div><div class="bot"><div><div class="price">$14.99</div><div class="stars">${stars}</div></div><button class="bag" aria-label="Add to cart">${bag}</button></div></article></div>`).join('');
 row.querySelectorAll('.pcard').forEach(c=>c.onclick=()=>{row.querySelectorAll('.pcard').forEach(x=>x.classList.remove('on'));c.classList.add('on')});
});
const lists=[[['Green Apple','$14.99'],['Indian Malta',''],['Green Lettuce','$14.99']],[['Eggplant','$14.99'],['Red Capsicum','$14.99'],['Red Tomatos','$14.99']],[['Big Potatos','$14.99'],['Corn','$14.99'],['Fresh cauliflower','$14.99']]];
document.querySelectorAll('[data-mini]').forEach(el=>{const k=+el.dataset.mini;
 el.innerHTML=lists[k].map((p,r)=>`<div class="mini ${k==0&&r<2?'on':''}"><img src="${IMG}d${k}${r}.jpg" alt="${p[0]}"><div><small>${p[0]}</small>${p[1]?`<b class="price">${p[1]}</b>${(k==1&&r==1)||(k==2&&r==1)?' <span class="old">$20.99</span>':''}<div class="stars">${stars}</div>`:`<span class="bag d-inline-grid" style="background:var(--green);color:#fff">${bag}</span>`}</div></div>`).join('')});
const cats=[['Vegetables',165],['Fresh Fruit',137],['River Fish',34],['Meat',165],['Water and Drinks',48],['Snacks',165]];
catRow.innerHTML=cats.map((c,i)=>`<div class="cat ${i==0?'on':''}"><img src="${IMG}cat${i+1}.jpg" alt="${c[0]}"><b>${c[0]}</b><small>${c[1]} Products</small></div>`).join('');
document.querySelectorAll('[data-scroll]').forEach(b=>b.onclick=()=>catRow.scrollBy({left:b.dataset.scroll*catRow.clientWidth/2}));
const t=[['Robert Fox'],['Dianne Russell'],['Eleanor Pena']];
testi.innerHTML=t.map((p,i)=>`<div class="col-lg-4"><div class="tcard"><span class="q">❝</span><p>Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget</p><div class="d-flex justify-content-between align-items-center"><div class="d-flex gap-2 align-items-center"><img src="${IMG}av${i+1}.jpg" alt="${p[0]}"><div><b class="small">${p[0]}</b><br><small class="muted">Customer</small></div></div><span class="stars" style="font-size:14px">★★★★★</span></div></div></div>`).join('');
document.querySelectorAll('[data-tscroll]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tscroll]').forEach(x=>x.classList.toggle('on',x===b))});
insta.innerHTML=[1,2,3,4,5,6].map(i=>`<div class="col-4 col-md-2"><img src="${IMG}ig${i}.jpg" alt="Instagram ${i}"></div>`).join('');
