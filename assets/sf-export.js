(()=>{
const codes={"AC":"SHP","AD":"EUR","AE":"AED","AF":"AFN","AG":"XCD","AI":"XCD","AL":"ALL","AM":"AMD","AO":"AOA","AR":"ARS","AT":"EUR","AU":"AUD","AW":"AWG","AX":"EUR","AZ":"AZN","BA":"BAM","BB":"BBD","BD":"BDT","BE":"EUR","BF":"XOF","BG":"EUR","BH":"BHD","BI":"BIF","BJ":"XOF","BL":"EUR","BM":"BMD","BN":"BND","BO":"BOB","BQ":"USD","BR":"BRL","BS":"BSD","BT":"BTN","BW":"BWP","BY":"BYN","BZ":"BZD","CA":"CAD","CC":"AUD","CD":"CDF","CF":"XAF","CG":"XAF","CH":"CHF","CI":"XOF","CK":"NZD","CL":"CLP","CM":"XAF","CN":"CNY","CO":"COP","CR":"CRC","CV":"CVE","CW":"XCG","CX":"AUD","CY":"EUR","CZ":"CZK","DE":"EUR","DJ":"DJF","DK":"DKK","DM":"XCD","DO":"DOP","DZ":"DZD","EC":"USD","EE":"EUR","EG":"EGP","EH":"MAD","ER":"ERN","ES":"EUR","ET":"ETB","FI":"EUR","FJ":"FJD","FK":"FKP","FO":"DKK","FR":"EUR","GA":"XAF","GB":"GBP","GD":"XCD","GE":"GEL","GF":"EUR","GG":"GBP","GH":"GHS","GI":"GIP","GL":"DKK","GM":"GMD","GN":"GNF","GP":"EUR","GQ":"XAF","GR":"EUR","GS":"GBP","GT":"GTQ","GW":"XOF","GY":"GYD","HK":"HKD","HN":"HNL","HR":"EUR","HT":"HTG","HU":"HUF","ID":"IDR","IE":"EUR","IL":"ILS","IM":"GBP","IN":"INR","IO":"USD","IQ":"IQD","IS":"ISK","IT":"EUR","JE":"GBP","JM":"JMD","JO":"JOD","JP":"JPY","KE":"KES","KG":"KGS","KH":"KHR","KI":"AUD","KM":"KMF","KN":"XCD","KR":"KRW","KW":"KWD","KY":"KYD","KZ":"KZT","LA":"LAK","LB":"LBP","LC":"XCD","LI":"CHF","LK":"LKR","LR":"LRD","LS":"ZAR","LT":"EUR","LU":"EUR","LV":"EUR","LY":"LYD","MA":"MAD","MC":"EUR","MD":"MDL","ME":"EUR","MF":"EUR","MG":"MGA","MK":"MKD","ML":"XOF","MM":"MMK","MN":"MNT","MO":"MOP","MQ":"EUR","MR":"MRU","MS":"XCD","MT":"EUR","MU":"MUR","MV":"MVR","MW":"MWK","MX":"MXN","MY":"MYR","MZ":"MZN","NA":"NAD","NC":"XPF","NE":"XOF","NF":"AUD","NG":"NGN","NI":"NIO","NL":"EUR","NO":"NOK","NP":"NPR","NR":"AUD","NU":"NZD","NZ":"NZD","OM":"OMR","PA":"PAB","PE":"PEN","PF":"XPF","PG":"PGK","PH":"PHP","PL":"PLN","PM":"EUR","PN":"NZD","PS":"ILS","PT":"EUR","PY":"PYG","QA":"QAR","RE":"EUR","RO":"RON","RS":"RSD","RU":"RUB","RW":"RWF","SA":"SAR","SB":"SBD","SC":"SCR","SD":"SDG","SE":"SEK","SG":"SGD","SH":"SHP","SI":"EUR","SJ":"NOK","SK":"EUR","SL":"SLE","SM":"EUR","SN":"XOF","SO":"SOS","SR":"SRD","SS":"SSP","ST":"STN","SV":"USD","SX":"XCG","SZ":"SZL","TA":"GBP","TC":"USD","TD":"XAF","TF":"EUR","TG":"XOF","TH":"THB","TJ":"TJS","TK":"NZD","TL":"USD","TM":"TMT","TN":"TND","TO":"TOP","TR":"TRY","TT":"TTD","TV":"AUD","TW":"TWD","TZ":"TZS","UA":"UAH","UG":"UGX","UM":"USD","US":"USD","UY":"UYU","UZ":"UZS","VA":"EUR","VC":"XCD","VE":"VES","VG":"USD","VN":"VND","VU":"VUV","WF":"XPF","WS":"WST","XK":"EUR","YE":"YER","YT":"EUR","ZA":"ZAR","ZM":"ZMW","ZW":"USD"},el=id=>document.getElementById(id),country=el('country'),grid=el('grid'),shop=el('shop'),note=el('rate'),search=el('find'),params=new URLSearchParams(location.search),ctx=document.currentScript.dataset;
const products=JSON.parse(el('stock').textContent).filter(p=>!/^custom order fees?$/i.test(p.title.trim())).sort((a,b)=>Number(b.variants.some(v=>v.available))-Number(a.variants.some(v=>v.available))),names=typeof Intl.DisplayNames==='function'?new Intl.DisplayNames('en',{type:'region'}):null;
const name=c=>names?.of(c)||c;
for(const c of ['PK',...Object.keys(codes).sort((a,b)=>name(a).localeCompare(name(b)))])country.add(new Option(name(c),c));
const create=(tag,host,txt)=>{const n=document.createElement(tag);host.append(n);if(txt)n.textContent=txt;return n};
let fx,ccy='USD',limit=12;
const optionName=v=>(v.name==='Default Title'?'Standard':v.name)+(v.available?'':' · Sold out');
const priceText=(p,v)=>v.available?(fx&&v.amount>0?new Intl.NumberFormat('en',{style:'currency',currency:ccy,currencyDisplay:'code'}).format(v.amount/100*fx):'Price pending')+(p.booking?' · Booking':''):'Sold out';
/* Product view: opens over the catalogue, so the visitor never reaches a page with Pakistan prices. */
const view=el('view'),vPhoto=el('view-photo'),vThumbs=el('view-thumbs'),vOption=el('view-option'),vText=el('view-text');
const large=u=>u.replace(/([?&]width=)\d+/,(m,key)=>key+'1080'),details={};
/* Lines about Pakistan-only terms (local prices, discounts, delivery, WhatsApp, phone numbers) are left out. */
const localOnly=/wholesale sourcing in pakistan|whats\s?app|wa\.me|\brs\.?\s?\d|\bpkr\b|rupee|discount|% ?off|\bdeliver|\bshipping\b|\bcod\b|cash on|\+?92[\s-]?3\d\d|\b03\d\d/i;
let shown=null;
function viewPhoto(src){vPhoto.hidden=!src;if(!src)return;vPhoto.src=large(src);for(const b of vThumbs.children)b.setAttribute('aria-current',String(b.dataset.src===src))}
function viewPrice(){if(shown)el('view-price').textContent=priceText(shown,shown.variants[vOption.selectedIndex])}
async function viewText(p){
 vText.replaceChildren();
 try{
  if(!details[p.handle]){const res=await fetch('/products/'+encodeURIComponent(p.handle)+'.js');if(!res.ok)throw Error();
   const body=new DOMParser().parseFromString((await res.json()).description||'','text/html').body;
   details[p.handle]=[...body.querySelectorAll('p,li,h2,h3,h4,h5,h6')].filter(n=>!n.querySelector('p,li')).map(n=>n.textContent.replace(/\s+/g,' ').trim()).filter(t=>t&&!localOnly.test(t))}
  if(shown!==p)return;
  for(const t of details[p.handle])create('p',vText,t)
 }catch{}
}
function openView(p,index){
 shown=p;el('view-name').textContent=p.title;
 vOption.replaceChildren(...p.variants.map((v,j)=>new Option(optionName(v),j)));vOption.selectedIndex=index;
 vThumbs.replaceChildren();
 if(p.photos.length>1)p.photos.forEach((src,j)=>{const b=create('button',vThumbs),pic=create('img',b);b.type='button';b.dataset.src=src;b.setAttribute('aria-label','Photo '+(j+1)+' of '+p.photos.length);pic.src=src;pic.alt='';b.onclick=()=>viewPhoto(src)});
 vPhoto.alt=p.title;viewPhoto(p.variants[index].photo||p.photos[0]);viewPrice();viewText(p);
 if(!view.open){history.pushState({sfView:true},'');view.showModal?view.showModal():view.setAttribute('open','')}
 view.scrollTop=0
}
function hideView(){shown=null;if(view.open){view.close?view.close():view.removeAttribute('open')}}
const closeView=()=>history.state?.sfView?history.back():hideView();
vOption.onchange=()=>{viewPrice();const v=shown?.variants[vOption.selectedIndex];if(v?.photo)viewPhoto(v.photo)};
el('view-close').onclick=closeView;
view.addEventListener('cancel',e=>{e.preventDefault();closeView()});
view.addEventListener('click',e=>{if(e.target===view)closeView()});
window.addEventListener('popstate',hideView);
function paint(){
 const q=search.value.trim().toLowerCase(),matches=products.filter(p=>[p.handle,p.title,...p.variants.map(v=>v.name)].join(' ').toLowerCase().includes(q));
 grid.replaceChildren();el('total').textContent=matches.length?matches.length+' designs':'No matches. Try another design or colour.';
 viewPrice();
 el('more').hidden=matches.length<=limit;for(const p of matches.slice(0,limit)){
 const card=create('article',grid),frame=create('figure',card),pic=create('img',frame);
 pic.loading='eager';pic.alt=p.title;let i=0;
 if(p.photos.length)pic.src=p.photos[0];else frame.hidden=true;
 if(p.photos.length>1){const more=create('button',frame,'1 / '+p.photos.length+' ›');more.setAttribute('aria-label','Next photo of '+p.title);more.onclick=()=>{i=(i+1)%p.photos.length;pic.src=p.photos[i];more.textContent=(i+1)+' / '+p.photos.length+' ›'}}
 const open=()=>openView(p,select.selectedIndex);
 const title=create('button',create('h2',card),p.title);title.type='button';title.onclick=open;pic.onclick=open;
 const select=create('select',card);select.setAttribute('aria-label','Options for '+p.title);
 p.variants.forEach((v,j)=>select.add(new Option(optionName(v),j)));
 select.selectedIndex=Math.max(0,p.variants.findIndex(v=>v.available));const price=create('output',card);const go=create('button',card,'View details');go.type='button';go.setAttribute('aria-label','View details of '+p.title);go.onclick=open;
 function update(){const v=p.variants[select.selectedIndex];if(!v)return;
 price.textContent=priceText(p,v);
 if(v.photo){pic.src=v.photo;i=p.photos.indexOf(v.photo);const btn=frame.querySelector?.('button');if(btn)btn.textContent=i<0?'More photos ›':(i+1)+' / '+p.photos.length+' ›'}}
 select.onchange=update;update();
 }}
function fresh(r){return r?.base_code==='PKR'&&r.rates?.PKR===1&&Math.abs(Date.now()/1000-r.time_last_update_unix)<172800}
async function rates(){
 try{const cached=JSON.parse(localStorage.getItem('sf.fx.1'));if(fresh(cached))return cached}catch{}
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),4800);
 try{const res=await fetch('https://open.er-api.com/v6/latest/PKR',{referrerPolicy:'no-referrer',credentials:'omit',signal:ctrl.signal});
 const data=await res.json();if(!fresh(data))throw Error();
 try{localStorage.setItem('sf.fx.1',JSON.stringify(data))}catch{}
 return data}finally{clearTimeout(timer)}
}
let run=0;
async function show(){
 const current=++run,c=country.value;shop.hidden=true;fx=null;grid.replaceChildren();
 el('pick').hidden=!!c;el('change').hidden=!c;
 if(!c){note.textContent='Select your delivery country to see estimates.';return}
 if(c==='PK'){window.sfRegion.target(c);return}
 if(params.has('ship')){params.delete('ship');try{history.replaceState(null,'','?'+params)}catch{}}
 note.textContent='Checking exchange rates…';paint();shop.hidden=false;
 try{if(ctx.currency!=='PKR'||ctx.country!=='PK')throw Error();
 const r=await rates();if(current!==run)return;
 ccy=r.rates[codes[c]]>0?codes[c]:'USD';
 const rate=r.rates[ccy];if(!Number.isFinite(rate)||rate<=0||ccy==='PKR')throw Error();
 fx=rate;note.textContent='Estimated prices in '+ccy+' per piece · Rates dated '+new Date(r.time_last_update_unix*1000).toISOString().slice(0,10)+'. International checkout is not yet available.'
 }catch{if(current!==run)return;fx=null;ccy='USD';note.textContent='Local prices are temporarily unavailable. Please refresh later. International checkout is closed.'}
 paint();shop.hidden=false
}
country.onchange=()=>{window.sfRegion.remember(country.value,true);return show()};search.oninput=()=>{limit=12;paint()};el('more').onclick=()=>{limit+=12;paint()};
const focus=products.find(p=>p.handle===params.get('design'));if(focus)products.unshift(...products.splice(products.indexOf(focus),1));
el('change').onclick=()=>{el('pick').hidden=false;country.focus();country.scrollIntoView({block:'center'})};
function start(){country.value=window.sfRegion.code;show()}
if(window.sfRegion?.code)start();else window.addEventListener('sf-region-ready',start,{once:true})
})();
