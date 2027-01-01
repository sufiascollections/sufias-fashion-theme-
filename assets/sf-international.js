/* International view of the normal website. Loaded by snippets/sf-destination.liquid for visitors outside Pakistan only.
   Every Rs amount on the page becomes: Pakistan price x 1.80, once, in the visitor's currency. No discounts. */
(()=>{
const MARKUP=1.8;
const codes={"AC":"SHP","AD":"EUR","AE":"AED","AF":"AFN","AG":"XCD","AI":"XCD","AL":"ALL","AM":"AMD","AO":"AOA","AR":"ARS","AT":"EUR","AU":"AUD","AW":"AWG","AX":"EUR","AZ":"AZN","BA":"BAM","BB":"BBD","BD":"BDT","BE":"EUR","BF":"XOF","BG":"EUR","BH":"BHD","BI":"BIF","BJ":"XOF","BL":"EUR","BM":"BMD","BN":"BND","BO":"BOB","BQ":"USD","BR":"BRL","BS":"BSD","BT":"BTN","BW":"BWP","BY":"BYN","BZ":"BZD","CA":"CAD","CC":"AUD","CD":"CDF","CF":"XAF","CG":"XAF","CH":"CHF","CI":"XOF","CK":"NZD","CL":"CLP","CM":"XAF","CN":"CNY","CO":"COP","CR":"CRC","CV":"CVE","CW":"XCG","CX":"AUD","CY":"EUR","CZ":"CZK","DE":"EUR","DJ":"DJF","DK":"DKK","DM":"XCD","DO":"DOP","DZ":"DZD","EC":"USD","EE":"EUR","EG":"EGP","EH":"MAD","ER":"ERN","ES":"EUR","ET":"ETB","FI":"EUR","FJ":"FJD","FK":"FKP","FO":"DKK","FR":"EUR","GA":"XAF","GB":"GBP","GD":"XCD","GE":"GEL","GF":"EUR","GG":"GBP","GH":"GHS","GI":"GIP","GL":"DKK","GM":"GMD","GN":"GNF","GP":"EUR","GQ":"XAF","GR":"EUR","GS":"GBP","GT":"GTQ","GW":"XOF","GY":"GYD","HK":"HKD","HN":"HNL","HR":"EUR","HT":"HTG","HU":"HUF","ID":"IDR","IE":"EUR","IL":"ILS","IM":"GBP","IN":"INR","IO":"USD","IQ":"IQD","IS":"ISK","IT":"EUR","JE":"GBP","JM":"JMD","JO":"JOD","JP":"JPY","KE":"KES","KG":"KGS","KH":"KHR","KI":"AUD","KM":"KMF","KN":"XCD","KR":"KRW","KW":"KWD","KY":"KYD","KZ":"KZT","LA":"LAK","LB":"LBP","LC":"XCD","LI":"CHF","LK":"LKR","LR":"LRD","LS":"ZAR","LT":"EUR","LU":"EUR","LV":"EUR","LY":"LYD","MA":"MAD","MC":"EUR","MD":"MDL","ME":"EUR","MF":"EUR","MG":"MGA","MK":"MKD","ML":"XOF","MM":"MMK","MN":"MNT","MO":"MOP","MQ":"EUR","MR":"MRU","MS":"XCD","MT":"EUR","MU":"MUR","MV":"MVR","MW":"MWK","MX":"MXN","MY":"MYR","MZ":"MZN","NA":"NAD","NC":"XPF","NE":"XOF","NF":"AUD","NG":"NGN","NI":"NIO","NL":"EUR","NO":"NOK","NP":"NPR","NR":"AUD","NU":"NZD","NZ":"NZD","OM":"OMR","PA":"PAB","PE":"PEN","PF":"XPF","PG":"PGK","PH":"PHP","PL":"PLN","PM":"EUR","PN":"NZD","PS":"ILS","PT":"EUR","PY":"PYG","QA":"QAR","RE":"EUR","RO":"RON","RS":"RSD","RU":"RUB","RW":"RWF","SA":"SAR","SB":"SBD","SC":"SCR","SD":"SDG","SE":"SEK","SG":"SGD","SH":"SHP","SI":"EUR","SJ":"NOK","SK":"EUR","SL":"SLE","SM":"EUR","SN":"XOF","SO":"SOS","SR":"SRD","SS":"SSP","ST":"STN","SV":"USD","SX":"XCG","SZ":"SZL","TA":"GBP","TC":"USD","TD":"XAF","TF":"EUR","TG":"XOF","TH":"THB","TJ":"TJS","TK":"NZD","TL":"USD","TM":"TMT","TN":"TND","TO":"TOP","TR":"TRY","TT":"TTD","TV":"AUD","TW":"TWD","TZ":"TZS","UA":"UAH","UG":"UGX","UM":"USD","US":"USD","UY":"UYU","UZ":"UZS","VA":"EUR","VC":"XCD","VE":"VES","VG":"USD","VN":"VND","VU":"VUV","WF":"XPF","WS":"WST","XK":"EUR","YE":"YER","YT":"EUR","ZA":"ZAR","ZM":"ZMW","ZW":"USD"};
/* A VPN changes the connection's country, not the device's clock. When no place in the connection's country has the clock that the device
   shows, the device's own country is used. An unknown clock (UTC, privacy browsers) says nothing, so the connection counts. */
const ZONES='AD Europe/Andorra|AE Asia/Dubai|AF Asia/Kabul|AG America/Antigua|AI America/Anguilla|AL Europe/Tirane|AM Asia/Yerevan|AO Africa/Luanda|AR America/Argentina/Buenos_Aires America/Argentina/Catamarca America/Argentina/ComodRivadavia America/Argentina/Cordoba America/Argentina/Jujuy America/Argentina/La_Rioja America/Argentina/Mendoza America/Argentina/Rio_Gallegos America/Argentina/Salta America/Argentina/San_Juan America/Argentina/San_Luis America/Argentina/Tucuman America/Argentina/Ushuaia America/Buenos_Aires America/Catamarca America/Cordoba America/Jujuy America/Mendoza America/Rosario|AS Pacific/Pago_Pago Pacific/Samoa|AT Europe/Vienna|AU Antarctica/Macquarie Australia/ACT Australia/Adelaide Australia/Brisbane Australia/Broken_Hill Australia/Canberra Australia/Currie Australia/Darwin Australia/Eucla Australia/Hobart Australia/LHI Australia/Lindeman Australia/Lord_Howe Australia/Melbourne Australia/NSW Australia/North Australia/Perth Australia/Queensland Australia/South Australia/Sydney Australia/Tasmania Australia/Victoria Australia/West Australia/Yancowinna|AW America/Aruba|AX Europe/Mariehamn|AZ Asia/Baku|BA Europe/Sarajevo|BB America/Barbados|BD Asia/Dacca Asia/Dhaka|BE Europe/Brussels|BF Africa/Ouagadougou|BG Europe/Sofia|BH Asia/Bahrain|BI Africa/Bujumbura|BJ Africa/Porto-Novo|BL America/St_Barthelemy|BM Atlantic/Bermuda|BN Asia/Brunei|BO America/La_Paz|BQ America/Kralendijk|BR America/Araguaina America/Bahia America/Belem America/Boa_Vista America/Campo_Grande America/Cuiaba America/Eirunepe America/Fortaleza America/Maceio America/Manaus America/Noronha America/Porto_Acre America/Porto_Velho America/Recife America/Rio_Branco America/Santarem America/Sao_Paulo|BS America/Nassau|BT Asia/Thimbu Asia/Thimphu|BW Africa/Gaborone|BY Europe/Minsk|BZ America/Belize|CA America/Atikokan America/Blanc-Sablon America/Cambridge_Bay America/Coral_Harbour America/Creston America/Dawson America/Dawson_Creek America/Edmonton America/Fort_Nelson America/Glace_Bay America/Goose_Bay America/Halifax America/Inuvik America/Iqaluit America/Moncton America/Montreal America/Nipigon America/Pangnirtung America/Rainy_River America/Rankin_Inlet America/Regina America/Resolute America/St_Johns America/Swift_Current America/Thunder_Bay America/Toronto America/Vancouver America/Whitehorse America/Winnipeg America/Yellowknife|CC Indian/Cocos|CD Africa/Kinshasa Africa/Lubumbashi|CF Africa/Bangui|CG Africa/Brazzaville|CH Europe/Zurich|CI Africa/Abidjan|CK Pacific/Rarotonga|CL America/Coyhaique America/Punta_Arenas America/Santiago Pacific/Easter|CM Africa/Douala|CN Asia/Chongqing Asia/Chungking Asia/Harbin Asia/Kashgar Asia/Shanghai Asia/Urumqi|CO America/Bogota|CR America/Costa_Rica|CU America/Havana|CV Atlantic/Cape_Verde|CW America/Curacao|CX Indian/Christmas|CY Asia/Famagusta Asia/Nicosia Europe/Nicosia|CZ Europe/Prague|DE Europe/Berlin Europe/Busingen|DJ Africa/Djibouti|DK Europe/Copenhagen|DM America/Dominica|DO America/Santo_Domingo|DZ Africa/Algiers|EC America/Guayaquil Pacific/Galapagos|EE Europe/Tallinn|EG Africa/Cairo|EH Africa/El_Aaiun|ER Africa/Asmara Africa/Asmera|ES Africa/Ceuta Atlantic/Canary Europe/Madrid|ET Africa/Addis_Ababa|FI Europe/Helsinki|FJ Pacific/Fiji|FK Atlantic/Stanley|FM Pacific/Chuuk Pacific/Kosrae Pacific/Pohnpei Pacific/Ponape Pacific/Truk Pacific/Yap|FO Atlantic/Faeroe Atlantic/Faroe|FR Europe/Paris|GA Africa/Libreville|GB Europe/Belfast Europe/London|GD America/Grenada|GE Asia/Tbilisi|GF America/Cayenne|GG Europe/Guernsey|GH Africa/Accra|GI Europe/Gibraltar|GL America/Danmarkshavn America/Godthab America/Nuuk America/Scoresbysund America/Thule|GM Africa/Banjul|GN Africa/Conakry|GP America/Guadeloupe|GQ Africa/Malabo|GR Europe/Athens|GS Atlantic/South_Georgia|GT America/Guatemala|GU Pacific/Guam|GW Africa/Bissau|GY America/Guyana|HK Asia/Hong_Kong|HN America/Tegucigalpa|HR Europe/Zagreb|HT America/Port-au-Prince|HU Europe/Budapest|ID Asia/Jakarta Asia/Jayapura Asia/Makassar Asia/Pontianak Asia/Ujung_Pandang|IE Europe/Dublin|IL Asia/Jerusalem Asia/Tel_Aviv|IM Europe/Isle_of_Man|IN Asia/Calcutta Asia/Kolkata|IO Indian/Chagos|IQ Asia/Baghdad|IR Asia/Tehran|IS Atlantic/Reykjavik|IT Europe/Rome|JE Europe/Jersey|JM America/Jamaica|JO Asia/Amman|JP Asia/Tokyo|KE Africa/Nairobi|KG Asia/Bishkek|KH Asia/Phnom_Penh|KI Pacific/Enderbury Pacific/Kanton Pacific/Kiritimati Pacific/Tarawa|KM Indian/Comoro|KN America/St_Kitts|KP Asia/Pyongyang|KR Asia/Seoul|KW Asia/Kuwait|KY America/Cayman|KZ Asia/Almaty Asia/Aqtau Asia/Aqtobe Asia/Atyrau Asia/Oral Asia/Qostanay Asia/Qyzylorda|LA Asia/Vientiane|LB Asia/Beirut|LC America/St_Lucia|LI Europe/Vaduz|LK Asia/Colombo|LR Africa/Monrovia|LS Africa/Maseru|LT Europe/Vilnius|LU Europe/Luxembourg|LV Europe/Riga|LY Africa/Tripoli|MA Africa/Casablanca|MC Europe/Monaco|MD Europe/Chisinau Europe/Tiraspol|ME Europe/Podgorica|MF America/Marigot|MG Indian/Antananarivo|MH Pacific/Kwajalein Pacific/Majuro|MK Europe/Skopje|ML Africa/Bamako Africa/Timbuktu|MM Asia/Rangoon Asia/Yangon|MN Asia/Choibalsan Asia/Hovd Asia/Ulaanbaatar Asia/Ulan_Bator|MO Asia/Macao Asia/Macau|MP Pacific/Saipan|MQ America/Martinique|MR Africa/Nouakchott|MS America/Montserrat|MT Europe/Malta|MU Indian/Mauritius|MV Indian/Maldives|MW Africa/Blantyre|MX America/Bahia_Banderas America/Cancun America/Chihuahua America/Ciudad_Juarez America/Ensenada America/Hermosillo America/Matamoros America/Mazatlan America/Merida America/Mexico_City America/Monterrey America/Ojinaga America/Santa_Isabel America/Tijuana|MY Asia/Kuala_Lumpur Asia/Kuching|MZ Africa/Maputo|NA Africa/Windhoek|NC Pacific/Noumea|NE Africa/Niamey|NF Pacific/Norfolk|NG Africa/Lagos|NI America/Managua|NL Europe/Amsterdam|NO Atlantic/Jan_Mayen Europe/Oslo|NP Asia/Kathmandu Asia/Katmandu|NR Pacific/Nauru|NU Pacific/Niue|NZ Pacific/Auckland Pacific/Chatham|OM Asia/Muscat|PA America/Panama|PE America/Lima|PF Pacific/Gambier Pacific/Marquesas Pacific/Tahiti|PG Pacific/Bougainville Pacific/Port_Moresby|PH Asia/Manila|PK Asia/Karachi|PL Europe/Warsaw|PM America/Miquelon|PN Pacific/Pitcairn|PR America/Puerto_Rico|PS Asia/Gaza Asia/Hebron|PT Atlantic/Azores Atlantic/Madeira Europe/Lisbon|PW Pacific/Palau|PY America/Asuncion|QA Asia/Qatar|RE Indian/Reunion|RO Europe/Bucharest|RS Europe/Belgrade|RU Asia/Anadyr Asia/Barnaul Asia/Chita Asia/Irkutsk Asia/Kamchatka Asia/Khandyga Asia/Krasnoyarsk Asia/Magadan Asia/Novokuznetsk Asia/Novosibirsk Asia/Omsk Asia/Sakhalin Asia/Srednekolymsk Asia/Tomsk Asia/Ust-Nera Asia/Vladivostok Asia/Yakutsk Asia/Yekaterinburg Europe/Astrakhan Europe/Kaliningrad Europe/Kirov Europe/Moscow Europe/Samara Europe/Saratov Europe/Ulyanovsk Europe/Volgograd|RW Africa/Kigali|SA Asia/Riyadh|SB Pacific/Guadalcanal|SC Indian/Mahe|SD Africa/Khartoum|SE Europe/Stockholm|SG Asia/Singapore|SH Atlantic/St_Helena|SI Europe/Ljubljana|SJ Arctic/Longyearbyen|SK Europe/Bratislava|SL Africa/Freetown|SM Europe/San_Marino|SN Africa/Dakar|SO Africa/Mogadishu|SR America/Paramaribo|SS Africa/Juba|ST Africa/Sao_Tome|SV America/El_Salvador|SX America/Lower_Princes|SY Asia/Damascus|SZ Africa/Mbabane|TC America/Grand_Turk|TD Africa/Ndjamena|TF Indian/Kerguelen|TG Africa/Lome|TH Asia/Bangkok|TJ Asia/Dushanbe|TK Pacific/Fakaofo|TL Asia/Dili|TM Asia/Ashgabat Asia/Ashkhabad|TN Africa/Tunis|TO Pacific/Tongatapu|TR Asia/Istanbul Europe/Istanbul|TT America/Port_of_Spain|TV Pacific/Funafuti|TW Asia/Taipei|TZ Africa/Dar_es_Salaam|UA Europe/Kiev Europe/Kyiv Europe/Simferopol Europe/Uzhgorod Europe/Zaporozhye|UG Africa/Kampala|UM Pacific/Midway Pacific/Wake|US America/Adak America/Anchorage America/Atka America/Boise America/Chicago America/Denver America/Detroit America/Fort_Wayne America/Indiana/Indianapolis America/Indiana/Knox America/Indiana/Marengo America/Indiana/Petersburg America/Indiana/Tell_City America/Indiana/Vevay America/Indiana/Vincennes America/Indiana/Winamac America/Indianapolis America/Juneau America/Kentucky/Louisville America/Kentucky/Monticello America/Knox_IN America/Los_Angeles America/Louisville America/Menominee America/Metlakatla America/New_York America/Nome America/North_Dakota/Beulah America/North_Dakota/Center America/North_Dakota/New_Salem America/Phoenix America/Shiprock America/Sitka America/Yakutat Pacific/Honolulu Pacific/Johnston|UY America/Montevideo|UZ Asia/Samarkand Asia/Tashkent|VA Europe/Vatican|VC America/St_Vincent|VE America/Caracas|VG America/Tortola|VI America/St_Thomas America/Virgin|VN Asia/Ho_Chi_Minh Asia/Saigon|VU Pacific/Efate|WF Pacific/Wallis|WS Pacific/Apia|YE Asia/Aden|YT Indian/Mayotte|ZA Africa/Johannesburg|ZM Africa/Lusaka|ZW Africa/Harare';
function deviceCountry(from){
 try{
  const zone=Intl.DateTimeFormat().resolvedOptions().timeZone,places=new Map(ZONES.split('|').map(x=>{const [c,...z]=x.split(' ');return [c,z]}));
  const own=[...places].find(([,z])=>z.includes(zone))?.[0],there=places.get(from);
  if(!own||own===from||!there||!codes[own])return from;
  const now=new Date(),clock=z=>{try{return now.toLocaleString('en-GB',{timeZone:z})}catch{return ''}},mine=clock(zone);
  return there.some(z=>clock(z)===mine)?from:own
 }catch{return from}
}
const region=window.sfRegion,root=document.documentElement,code=deviceCountry(region.code);
const named=c=>{try{return new Intl.DisplayNames('en',{type:'region'}).of(c)||c}catch{return c}};
const name=named(code);

/* Pakistan-only parts of the page: tier discounts, the Rs price filter, ordering by WhatsApp, custom orders at Rs fees,
   and the shopping assistant app, which answers with Pakistan prices. */
const css=document.createElement('style');
css.textContent=`
.packs,.pk-only,.tier-pricing,.tier-details,.tier-table,.price__rrp,[data-tier-progress],[data-grid-msg],[data-custom-msg],
.custom-summary > .text-muted,[data-custom-submit],[data-order-grid] [data-grid-wa],
.fabric-prices th:nth-child(3),.fabric-prices td:nth-child(3),.facet:has(input[name*="price"]),#ads-agent-host{display:none!important}
.sf-closed{margin:0;padding:12px 14px;border:1px solid currentColor;border-radius:6px;text-align:center}
[data-sf-order] h2{margin:2rem 0 .75rem}[data-sf-order] aside h2{margin:0}
[data-sf-next][aria-disabled=true]{opacity:.45;cursor:not-allowed}
.sf-box{margin:0;padding:1rem;border:1px solid var(--border);border-radius:8px;background:var(--surface)}
.sf-crumbs{margin:0;font-size:.9rem;color:var(--muted)}
.sf-mini{list-style:none;margin:0;padding:0;display:grid;gap:.75rem;font-size:.88rem;text-align:left}
.sf-mini li{display:flex;gap:.75rem;align-items:center}.sf-mini li span:not(.sf-price){flex:1}
.sf-mini img{width:48px;height:64px;object-fit:cover;border-radius:6px}
.sf-done{max-width:620px;margin:0 auto;text-align:center;display:grid;gap:1rem;justify-items:center}.sf-done p,.sf-done h1{margin:0}
.sf-done__tick{display:grid;place-items:center;width:72px;height:72px;border-radius:50%;background:#e8f3ea;color:var(--success)}.sf-done__tick svg{width:36px;height:36px}
.sf-done__ref{padding:.8rem 1.4rem;border:1px solid var(--border);border-radius:8px;background:var(--surface);font-size:1.15rem}
[data-sf-order] [hidden]{display:none!important}
.sf-added{margin:.5rem 0 0;font-weight:600}.sf-added a:not(.btn){text-decoration:underline}.sf-added .btn{margin-top:.5rem}
.sf-price{white-space:nowrap}
.sf-ship{margin:0;padding:0;border:0;min-width:0}.sf-ship legend{padding:0;font-weight:600;font-size:1.15rem}
.sf-ship__note{margin:.25rem 0 1rem;color:var(--muted);font-size:.9rem}[data-sf-step=cart] .sf-ship{margin-top:1.75rem}
.sf-ship__grid{display:grid;gap:.75rem}.sf-ship .sf-ship__card{gap:.2rem .9rem}
.sf-ship__card{position:relative;display:grid;grid-template-columns:auto 1fr auto;align-items:center;column-gap:.9rem;padding:1rem 1.1rem;border:1px solid var(--border);border-radius:12px;background:var(--surface);cursor:pointer;transition:border-color .15s,box-shadow .15s}
.sf-ship__card:hover{border-color:var(--accent)}.sf-ship__card input{grid-row:1/3;width:20px;height:20px;margin:0;accent-color:var(--accent)}
.sf-ship__card:has(:checked){border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);background:color-mix(in srgb,var(--accent) 5%,var(--surface))}
.sf-ship__card:has(:focus-visible){outline:2px solid var(--accent);outline-offset:2px}
.sf-ship__name{font-weight:600;font-size:1.05rem}.sf-ship__hint{grid-column:2;color:var(--muted);font-size:.85rem;font-weight:400}.sf-ship__card strong{grid-column:3;grid-row:1/3;font-size:1.1rem;color:var(--accent)}
@media (min-width:750px){.sf-ship__grid{grid-template-columns:repeat(3,1fr)}.sf-ship__card{grid-template-columns:1fr auto;align-content:start;row-gap:.2rem;padding:1.1rem 1.2rem}.sf-ship__card input{grid-column:2;grid-row:1}.sf-ship__name{grid-column:1;grid-row:1}.sf-ship__hint{grid-column:1/-1;grid-row:2}.sf-ship__card strong{grid-column:1/-1;grid-row:3;margin-top:.7rem;padding-top:.75rem;border-top:1px solid var(--border);font-size:1.3rem}}
.sf-ship details{margin-top:.9rem;font-size:.88rem}.sf-ship summary{cursor:pointer;padding:.4rem 0;color:var(--muted)}
.sf-ship table{width:100%;border-collapse:collapse}.sf-ship th,.sf-ship td{padding:.5rem .5rem .5rem 0;text-align:left;border-bottom:1px solid var(--border);font-weight:400}.sf-ship tr:first-child th{font-weight:600}
@media (max-width:480px){.sf-ship table{font-size:.78rem}}
@media (max-width:749px){.announcement__inner:has(.sf-region) p:first-child{display:none}.sf-region{text-align:center}}`;
document.head.append(css);

/* Prices */
const MONEY=/(?:\bRs\.?|\bPKR|₨)\s*(\d[\d,]*(?:\.\d+)?)(?:(\s*(?:to|-|–)\s*)(\d[\d,]*(?:\.\d+)?)(?!\s*(?:pieces|suits|days|different|designs|%)))?/g;
const hasMoney=text=>text.search(MONEY)>=0;
const SKIP='script,style,noscript,template,textarea,.sf-price';
const parts=new WeakMap();
let rate=0,ccy='USD',format,digits=2,settled=false;
const cents=s=>Math.round(parseFloat(s.replace(/,/g,''))*100);
const local=c=>{const f=10**digits;return Math.round((typeof c==='object'?rupees(c):c/100*MARKUP)*rate*f+1e-7)/f};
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

/* Delivery abroad: the owner's rates in Pakistan rupees by weight: [first kg, each further kg], plus handling once per order. No markup on it. */
/* PROFIT is US dollars per kg on top. It was 1; the owner took it off on 1 January 2027. HANDLING is the courier's 150 plus the owner's 200 per order for daily rate changes. */
let usd=0;
const PROFIT=0,HANDLING=150+200,TIERS=[
 {id:'economy',title:'Economy',hint:'Lowest cost, slower',NA:[1602,801],EU:[1773,858],ME:[2746,1373],AP:[2402,1201],RW:[2746,1373]},
 {id:'standard',title:'Standard',hint:'Balanced cost and speed',NA:[2220,1110],EU:[2458,1190],ME:[3806,1903],AP:[3331,1665],RW:[3806,1903]},
 {id:'express',title:'Express',hint:'Fastest, highest cost',NA:[3900,1950],EU:[4030,1950],ME:[6240,3120],AP:[5460,2730],RW:[6240,3120]}];
const AREAS={NA:'US CA MX UM',EU:'AD AL AT AX BA BE BG BY CH CY CZ DE DK EE ES FI FO FR GB GG GI GR HR HU IE IM IS IT JE LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS RU SE SI SJ SK SM UA VA XK',ME:'AE BH EG IL IQ JO KW LB OM PS QA SA TR YE',AP:'AF AU BD BN BT CC CK CN CX FJ HK ID IO JP KG KH KI KR KZ LA LK MM MN MO MV MY NC NF NP NR NU NZ PF PG PH PN SB SG TH TJ TK TL TM TO TV TW UZ VN VU WF WS'};
const AREA_NAMES={NA:'North America',EU:'Europe',ME:'Middle East',AP:'Asia-Pacific',RW:'Rest of world'};
const area=Object.keys(AREAS).find(k=>AREAS[k].split(' ').includes(code))||'RW';
/* The owner's weight rule: 0.84 kg per piece plus 1 kg once per order, so 12 pieces are 11.08 kg. */
let minShipKg=0;
const weight=n=>n>0?Math.max(minShipKg,Math.round(n*84+100)/100):0;
const rupees=c=>c.pkr+(c.kg*PROFIT+(c.usd||0))/usd;
const charge=(t,n)=>n>0?{pkr:t[area][0]+Math.max(0,weight(n)-1)*t[area][1]+HANDLING,kg:weight(n)}:{pkr:0,kg:0};
const shipping=(t,n)=>[[charge(t,n),1]];
let tier=TIERS[0];
try{tier=TIERS.find(t=>t.id===localStorage.getItem('sf.ship.1'))||tier}catch{}
/* The three delivery options as cards. Returns a function that updates them for a number of pieces. */
function chooser(host,key,changed){
 const box=document.createElement('fieldset'),head=document.createElement('legend'),note=document.createElement('p'),grid=document.createElement('div'),more=document.createElement('details'),sum=document.createElement('summary'),table=document.createElement('table');
 const text=(tag,value,cls)=>{const el=document.createElement(tag);el.textContent=value;if(cls)el.className=cls;return el};
 box.className='sf-ship';head.textContent='Delivery to '+name;note.className='sf-ship__note';grid.className='sf-ship__grid';sum.textContent='How delivery is calculated';
 const cards=TIERS.map(t=>{
  const card=document.createElement('label'),input=document.createElement('input'),price=document.createElement('strong');
  card.className='sf-ship__card';input.type='radio';input.name='sf-ship-'+key;input.value=t.id;input.setAttribute('form','sf-none');
  input.onchange=()=>{tier=t;try{localStorage.setItem('sf.ship.1',t.id)}catch{}changed()};
  card.append(input,text('span',t.title,'sf-ship__name'),text('span',t.hint,'sf-ship__hint'),price);grid.append(card);
  return {t,input,price}
 });
 const row=(label,cell)=>{const tr=document.createElement('tr'),th=text('th',label);th.scope='row';tr.append(th,...TIERS.map(t=>{const td=document.createElement('td');td.append(cell(t));return td}));return tr};
 const top=document.createElement('tr');top.append(document.createElement('td'),...TIERS.map(t=>{const th=text('th',t.title);th.scope='col';return th}));
 table.append(top,row('First kg',t=>priceNode([[{pkr:t[area][0],kg:1},1]])),row('Each additional kg',t=>priceNode([[{pkr:t[area][1],kg:1},1]])),row('Handling per order',()=>priceNode([[{pkr:HANDLING,kg:0},1]])));
 more.append(sum,table);box.append(head,note,grid,more);host.replaceChildren(box);
 return n=>{
  note.textContent=AREA_NAMES[area]+' rates for '+n+(n===1?' piece, ':' pieces, ')+(minShipKg?"billable weight (13 kg minimum) ":"")+weight(n)+' kg.';
  for(const c of cards){c.input.checked=c.t===tier;c.price.replaceChildren(priceNode(shipping(c.t,n)))}
 }
}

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
/* Packages and samples are for Pakistan. Abroad the design's own price counts and an order starts at the minimum. */
function abroad(){
 const texts=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(texts.nextNode()){
  const n=texts.currentNode;if(!/\b(?:12|3)\b/.test(n.data)||n.parentElement.closest(SKIP))continue;
  const now=n.data.replace(/12 piece price/gi,'Wholesale price').replace(/12([- ])piece minimum/gi,MIN+'$1piece minimum').replace(/order packages of (?:3, 6, )?12, 24 or 40 pieces/gi,'Order '+MIN+' pieces or more').replace(/orders of (?:12|3) to 25 pieces/gi,'Orders of '+MIN+' to 25 pieces').replace(/\b12 pieces\b/g,MIN+' pieces').replace(/(make up the|minimum of|mixed lots of) 12\b/g,'$1 '+MIN);
  if(now!==n.data)n.data=now
 }
 const least='Minimum '+MIN+' pieces per order. You can mix designs and colours.';
 document.querySelectorAll('[data-own-price]').forEach(el=>{el.textContent=el.dataset.ownPrice});
 document.querySelectorAll('.product__moq').forEach(el=>{el.textContent=least});
 for(const el of document.querySelectorAll('.collection__count'))el.textContent=el.textContent.replace(/Order (?:from )?1 sample[^·]*/,'Minimum '+MIN+' pieces per order');
 for(const el of document.querySelectorAll('main summary'))if(/order only a sample|bigger orders get a better price/i.test(el.textContent))el.closest('details').remove();
 for(const el of document.querySelectorAll('.hero__stats *'))if(!el.children.length&&/^(?:12|3)\+$/.test(el.textContent.trim()))el.textContent=MIN+'+';
 for(const el of document.querySelectorAll('main :is(p,li,h2,h3,h4)')){
  if(el.closest('.packs,form'))continue;
  if(/^\s*Order 1 sample, or \d+ pieces or more\s*$/.test(el.textContent)){el.textContent='Reach '+MIN+' pieces or more';continue}
  if(!/1 sample|\bpackages?\b/i.test(el.textContent))continue;
  if(/^(?:No\. |Yes, \d+ pieces\. )?(?:You can order|Order|Choose) (?:from )?1 sample/.test(el.textContent.trim())||/price per suit depends on the package|bigger packages cost less per suit\. see/i.test(el.textContent)){el.textContent=least;continue}
  const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  while(walk.nextNode()){const n=walk.currentNode;n.data=n.data.replace(/with an? \d+ piece minimum, or 1 sample piece/g,'from '+MIN+' pieces').replace(/1 sample piece, or (?:take )?\d+(?:[, 0-9]+ or 40)? pieces(?: or more)?/g,MIN+' pieces or more').replace(/choose your package and set/g,'set').replace(/ in the 12 piece package/g,'').replace(/, and bigger packages cost less per suit/g,'').replace(/ Bigger packages cost less: see[^.]*/g,'')}
 }
}
function reword(){
 const set=(el,text)=>{if(el)el.textContent=text};
 for(const a of document.querySelectorAll('a'))if(/^\s*(?:see )?price tiers\s*$/i.test(a.textContent))a.textContent='Wholesale';
 for(const item of document.querySelectorAll('.trust__item')){
  const title=item.querySelector('.trust__title'),text=item.querySelector('.trust__text');
  if(/tier/i.test(title?.textContent)){set(title,'Wholesale prices');set(text,'Shown in your local currency')}
  if(/pakistan/i.test(title?.textContent)){set(title,'International orders');set(text,CLOSED?NO_DELIVERY:'Order online from '+name)}
 }
 for(const step of document.querySelectorAll('.step__title'))if(/whatsapp/i.test(step.textContent)){
  const box=step.parentElement.querySelector('p');set(step,'Checkout');if(box&&box!==step)set(box,'Send your order with your address. Choose Economy, Standard or Express delivery. We reply with how to pay.')
 }
 for(const li of document.querySelectorAll('.product__assure li'))if(/lahore|postex/i.test(li.textContent))
  set(li.querySelector('span:last-child'),'International delivery is charged by weight. Choose Economy, Standard or Express in your cart.');
 /* Pakistan's delivery terms and the old freight quote answer give way to the charge by weight. */
 const terms='Delivery outside Pakistan is charged by weight. Choose Economy, Standard or Express, and see the exact charge in your cart before you order.';
 for(const p of document.querySelectorAll('main :is(p,li,span,div)'))if(!p.children.length){
  if(/freight quote/i.test(p.textContent))set(p,'Yes. '+terms);
  else if(/free (?:delivery )?in(?:side)? Lahore/i.test(p.textContent))set(p,p.textContent.replace(/(?:Delivery is )?free (?:delivery )?in(?:side)? Lahore[\s\S]*$/i,terms))
 }
 document.querySelectorAll('main :is(p,li,td,summary,h2,h3,h4,h5,h6,.section__sub)').forEach(el=>{
  if(el.isConnected&&!el.closest('form,.product__assure,.trust,.card')&&!el.querySelector('p,li,table,div,form'))cut(el)
 })
}

/* Orders: kept in this browser at the Pakistan base price and shown at the international price. They never enter Shopify's own cart, whose
   checkout would charge the Pakistan price. The cart page sends the order with the buyer's details to the store email. */
const ORDER='sf.order.1',MIN=12,CLOSED=code==='IN',NO_DELIVERY='Sorry, we do not deliver to India.';
const $=(sel,host=document)=>host.querySelector(sel);
const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el};
function order(){
 try{
  const v=JSON.parse(localStorage.getItem(ORDER));
  if(Array.isArray(v))return v.filter(x=>x&&x.id>0&&x.cents>0&&Number.isInteger(x.qty)&&x.qty>0&&/^\/products\/[^/?#]+$/.test(x.url))
 }catch{}
 return []
}
const pieces=list=>list.reduce((n,x)=>n+x.qty,0);
function save(list){
 try{localStorage.setItem(ORDER,JSON.stringify(list))}catch{return false}
 count();return true
}
const count=()=>document.querySelectorAll('[data-cart-count]').forEach(el=>{el.textContent=pieces(order())});
function addFrom(form){
 if(CLOSED){let note=$('.sf-added',form);if(!note){note=make('p','','sf-added');note.setAttribute('role','status');form.append(note)}note.textContent=NO_DELIVERY;return}
 const page=form.closest('[data-product]'),list=order();let added=0;
 for(const input of form.querySelectorAll('input[data-variant-id]')){
  const qty=Math.max(0,parseInt(input.value,10)||0);if(!qty||input.disabled)continue;
  const row=input.closest('tr'),group=input.closest('tbody'),link=page?page.dataset.productUrl:$('a[href*="/products/"]',group)?.href;
  const url=link&&new URL(link,location.href).pathname.replace(/^.*(?=\/products\/)/,''),id=Number(input.dataset.variantId);
  if(!url)continue;
  const old=list.find(x=>x.id===id),max=input.max?Number(input.max):Infinity;
  const title=page?page.dataset.productTitle+' – '+input.dataset.title:input.dataset.title;
  const photo=($('img',row)||$('img',page?$('.gallery__main'):group)||{}).src||'';
  if(old){old.qty=Math.min(max,old.qty+qty);old.cents=Number(input.dataset.price)}
  else list.push({id,url,title,photo,cents:Number(input.dataset.price),qty:Math.min(max,qty)});
  added+=qty;input.value=0
 }
 if(!added)return;
 const ok=save(list);form.dispatchEvent(new Event('input',{bubbles:true}));
 let note=$('.sf-added',form);
 if(!note){note=make('p','','sf-added');note.setAttribute('role','status');($('.order-grid__actions',form)||$('.quick-order__bar',form)).append(note)}
 if(!ok){note.textContent='Your browser blocked saving the order. Please allow site storage and try again.';return}
 const go=make('a','View cart and checkout','btn btn--block');go.href='/cart';
 note.replaceChildren(pieces(list)+' pieces in your cart.',go)
}
let paintOrder=()=>{};
/* After sending: the order number and what was ordered, kept for this tab only. */
function done(box){
 let sent=null;try{sent=JSON.parse(sessionStorage.getItem('sf.sent'))}catch{}
 const ref=$('[data-sf-sent-ref]',box),to=$('[data-sf-sent-to]',box),list=$('[data-sf-sent-lines]',box),total=$('[data-sf-sent-total]',box);
 if(sent?.ref){
  ref.textContent=' '+sent.ref;if(to)to.textContent=' to '+sent.email;
  list?.append(...sent.lines.map(t=>make('li',t)));if(total)total.textContent=sent.total;
 }else ref.parentElement.hidden=ref.parentElement.matches('.sf-done__ref');
 save([]);scrollTo(0,0)
}
function cartPage(){
 const box=$('[data-sf-order]'),old=$('[data-cart]');
 if(!old)return;
 if(!box){old.replaceChildren(make('h1','Your order'),make('p','International ordering is not available right now. Please try again soon.'));return}
 old.remove();box.hidden=false;
 if($('[data-sf-sent]',box)){done(box);return}
 const all=sel=>box.querySelectorAll(sel);
 const form=$('form',box),next=$('[data-sf-next]',box),mini=$('[data-sf-mini]',box),send=$('[data-sf-send]',box),lines=$('[data-sf-lines]',box),land=$('[data-sf-country]',box),gone=new Set();
 const ref='SF-'+new Date().toISOString().slice(2,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
 /* The order goes to the country whose prices are shown. It cannot be changed, like the currency. */
 if(land.add)land.add(new Option(name,name,true,true));else land.value=name;
 const rates3=CLOSED?[]:[...all('[data-sf-rates]')].map((el,i)=>chooser(el,i,()=>facts()));
 let checking=true;
 const good=()=>order().filter(x=>!gone.has(x.id));
 /* Buyer coupon: one fixed US dollar price for every piece, whatever the design. Delivery is added as usual. Only the code's SHA-256 is kept here. */
 const COUPONS=[{hash:'e953157fddcef0dd1454d0b5e322e261287018f52a0f41d306f058570d3132eb',usd:16,min:12,minShipKg:13,country:'US',until:'2027-02-01T00:00:00+05:00'}],COUPON='sf.coupon.1';
 const offers=COUPONS.filter(c=>c.country===code&&Date.now()<Date.parse(c.until));
 let coupon=null;
 const unit=x=>coupon?{pkr:0,kg:0,usd:coupon.usd}:x.cents;
 async function findCoupon(text){
  const typed=String(text||'').trim().toUpperCase();if(!typed||!offers.length)return null;
  const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(typed)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const hit=offers.find(c=>c.hash===hash);return hit?{...hit,code:typed}:null
 }
 function couponBox(){
  const host=$('[data-sf-coupon]',box);if(!host||!offers.length)return;
  const input=$('input',host),apply=$('[data-sf-coupon-apply]',host),drop=$('[data-sf-coupon-remove]',host),note=$('[data-sf-coupon-note]',host);
  const set=(found,text)=>{
   coupon=found;minShipKg=found?.minShipKg??0;note.textContent=text;drop.hidden=!found;
   try{if(found)localStorage.setItem(COUPON,found.code);else localStorage.removeItem(COUPON)}catch{}
   paintOrder()
  };
  const use=async()=>{
   const found=await findCoupon(input.value).catch(()=>null);
   set(found,found?'Coupon '+found.code+' applied: USD '+found.usd+' per suit, minimum '+(found.min||MIN)+' pieces, delivery extra.':input.value.trim()?'This coupon code is not valid.':'Enter your coupon code.')
  };
  apply.onclick=use;input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();use()}};
  drop.onclick=()=>{input.value='';set(null,'Coupon removed.')};
  host.hidden=false;
  let kept='';try{kept=localStorage.getItem(COUPON)||''}catch{}
  if(kept){input.value=kept;use()}
 }
 function facts(){
  const every=order(),list=good(),n=pieces(list),sum=list.map(x=>[unit(x),x.qty]),ship=shipping(tier,n),grand=[...sum,...ship];
  const least=coupon?.min||MIN;
  const problem=CLOSED?NO_DELIVERY:!rate?'Prices are not available right now. Please try again soon.':every.length>list.length?'Please remove the sold out items.':n<least?'Minimum '+least+' pieces per order, no bargaining. Add '+(least-n)+' more.':'';
  all('[data-sf-count]').forEach(el=>{el.textContent=n});for(const [sel,v] of [['sum',sum],['ship',ship],['grand',grand]])all('[data-sf-'+sel+']').forEach(el=>el.replaceChildren(priceNode(v)));
  all('[data-sf-problem]').forEach(el=>{el.textContent=problem});next?.setAttribute('aria-disabled',String(!!problem));
  mini?.replaceChildren(...list.map(x=>{const li=make('li'),t=make('span',x.qty+' × '+x.title);if(/^https:\/\//.test(x.photo)){const img=make('img');img.src=x.photo;img.alt='';li.append(img)}li.append(t,priceNode([[unit(x),x.qty]]));return li}));
  all('[data-sf-tier]').forEach(el=>{el.textContent=tier.title});rates3.forEach(update=>update(n));
  const via=tier.title+', '+AREA_NAMES[area]+', '+(minShipKg?"billable weight ":"")+weight(n)+' kg: '+say(ship)+' (PKR '+Math.round(rate?rupees(charge(tier,n)):0).toLocaleString('en')+')';$('[data-sf-delivery]',box).value=via;
  blocked=!!problem;step();send.disabled=!!problem||checking||sending;
  $('[data-sf-ref]',box).value=ref;$('[data-sf-pieces]',box).value=n;$('[data-sf-total]',box).value=say(grand)+' (delivery included)';
  $('[data-sf-rate]',box).value='1 PKR = '+rate+' '+ccy+(coupon?'; coupon '+coupon.code+': USD '+coupon.usd+' per piece':'; prices are Pakistan price x '+MARKUP);
  $('[data-sf-body]',box).value=['INTERNATIONAL ORDER '+ref,'',...list.map((x,i)=>(i+1)+'. '+x.title+'\n   '+x.qty+' x '+say([[unit(x),1]])+' = '+say([[unit(x),x.qty]])+'\n   '+location.origin+x.url+'?variant='+x.id),'','Pieces: '+n,...(coupon?['Coupon: '+coupon.code+' (USD '+coupon.usd+' per piece, delivery extra)']:[]),'Subtotal: '+say(sum),'International delivery: '+via,'Total: '+say(grand),'Payment: to be confirmed with the customer.',...(code===region.code?[]:['','Note: the internet connection was in '+named(region.code)+', but the device is set to '+name+' (VPN or travel). Please check the delivery country.'])].join('\n')
 }
 let sending=false,blocked=false;
 /* /cart#checkout is the second page. It opens only for an order that can be placed. */
 function step(){
  const on=location.hash==='#checkout'&&!blocked?'checkout':'cart';
  all('[data-sf-step]').forEach(el=>{el.hidden=el.dataset.sfStep!==on});
  const title=$('[data-sf-title]',box);if(title)title.textContent=on==='checkout'?'Checkout':'Your international order'
 }
 next?.addEventListener('click',e=>{if(blocked)e.preventDefault()});
 window.addEventListener('hashchange',()=>{step();scrollTo(0,0)});
 if($('[data-sf-errors]',box)&&location.hash!=='#checkout')history.replaceState(null,'','#checkout');
 paintOrder=()=>{
  const list=order();
  $('[data-sf-empty]',box).hidden=!!list.length;$('[data-sf-filled]',box).hidden=!list.length;
  lines.replaceChildren(...list.map(x=>{
   const row=make('tr'),item=make('th','','cart__item'),info=make('div'),link=make('a',x.title),each=make('p','','text-muted'),q=make('td'),input=make('input','','qty__input'),drop=make('button','Remove','link-btn'),total=make('td');
   item.scope='row';link.href=x.url;
   if(/^https:\/\//.test(x.photo)){const img=make('img');img.src=x.photo;img.alt='';img.loading='lazy';item.append(img)}
   if(gone.has(x.id))each.textContent='Sold out';else each.append(priceNode([[unit(x),1]]),' each');
   info.append(link,each);item.append(info);
   input.type='number';input.min=1;input.value=x.qty;input.setAttribute('aria-label','Quantity of '+x.title);
   const cell=()=>total.replaceChildren(gone.has(x.id)?'':priceNode([[unit(x),x.qty]]));
   input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();input.blur()}};
   input.onchange=()=>{x.qty=Math.min(9999,Math.max(1,parseInt(input.value,10)||1));input.value=x.qty;save(order().map(y=>y.id===x.id?{...y,qty:x.qty}:y));cell();facts()};
   drop.type='button';drop.onclick=()=>{save(order().filter(y=>y.id!==x.id));gone.delete(x.id);paintOrder()};
   q.append(input,' ',drop);cell();row.append(item,q,total);return row
  }));
  facts()
 };
 paintOrder();couponBox();
 /* Prices and stock may have changed since the item was added. */
 (async()=>{
  const urls=[...new Set(order().map(x=>x.url))],fresh=new Map();
  await Promise.all(urls.map(async u=>{
   try{
    const r=await fetch(u+'?view=sf-stock',{cache:'no-store'});
    if(r.ok)for(const v of (await r.json()).variants)fresh.set(v.id,v);
    else if(r.status===404)order().filter(x=>x.url===u).forEach(x=>gone.add(x.id))
   }catch{}
  }));
  const list=order();
  for(const x of list){const v=fresh.get(x.id);if(v){if(v.available)x.cents=v.price;else gone.add(x.id)}}
  save(list);checking=false;paintOrder()
 })();
 form.addEventListener('submit',e=>{
  facts();
  if(send.disabled){e.preventDefault();e.stopImmediatePropagation();return}
  try{sessionStorage.setItem('sf.sent',JSON.stringify({ref,email:$('[type=email]',form).value,lines:good().map(x=>x.qty+' × '+x.title+': '+say([[unit(x),x.qty]])),total:tier.title+' delivery: '+say(shipping(tier,pieces(good())))+'. Total: '+say([...good().map(x=>[unit(x),x.qty]),...shipping(tier,pieces(good()))])}))}catch{}
  setTimeout(()=>{sending=true;send.disabled=true;send.textContent='Sending…'});
  setTimeout(()=>{sending=false;send.textContent='Place order';facts()},15000)
 },true)
}
function ordering(){
 const custom=$('[data-custom-submit]')?.closest('.order-grid__actions');
 if(custom){const p=make('p','','sf-closed'),a=make('a','Send us your custom order');a.href='/pages/custom-design#quote';p.append(a);custom.prepend(p)}
 const stop=e=>{e.preventDefault();e.stopImmediatePropagation()};
 document.addEventListener('submit',e=>{
  const f=e.target;if(!f.matches?.('[data-order-grid],[data-quick-order],[data-custom-form],[action*="/cart"]:not(#sf-order-form),[action*="/checkout"]'))return;
  stop(e);if(f.matches('[data-order-grid],[data-quick-order]'))addFrom(f)
 },true);
 document.addEventListener('click',e=>{if(e.target.closest?.('a[href*="/checkout"],[name="checkout"]'))stop(e)},true);
 cartPage();count()
}

/* The bar at the top names the country and currency. */
let line;
function bar(){
 let host=document.querySelector('.announcement__inner');
 if(!host){host=document.createElement('div');host.className='announcement';document.body.prepend(host)}
 const a=document.createElement('p'),b=document.createElement('p');
 a.textContent=CLOSED?NO_DELIVERY:'Wholesale only: minimum '+MIN+' pieces per order, no bargaining.';
 b.className='sf-region';line=document.createElement('span');
 b.append(line);host.replaceChildren(a,b);label()
}
const label=()=>{if(line)line.textContent=name+': '+(!settled?'loading prices.':rate?'estimated prices in '+ccy+'.':'local prices are not available right now.')+(rate&&!CLOSED?' Delivery from '+say(shipping(TIERS[0],MIN))+' for '+MIN+' pieces.':'')};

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
 if(r&&region.currency==='PKR'){
  /* A currency worth less than one rupee per unit is shown in US dollars. */
  const own=r.rates[codes[code]];ccy=own>0&&own<=1?codes[code]:'USD';
  const v=r.rates[ccy];usd=r.rates.USD;
  if(Number.isFinite(v)&&v>0&&usd>0){
   rate=v;format=new Intl.NumberFormat('en',{style:'currency',currency:ccy,currencyDisplay:'code'});
   digits=format.resolvedOptions().maximumFractionDigits
  }
 }
 repaint();label();paintOrder()
}
ccy=codes[code]||'USD';
const saved=stored();
if(saved)use(saved);
const pending=saved?null:rates();

/* WhatsApp for buyers abroad: a floating button on every page. The order button on a design page stays hidden, because its message
   carries the Pakistan package price. */
function whatsapp(){
 const number=window.Sufias?.whatsapp;
 if(CLOSED||!number||$('.wa-float'))return;
 const a=make('a','','wa-float'),design=$('[data-product]')?.dataset.productTitle;
 a.href='https://wa.me/'+number+'?text='+encodeURIComponent('Hello, I am writing from '+name+'. I want to ask about wholesale suits.'+(design?'\n'+design+'\n'+location.origin+location.pathname:''));
 a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Chat on WhatsApp');
 a.innerHTML='<svg aria-hidden="true" focusable="false" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8.2 8.2 0 0 1-4.1-3.6c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1.1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.3-.7-.5zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0z"/></svg>';
 document.body.append(a)
}

function start(){
 try{
  if(region.root)for(const a of document.querySelectorAll('a[href]')){const u=new URL(a.href,location.href),p=region.root.replace(/\/$/,'');if(p&&u.origin===location.origin&&!(u.pathname+'/').startsWith(p+'/')&&!u.pathname.startsWith('/cdn/'))a.href=p+u.pathname+u.search+u.hash}
  bar();abroad();reword();ordering();whatsapp();convert(document.body);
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

