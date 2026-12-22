/* International view of the normal website. Loaded by snippets/sf-destination.liquid for visitors outside Pakistan only.
   Every Rs amount on the page becomes: Pakistan price x 1.70, once, in the visitor's currency. No discounts, no checkout yet. */
(()=>{
const MARKUP=1.7;
const codes={"AC":"SHP","AD":"EUR","AE":"AED","AF":"AFN","AG":"XCD","AI":"XCD","AL":"ALL","AM":"AMD","AO":"AOA","AR":"ARS","AT":"EUR","AU":"AUD","AW":"AWG","AX":"EUR","AZ":"AZN","BA":"BAM","BB":"BBD","BD":"BDT","BE":"EUR","BF":"XOF","BG":"EUR","BH":"BHD","BI":"BIF","BJ":"XOF","BL":"EUR","BM":"BMD","BN":"BND","BO":"BOB","BQ":"USD","BR":"BRL","BS":"BSD","BT":"BTN","BW":"BWP","BY":"BYN","BZ":"BZD","CA":"CAD","CC":"AUD","CD":"CDF","CF":"XAF","CG":"XAF","CH":"CHF","CI":"XOF","CK":"NZD","CL":"CLP","CM":"XAF","CN":"CNY","CO":"COP","CR":"CRC","CV":"CVE","CW":"XCG","CX":"AUD","CY":"EUR","CZ":"CZK","DE":"EUR","DJ":"DJF","DK":"DKK","DM":"XCD","DO":"DOP","DZ":"DZD","EC":"USD","EE":"EUR","EG":"EGP","EH":"MAD","ER":"ERN","ES":"EUR","ET":"ETB","FI":"EUR","FJ":"FJD","FK":"FKP","FO":"DKK","FR":"EUR","GA":"XAF","GB":"GBP","GD":"XCD","GE":"GEL","GF":"EUR","GG":"GBP","GH":"GHS","GI":"GIP","GL":"DKK","GM":"GMD","GN":"GNF","GP":"EUR","GQ":"XAF","GR":"EUR","GS":"GBP","GT":"GTQ","GW":"XOF","GY":"GYD","HK":"HKD","HN":"HNL","HR":"EUR","HT":"HTG","HU":"HUF","ID":"IDR","IE":"EUR","IL":"ILS","IM":"GBP","IN":"INR","IO":"USD","IQ":"IQD","IS":"ISK","IT":"EUR","JE":"GBP","JM":"JMD","JO":"JOD","JP":"JPY","KE":"KES","KG":"KGS","KH":"KHR","KI":"AUD","KM":"KMF","KN":"XCD","KR":"KRW","KW":"KWD","KY":"KYD","KZ":"KZT","LA":"LAK","LB":"LBP","LC":"XCD","LI":"CHF","LK":"LKR","LR":"LRD","LS":"ZAR","LT":"EUR","LU":"EUR","LV":"EUR","LY":"LYD","MA":"MAD","MC":"EUR","MD":"MDL","ME":"EUR","MF":"EUR","MG":"MGA","MK":"MKD","ML":"XOF","MM":"MMK","MN":"MNT","MO":"MOP","MQ":"EUR","MR":"MRU","MS":"XCD","MT":"EUR","MU":"MUR","MV":"MVR","MW":"MWK","MX":"MXN","MY":"MYR","MZ":"MZN","NA":"NAD","NC":"XPF","NE":"XOF","NF":"AUD","NG":"NGN","NI":"NIO","NL":"EUR","NO":"NOK","NP":"NPR","NR":"AUD","NU":"NZD","NZ":"NZD","OM":"OMR","PA":"PAB","PE":"PEN","PF":"XPF","PG":"PGK","PH":"PHP","PL":"PLN","PM":"EUR","PN":"NZD","PS":"ILS","PT":"EUR","PY":"PYG","QA":"QAR","RE":"EUR","RO":"RON","RS":"RSD","RU":"RUB","RW":"RWF","SA":"SAR","SB":"SBD","SC":"SCR","SD":"SDG","SE":"SEK","SG":"SGD","SH":"SHP","SI":"EUR","SJ":"NOK","SK":"EUR","SL":"SLE","SM":"EUR","SN":"XOF","SO":"SOS","SR":"SRD","SS":"SSP","ST":"STN","SV":"USD","SX":"XCG","SZ":"SZL","TA":"GBP","TC":"USD","TD":"XAF","TF":"EUR","TG":"XOF","TH":"THB","TJ":"TJS","TK":"NZD","TL":"USD","TM":"TMT","TN":"TND","TO":"TOP","TR":"TRY","TT":"TTD","TV":"AUD","TW":"TWD","TZ":"TZS","UA":"UAH","UG":"UGX","UM":"USD","US":"USD","UY":"UYU","UZ":"UZS","VA":"EUR","VC":"XCD","VE":"VES","VG":"USD","VN":"VND","VU":"VUV","WF":"XPF","WS":"WST","XK":"EUR","YE":"YER","YT":"EUR","ZA":"ZAR","ZM":"ZMW","ZW":"USD"};
const region=window.sfRegion,root=document.documentElement,code=region.code;
let name=code;try{name=new Intl.DisplayNames('en',{type:'region'}).of(code)||code}catch{}

/* Pakistan-only parts of the page: tier discounts, the Rs price filter, ordering by WhatsApp, buttons that lead to the Rs checkout,
   and the shopping assistant app, which answers with Pakistan prices. */
const css=document.createElement('style');
css.textContent=`
.tier-pricing,.tier-details,.tier-table,.price__rrp,[data-tier-progress],[data-grid-msg],[data-custom-msg],
.custom-summary > .text-muted,[data-grid-submit],[data-custom-submit],[data-grid-wa],[data-custom-wa],.own-design .btn--wa,.os__btn[href*="wa.me"],.wa-float,
.fabric-prices th:nth-child(3),.fabric-prices td:nth-child(3),.facet:has(input[name*="price"]),#ads-agent-host{display:none!important}
.sf-closed{margin:0;padding:12px 14px;border:1px solid currentColor;border-radius:6px;text-align:center}
.sf-price{white-space:nowrap}
@media (max-width:749px){.announcement__inner:has(.sf-region) p:first-child{display:none}.sf-region{text-align:center}}
.sf-region button{background:none;border:0;padding:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer}`;
document.head.append(css);

/* Prices */
const MONEY=/(?:\bRs\.?|\bPKR|₨)\s*(\d[\d,]*(?:\.\d+)?)(?:(\s*(?:to|-|–)\s*)(\d[\d,]*(?:\.\d+)?)(?!\s*(?:pieces|suits|days|different|designs|%)))?/g;
const hasMoney=text=>text.search(MONEY)>=0;
const SKIP='script,style,noscript,template,textarea,.sf-price';
const parts=new WeakMap();
let rate=0,ccy='USD',format,digits=2,settled=false;
const cents=s=>Math.round(parseFloat(s.replace(/,/g,''))*100);
const local=c=>{const f=10**digits;return Math.round(c/100*MARKUP*rate*f+1e-7)/f};
const say=list=>!settled?'…':rate?format.format(list.reduce((sum,[c,n])=>sum+local(c)*n,0)):'Price pending';
/* Totals are the sum of the prices shown, so that they always add up. */
function linesOf(el){
 if(!el)return null;
 if(el.matches('[data-grid-total]')){
  const form=el.closest('form')||el.parentElement;
  return [...form.querySelectorAll('input[data-variant-id]')].map(i=>[Number(i.dataset.price)||0,Math.max(0,parseInt(i.value,10)||0)])
 }
 if(el.matches('[data-c-total]')){
  const form=el.closest('form'),on=n=>form.querySelector('input[name="'+n+'"]:checked')?.dataset||{};
  const n=Math.max(1,parseInt(form.querySelector('[data-custom-qty]').value,10)||1);
  return [on('id').price,on('properties[Fabric]').fee,on('properties[Stitching]').fee].map(c=>[Number(c)||0,n])
 }
 return null
}
function priceNode(list){const el=document.createElement('span');el.className='sf-price';parts.set(el,list);el.textContent=say(list);return el}
function convertText(node){
 const text=node.data;
 if(!hasMoney(text)||node.parentElement?.closest(SKIP))return;
 const lines=linesOf(node.parentElement),out=document.createDocumentFragment();let at=0;
 for(const m of text.matchAll(MONEY)){
  out.append(text.slice(at,m.index),priceNode(lines||[[cents(m[1]),1]]));
  if(m[3])out.append(m[2],priceNode([[cents(m[3]),1]]));
  at=m.index+m[0].length
 }
 out.append(text.slice(at));node.replaceWith(out)
}
function convert(host){
 if(host.nodeType===3){convertText(host);return}
 if(host.nodeType!==1||host.closest(SKIP))return;
 const walk=document.createTreeWalker(host,NodeFilter.SHOW_TEXT),found=[];
 while(walk.nextNode())found.push(walk.currentNode);
 found.forEach(convertText);
 for(const el of [host,...host.querySelectorAll('[aria-label],[title],[alt],[placeholder]')])for(const a of ['aria-label','title','alt','placeholder']){
  const v=el.getAttribute(a);if(v&&hasMoney(v))el.setAttribute(a,v.replace(MONEY,'').trim())
 }
}
const repaint=()=>document.querySelectorAll('.sf-price').forEach(el=>{const list=parts.get(el);if(list)el.textContent=say(list)});

/* Wording: sentences about Pakistan's quantity discounts, and Rs delivery costs, do not apply abroad. */
const DISCOUNT=/discount|\d\s?%\s*(?:off|less|lower|from|at|brings)|goes down by|lower price per|lower the price|costs? less(?: per (?:suit|piece))?:|orders of \d+, \d+ and \d+ pieces cost less|price tiers?|tier price|next level|comes off by itself|(?:send|share) (?:us )?(?:your|the|a) (?:list|order)\b[^.]*whatsapp|or send them on whatsapp/i;
const local_cost=s=>/(?:\bRs\b|PKR)/.test(s)&&/PostEx|weigh|deliver|courier/i.test(s);
const bad=s=>DISCOUNT.test(s)||local_cost(s);
function cut(el){
 const text=el.textContent;if(!bad(text))return;
 if(/^(H[1-6]|SUMMARY)$/.test(el.tagName)){(el.tagName==='SUMMARY'?el.closest('details'):el).remove();return}
 const drop=[];for(const m of text.matchAll(/[\s\S]*?(?:[.!?](?=\s|$)|$)/g))if(m[0]&&bad(m[0]))drop.push([m.index,m.index+m[0].length]);
 for(const [from,to] of drop.reverse()){
  const range=document.createRange(),walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let pos=0,open=false;
  while(walk.nextNode()){
   const n=walk.currentNode,end=pos+n.length;
   if(!open&&from<end){range.setStart(n,from-pos);open=true}
   if(open&&to<=end){range.setEnd(n,to-pos);break}
   pos=end
  }
  range.deleteContents()
 }
 if(!el.textContent.trim()&&!el.querySelector('img'))(el.closest('tr')||el.closest('details')||el).remove()
}
function reword(){
 const set=(el,text)=>{if(el)el.textContent=text};
 for(const a of document.querySelectorAll('a'))if(/^\s*(?:see )?price tiers\s*$/i.test(a.textContent))a.textContent='Wholesale';
 for(const item of document.querySelectorAll('.trust__item')){
  const title=item.querySelector('.trust__title'),text=item.querySelector('.trust__text');
  if(/tier/i.test(title?.textContent)){set(title,'Wholesale prices');set(text,'Shown in your local currency')}
  if(/pakistan/i.test(title?.textContent)){set(title,'International orders');set(text,'Checkout is not yet available')}
 }
 for(const step of document.querySelectorAll('.step__title'))if(/whatsapp/i.test(step.textContent)){
  const box=step.parentElement.querySelector('p');set(step,'Checkout');if(box&&box!==step)set(box,'International checkout is not yet available.')
 }
 for(const li of document.querySelectorAll('.product__assure li'))if(/lahore|postex/i.test(li.textContent))
  set(li.querySelector('span:last-child'),'International checkout is not yet available. Shipping is not included in the price.');
 document.querySelectorAll('main :is(p,li,td,summary,h2,h3,h4,h5,h6,.section__sub)').forEach(el=>{
  if(el.isConnected&&!el.closest('form,.product__assure,.trust,.card')&&!el.querySelector('p,li,table,div,form'))cut(el)
 })
}

/* Ordering stays closed until international checkout exists: the cart and checkout would charge the Pakistan price. */
const CLOSED='International checkout is not yet available.';
function close(){
 document.querySelectorAll('.order-grid__actions').forEach(el=>{
  if(!el.querySelector('[data-grid-submit],[data-custom-submit]'))return;
  const p=document.createElement('p');p.className='sf-closed';p.textContent=CLOSED;el.prepend(p)
 });
 const cart=document.querySelector('[data-cart]');
 if(cart){
  const h=document.createElement('h1'),p=document.createElement('p'),a=document.createElement('a');
  h.textContent=cart.querySelector('h1')?.textContent||'Your order';p.textContent=CLOSED+' You can see every design with its price for '+name+'.';
  a.className='btn';a.href='/collections/all';a.textContent='See all designs';cart.replaceChildren(h,p,a)
 }
 const stop=e=>{e.preventDefault();e.stopImmediatePropagation()};
 document.addEventListener('submit',e=>{if(e.target.matches?.('[data-order-grid],[data-quick-order],[data-custom-form],[action*="/cart"],[action*="/checkout"]'))stop(e)},true);
 document.addEventListener('click',e=>{if(e.target.closest?.('a[href*="/checkout"],[name="checkout"]'))stop(e)},true)
}

/* The bar at the top names the country and currency. */
let line;
function bar(){
 let host=document.querySelector('.announcement__inner');
 if(!host){host=document.createElement('div');host.className='announcement';document.body.prepend(host)}
 const a=document.createElement('p'),b=document.createElement('p'),change=document.createElement('button');
 a.textContent='Wholesale only: minimum 12 pieces per order.';
 b.className='sf-region';line=document.createElement('span');
 change.type='button';change.textContent='Change country';change.onclick=()=>region.change();
 b.append(line,' ',change);host.replaceChildren(a,b);label()
}
const label=()=>{if(line)line.textContent=name+': '+(!settled||rate?'estimated prices in '+ccy+'.':'local prices are not available right now.')+' '+CLOSED};

/* Exchange rates */
const fresh=r=>r?.base_code==='PKR'&&r.rates?.PKR===1&&Math.abs(Date.now()/1000-r.time_last_update_unix)<172800;
function stored(){try{const r=JSON.parse(localStorage.getItem('sf.fx.1'));return fresh(r)?r:null}catch{return null}}
async function rates(){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),6000);
 try{
  const r=await(await fetch('https://open.er-api.com/v6/latest/PKR',{referrerPolicy:'no-referrer',credentials:'omit',signal:ctrl.signal})).json();
  if(!fresh(r))return null;
  try{localStorage.setItem('sf.fx.1',JSON.stringify(r))}catch{}
  return r
 }catch{return null}finally{clearTimeout(timer)}
}
function use(r){
 settled=true;rate=0;
 /* If Shopify itself already prices this page for another market, adding the markup here would count it twice. */
 if(r&&region.currency==='PKR'&&region.country==='PK'){
  ccy=r.rates[codes[code]]>0?codes[code]:'USD';
  const v=r.rates[ccy];
  if(Number.isFinite(v)&&v>0){
   rate=v;format=new Intl.NumberFormat('en',{style:'currency',currency:ccy,currencyDisplay:'code'});
   digits=format.resolvedOptions().maximumFractionDigits
  }
 }
 repaint();label()
}
ccy=codes[code]||'USD';
const saved=stored();
if(saved)use(saved);
const pending=saved?null:rates();

function start(){
 try{
  bar();reword();close();convert(document.body);
  new MutationObserver(list=>{for(const m of list){
   if(m.type==='characterData')convertText(m.target);
   else for(const n of m.addedNodes)if(n.isConnected)convert(n)
  }}).observe(document.body,{childList:true,subtree:true,characterData:true})
 }catch(e){root.setAttribute('data-sf-fail','');throw e}
 root.removeAttribute('data-sf-wait');
 pending?.then(use)
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()
})();

