// Community Resource map (tender T-20260481 §3.3): map pins and a synchronised, searchable, filterable list.
// Leaflet + OpenStreetMap tiles (no API key). If the map library or tiles fail, the list still works on its own.
import {boot,t,tx,esc,icon,arrow,home,lang,PLACES,CATEGORIES,DISTRICTS} from './core.js?v=healthy-futures-brief-21';
import {drawPins} from '../shared/pins.js?v=healthy-futures-brief-21';
const urlCat=new URLSearchParams(location.search).get('cat');
const state={q:'',cat:CATEGORIES.includes(urlCat)?urlCat:'all',district:'all',view:'both',selected:null};
let map=null, markers={}, layer=null, popupFor=null, shown=[];

const matches=p=>{
 const q=state.q.trim().toLocaleLowerCase();
 const text=['en','hant','hans'].map(l=>`${p.name[l]} ${p.desc[l]} ${p.services[l]} ${DISTRICTS[p.district][l]}`).join(' ').toLocaleLowerCase();
 return (!q||text.includes(q))&&(state.cat==='all'||p.cat===state.cat)&&(state.district==='all'||p.district===state.district);
};
const number=p=>PLACES.indexOf(p)+1;

function card(p){
 return `<li><article class="place-card${state.selected===p.id?' is-selected':''}" id="card-${p.id}" data-place="${p.id}"><span class="place-number" aria-hidden="true">${number(p)}</span><div><p class="category-label">${esc(t('cat.'+p.cat))}</p><h2>${esc(tx(p.name))}</h2><p class="place-address">${icon('map-pin')}${esc(tx(p.address))}</p><div class="place-actions">${map?`<button type="button" class="text-button" data-show="${p.id}">${esc(t('map.showOnMap'))}</button>`:''}<a class="button button-outline" href="v2-place.html?id=${p.id}&lang=${lang}">${esc(t('map.details'))}<span class="sr-only">: ${esc(tx(p.name))}</span>${arrow()}</a></div></div></article></li>`;
}
function select(id,{pan=false,scroll=false}={}){
 state.selected=id;
 document.querySelectorAll('.place-card').forEach(c=>c.classList.toggle('is-selected',c.dataset.place===id));
 Object.entries(markers).forEach(([key,m])=>m.getElement()?.classList.toggle('is-selected',key===id));
 const p=PLACES.find(x=>x.id===id);
 if(map&&pan){popupFor=id;map.setView([p.lat,p.lng],Math.max(map.getZoom(),16));redraw();}
 if(scroll)document.getElementById('card-'+id)?.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
function update(){
 const list=PLACES.filter(matches);
 document.getElementById('place-count').textContent=t('map.count',{n:list.length});
 document.getElementById('place-list').innerHTML=list.length?list.map(card).join(''):`<li class="empty-state">${esc(t('map.none'))}</li>`;
 if(!map)return;
 shown=list;
 if(list.length)map.fitBounds(list.map(p=>[p.lat,p.lng]),{padding:[40,40],maxZoom:14});
 redraw();
 if(state.selected&&!list.some(p=>p.id===state.selected))state.selected=null;
 select(state.selected);
}
function initMap(){
 map?.remove();map=null;markers={};
 const box=document.getElementById('resource-map');
 if(!window.L){box.innerHTML=`<p class="map-fallback">${icon('warning-circle')}${esc(t('map.unavailable'))}</p>`;return;}
 map=L.map(box,{scrollWheelZoom:false});
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
 layer=L.layerGroup().addTo(map);
 map.on('zoomend',redraw);
}
// Pins that would overlap are grouped (shared/pins.js); every pin is 44px.
function redraw(){
 if(!map)return;
 markers=drawPins(map,layer,shown,{pinClass:'map-pin',number,label:p=>tx(p.name),groupLabel:n=>t('map.group',{n}),onPick:p=>select(p.id,{scroll:true})});
 Object.entries(markers).forEach(([id,m])=>{const p=PLACES.find(x=>x.id===id);m.bindPopup(`<strong>${esc(tx(p.name))}</strong><br>${esc(t('cat.'+p.cat))}<br><a href="v2-place.html?id=${p.id}&lang=${lang}">${esc(t('map.details'))}</a>`);m.getElement()?.classList.toggle('is-selected',id===state.selected);});
 if(popupFor&&markers[popupFor]){markers[popupFor].openPopup();popupFor=null;}
}
function render(){
 document.title=`${t('map.title')} | MHAP`;
 const opts=(all,items)=>`<option value="all">${esc(all)}</option>${items.map(([v,l])=>`<option value="${v}">${esc(l)}</option>`).join('')}`;
 document.getElementById('main').innerHTML=`<section class="map-page wrap">
  <nav class="breadcrumb" aria-label="${esc(t('ui.breadcrumb'))}"><a href="${home()}">${esc(t('nav.home'))}</a><span aria-hidden="true">/</span><a href="${home('resources')}">${esc(t('nav.resources'))}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(t('map.title'))}</span></nav>
  <h1>${esc(t('map.title'))}</h1><p class="map-intro">${esc(t('map.intro'))}</p>
  <form class="map-filters" role="search" id="map-form">
   <div class="map-field map-search"><label for="place-q">${esc(t('map.search'))}</label><input type="search" id="place-q" value="${esc(state.q)}" autocomplete="off"></div>
   <div class="map-field"><label for="place-cat">${esc(t('map.type'))}</label><div class="resource-select"><select id="place-cat">${opts(t('map.allTypes'),CATEGORIES.map(c=>[c,t('cat.'+c)]))}</select>${icon('caret-right')}</div></div>
   <div class="map-field"><label for="place-district">${esc(t('map.district'))}</label><div class="resource-select"><select id="place-district">${opts(t('map.allDistricts'),Object.keys(DISTRICTS).map(d=>[d,tx(DISTRICTS[d])]))}</select>${icon('caret-right')}</div></div>
   <button type="reset" class="button button-outline map-clear">${esc(t('map.clear'))}</button>
  </form>
  <div class="map-toolbar"><p class="event-count" id="place-count" aria-live="polite"></p><div class="event-filters" role="group" aria-label="${esc(t('map.view'))}"><button type="button" data-view="both" aria-pressed="${state.view==='both'}">${esc(t('map.viewBoth'))}</button><button type="button" data-view="list" aria-pressed="${state.view==='list'}">${esc(t('map.viewList'))}</button></div></div>
  <div class="map-layout${state.view==='list'?' list-only':''}"><ol class="place-list" id="place-list"></ol><div class="map-frame"><div id="resource-map" role="region" aria-label="${esc(t('map.region'))}"></div></div></div>
  <p class="sample-note">${esc(t('map.sample'))}</p></section>`;
 document.getElementById('place-cat').value=state.cat;
 document.getElementById('place-district').value=state.district;
 initMap();update();
 if(focusPlace){select(focusPlace,{pan:true,scroll:true});focusPlace=null;}
}
let focusPlace=new URLSearchParams(location.search).get('place');
boot(render);
document.addEventListener('input',e=>{if(e.target.id==='place-q'){state.q=e.target.value;update();}});
document.addEventListener('change',e=>{if(e.target.id==='place-cat'){state.cat=e.target.value;update();}if(e.target.id==='place-district'){state.district=e.target.value;update();}});
document.addEventListener('submit',e=>{if(e.target.id==='map-form')e.preventDefault();});
document.addEventListener('reset',e=>{if(e.target.id!=='map-form')return;Object.assign(state,{q:'',cat:'all',district:'all'});setTimeout(update);});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-show],[data-view],.place-card');if(!b)return;
 if(b.dataset.show)select(b.dataset.show,{pan:true});
 else if(b.dataset.view){state.view=b.dataset.view;document.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelector('.map-layout').classList.toggle('list-only',state.view==='list');map?.invalidateSize();}
 else if(b.classList.contains('place-card')&&!e.target.closest('a,button'))select(b.dataset.place,{pan:true});
});
