/** (v9) تسوية كاش الطيارين (ورقة DrvSettle) · إرسال موقع الطيار من صفحته نفسها (drvPos) · سجل رسائل واتساب للعملاء الغايبين (ورقة WaLog) · أداء الطيارين بتفاصيل أكتر. بعد اللصق: Deploy ▸ Manage deployments ▸ Edit ▸ New version. */
/** (v8) طلب مجدول: العميل يختار ميعاد توصيل لنفس اليوم (لحد وقت الإغلاق) + استلام الفرع بعد ١٥ دقيقة على الأقل من الطلب (عمود sched في Tickets) — بيظهر في الداشبورد بلون مميز + عدّاد + تنبيه قبل الميعاد، ومش بيدخل في حساب متوسط وقت التوصيل.
 *  بعد اللصق: Deploy ▸ Manage deployments ▸ Edit ▸ New version، وارفع index.html و dashboard.html و driver.html الجداد مع بعض. */
/** (v7) تعديل/إلغاء العميل لطلبه بنفسه خلال مدة (افتراضي ٥ دقايق — من الإعدادات) + طلبات التعديل/الإلغاء بعد المدة بتوصل الداشبورد كـ popup وتستنى القبول/الرفض + تنبيه للداشبورد على أي تعديل (ورقة Changes + عمود chg في Tickets) · إضافة/تعديل/حذف الطيارين من الداشبورد بسهولة (drvSave / drvDelete).
 *  بعد اللصق: Deploy ▸ Manage deployments ▸ Edit ▸ New version، وارفع index.html و dashboard.html الجداد مع بعض. */
/** (v6) ربط النقاط بجهاز العميل (did) · مراقبة فشل إشعارات OneSignal (PushLog + حالة في الداشبورد + إيميل) · حظر وتنبيه الأرقام المزعجة (Blocklist) · إيميل فوري لتقييم ١-٢ نجمة · أرشفة الطلبات الأقدم من ١٨٠ يوم (ورقة Archive) + أداء أسرع للنقاط والكوبونات · برنامج دعوة صديق (كوبون FRIEND + نقاط للي دعا).
 *  بعد اللصق: شغّل setupBackup مرة تانية من المحرر (بيركّب أرشفة شهرية كمان)، بعدين Deploy ▸ New version، وارفع index.html و dashboard.html الجداد مع بعض. */
/** (v5) إعدادات من شيت (Settings: مواعيد/وضع الزحمة/إيقاف التوصيل · Areas: رسوم وقفل المناطق) · ETA لكل منطقة · اقتراحات السلة من الطلبات الفعلية (action=suggest) · مراقبة النسخ الاحتياطي + إيميل لو فشل · تقرير إقفال يومي بالإيميل (dailyReport) · حدود المحاولات بالرقم.
 *  بعد اللصق: شغّل setupBackup مرة واحدة من المحرر ووافق على الصلاحيات (Drive + Triggers + Mail)، بعدين Deploy ▸ New version. */
/** (v4) أمان: إصلاح authAny_ · تحقق أسعار الأصناف (ورقة MenuPrices — الداشبورد بتزامنها) · إشعارات على معرّف جهاز عشوائي did بدل الرقم · إلغاء جلسات الموظف عند تغيير كلمة السر · استرجاع حجز الكوبون عند فك الإلغاء · حد المعدّل بعد التحققات.
 *  بعد اللصق: Deploy ▸ New version، وافتح تبويب "الأصناف" في الداشبورد كمدير مرة عشان الأسعار تتزامن. */
/** (جديد v3) جلسات دخول بتوكن (مفيش كلمة سر بتتخزن في المتصفح) · كوبونات من ورقة CouponDefs (إدارة من الداشبورد + تاريخ انتهاء + حد استخدام + إحصائيات) · تأكيد استلام التحويل · تقدير وقت الوصول · نسخ احتياطي يومي (شغّل setupBackup مرة واحدة) · تحقق من الأسعار والخصومات على السيرفر.
 *  (قديم) إيقاف الأصناف اللي نفدت: ورقة Soldout بتتعمل لوحدها — بتتحكم فيها من الداشبورد (تبويب الأصناف).
 *  بعد التعديل: Deploy ▸ Manage deployments ▸ Edit ▸ New version.
 *  Red Roosters — كوبون أول طلب + نقاط الولاء + حفظ الأوردرات وتتبعها + داشبورد (Google Sheets)
 *  الإعداد: الصق الكود ▸ غيّر ADMIN_PIN ▸ Deploy ▸ New deployment ▸ Web app (Execute as: Me / Who has access: Anyone)
 *  وكل ما تعدّل الكود اعمل Deploy ▸ Manage deployments ▸ Edit ▸ New version (نفس الرابط).
 *  ورقة Tickets بتتعمل لوحدها وفيها كل الأوردرات. تأكيد النقاط بقى أوتوماتيك لما الداشبورد يخلّي الأوردر "تم التسليم". */
var MANAGER_USER = 'manager';  // اسم دخول المدير
var ADMIN_PIN = PropertiesService.getScriptProperties().getProperty('ADMIN_PIN') || '';  // ✅ كلمة سر المدير بتتخزن في Project Settings ▸ Script properties (الاسم ADMIN_PIN) — مش في الكود. لو فاضية دخول المدير بيتقفل.      // ⚠️ كلمة سر المدير — غيّرها قبل الرفع. (المدير بيعمل حسابات الموظفين من الداشبورد، وبتتخزن في ورقة Staff بكلمات سر مشفّرة)
var EARN_PER_EGP = 0.5;     // 50% من إجمالي الطلب نقاط (طلب 1000 ج = 500 نقطة)
var POINTS_PER_EGP = 10;   // 10 نقطة = 1 جنيه خصم
var STEP = 2000;            // التبديل بمضاعفات 2000 نقطة (2000 = 200 ج)
var STATUSES = ['new','confirmed','preparing','out','delivered','cancelled'];
var TK_HEAD = ['orderId','time','name','phone','phone2','type','address','items','subtotal','discount','coupon','fee','total','payment','notes','status','updated','history','reason','log','payref','paid','did','area','lat','lon','drv','chg','sched'];
var SETTLE_DAYS=10;   // تسوية الطيارين: بنبصّ على كاش الطلبات المتسلّمة في آخر كام يوم
var SCHED_ON=true, SCHED_MIN_LEAD=45, PICK_MIN=15;   // المجدول: لنفس اليوم بس (لحد وقت الإغلاق) وأقل مدة قبل الميعاد (دقيقة) · false = إيقاف الميزة · PICK_MIN: أقل مدة (دقيقة) بين الطلب وميعاد الاستلام من الفرع

var HOURS_ON=true;   // ⚠️ false = وقف مواعيد العمل (للتجربة). رجّعه true بعد التجربة
var OPEN_AT='11:00', CLOSE_AT='05:05';   // مواعيد العمل بتوقيت القاهرة (الإغلاق 5:00 + 5 دقايق سماح)
/* ── الإعدادات (ورقة Settings) والمناطق (ورقة Areas): بتتدار من الداشبورد ── */
var DAY_START_H=6;   // بداية «يوم الشغل» (نفس DAY_START_HOUR في الداشبورد): مسار الطلب بيتسجّل على يوم الشغل مش تاريخ التقويم
var SET_KEYS=['hours_on','open_at','close_at','busy_extra','busy_msg','pause_on','pause_msg','ref_on','ref_points','ref_cap','pay_cash','pay_wallet','pay_instapay','pay_msg','ot_key','drivers','edit_min','vf_mode','vf_wa','free_on','free_min','al_new_min','al_stuck_h','al_quiet_h','alert_email','rev_on','rev_min','rev_minn'];
function tv_(v){if(Object.prototype.toString.call(v)==='[object Date]')return Utilities.formatDate(v,'Africa/Cairo','HH:mm');return String(v==null?'':v);}
/* ===== تتبع الطيارين (OwnTracks) ===== */
function drv_(){var o=[],seen={},ok=/^[A-Za-z0-9]{1,8}$/;String(cfg_().drivers||'').split(/[,،\n]/).forEach(function(x){var p=x.split(':'),l=(p[0]||'').trim(),r=(p[1]||'').trim(),ph=String(p[2]||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/\D/g,'');
  if(!ok.test(l)&&ok.test(r)){var t=l;l=r;r=t;}   // لو اتكتب «الاسم:الكود» بالعكس نصلّحها
  var id=l.toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);if(id&&!seen[id]){seen[id]=1;o.push({id:id,name:r.slice(0,30)||id,phone:ph.length>=10&&ph.length<=13?ph:''});}});return o;}   // الشكل: كود:اسم:رقم_واتساب (الرقم اختياري)
function drvName_(id){var l=drv_();for(var i=0;i<l.length;i++)if(l[i].id===id)return l[i].name;return '';}
function nt_(v,def){var m=/^\s*(\d{1,2}):(\d{2})(?::\d{2})?\s*([AaPp][Mm])?\s*$/.exec(String(v||''));if(!m)return def;var h=+m[1],mi=+m[2],ap=(m[3]||'').toLowerCase();if(ap==='pm'&&h<12)h+=12;if(ap==='am'&&h===12)h=0;if(h>23||mi>59)return def;return ('0'+h).slice(-2)+':'+('0'+mi).slice(-2);}
function setSh_(){var ss=SpreadsheetApp.getActiveSpreadsheet(),s=ss.getSheetByName('Settings');
  if(s)s.getRange('A:B').setNumberFormat('@');   // ✅ دايمًا نص: عشان جوجل شيت ميحوّلش 11:00 لوقت ويبوّظ الدقايق
  if(!s){s=ss.insertSheet('Settings');s.getRange('A:B').setNumberFormat('@');s.appendRow(['key','value']);
    [['hours_on',String(HOURS_ON)],['open_at',OPEN_AT],['close_at','05:00'],['busy_extra','0'],['busy_msg',''],['pause_on','false'],['pause_msg',''],['ref_on','true'],['ref_points','500'],['ref_cap','20'],['pay_cash','true'],['pay_wallet','true'],['pay_instapay','true'],['pay_msg',''],['ot_key',''],['drivers',''],['edit_min','5']].forEach(function(r){s.appendRow(r);});}
  return s;}
function cfg_(){var c=CacheService.getScriptCache(),j=c.get('set_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var m={hours_on:String(HOURS_ON),open_at:OPEN_AT,close_at:'05:00',busy_extra:'0',busy_msg:'',pause_on:'false',pause_msg:'',ref_on:'true',ref_points:'500',ref_cap:'20',pay_cash:'true',pay_wallet:'true',pay_instapay:'true',pay_msg:'',ot_key:'',drivers:'',edit_min:'5',vf_mode:'off',vf_wa:'',free_on:'false',free_min:'0',al_new_min:'10',al_stuck_h:'2',al_quiet_h:'0',alert_email:'',rev_on:'false',rev_min:'4',rev_minn:'10'};
  setSh_().getDataRange().getDisplayValues().slice(1).forEach(function(r){var k=String(r[0]);if(SET_KEYS.indexOf(k)>=0)m[k]=(k==='open_at'||k==='close_at')?nt_(r[1],m[k]):String(r[1]);});
  c.put('set_v1',JSON.stringify(m),60);return m;}
function mins_(t){var a=String(t||'').split(':');return (+a[0]||0)*60+(+a[1]||0);}
function open_(){var c=cfg_();if(c.hours_on!=='true')return true;var n=mins_(Utilities.formatDate(new Date(),'Africa/Cairo','HH:mm')),o=mins_(c.open_at),e=(mins_(c.close_at)+5)%1440;return o<=e?(n>=o&&n<e):(n>=o||n<e);}   // +5 دقايق سماح بعد الإغلاق
/* ═══ قفل الموقع للطلب (صيانة / انقطاع كهرباء / سبب تقني) — أي موظف يقفل ويفتح من الداشبورد ═══
   الحالة في Script property اسمها SITE_OFF: {on,msg,until,why,by,name,t}. until = وقت الفتح التلقائي (ms) أو 0 = لحد ما حد يفتحه.
   بيمنع كل الطلبات الجديدة (فورية ومجدولة) — تعديل/إلغاء الطلبات الشغّالة مش متأثر. */
var SITE_WHY_={maintenance:'صيانة',power:'انقطاع كهرباء',tech:'مشكلة تقنية',other:'سبب آخر'};
function siteOff_(){var c=CacheService.getScriptCache(),j=c.get('so_v2'),o=null;
  if(j===null){try{o=JSON.parse(PropertiesService.getScriptProperties().getProperty('SITE_OFF')||'null');}catch(_){o=null;}c.put('so_v2',JSON.stringify(o||{}),20);}
  else{try{o=JSON.parse(j);}catch(_){o=null;}}
  if(!o||!o.on)return null;if(o.until&&o.until<=Date.now())return null;return o;}
function siteOut_(){var o=siteOff_();return o?{off:true,msg:o.msg||'',until:o.until||0,why:o.why||'other',by:o.by||'',name:o.name||'',t:o.t||0}:{off:false};}
function sitePub_(){var o=siteOff_();return o?{off:true,msg:o.msg||'',until:o.until||0,why:o.why||'other'}:{off:false};}
function schedOf_(v){if(v===''||v==null)return 0;if(Object.prototype.toString.call(v)==='[object Date]')return v.getTime()||0;return +v||0;}   // ميعاد الطلب المجدول (٠ = طلب عادي)
function shift_(now){   // الشيفت الحالي (لو شغّالين) أو الجاي (لو مقفولين): من الفتح لحد وقت الإغلاق — الطلب المجدول بيتحجز جواه بس
  var c=cfg_(),mm=60000,base=Math.floor(now/mm)*mm,n=mins_(Utilities.formatDate(new Date(base),'Africa/Cairo','HH:mm'));
  if(c.hours_on!=='true')return {start:base,end:base+(1440-n)*mm};
  var o=mins_(c.open_at),cl=mins_(c.close_at),isOpen=o<=cl?(n>=o&&n<cl):(n>=o||n<cl),st=isOpen?base:base+((o-n+1440)%1440)*mm,from=isOpen?n:o;
  return {start:st,end:st+(((cl-from+1440)%1440)||1440)*mm};}
function eff_(o){return o.sched||o.time;}   // وقت الطلب في التقارير: ميعاد المجدول لو موجود وإلا وقت الطلب
// صفوف آخر n + أي طلب مجدول لسه شغّال أقدم منهم (عشان مايختفيش من الداشبورد لو الزحمة دفعته بعيد)
function tkRecent_(t,n){var rows=lastRows_(t,n),last=t.getLastRow(),first=Math.max(2,last-n+1);if(first<=2)return rows;
  var from=Math.max(2,first-1500),cnt=first-from;if(cnt<1)return rows;
  var S=t.getRange(from,16,cnt,1).getValues(),D=t.getRange(from,29,cnt,1).getValues(),ex=[],nc=t.getLastColumn();
  for(var i=0;i<cnt&&ex.length<30;i++){var st=String(S[i][0]);if(D[i][0]!==''&&D[i][0]!=null&&st!=='delivered'&&st!=='cancelled')ex.push(t.getRange(from+i,1,1,nc).getValues()[0]);}
  return ex.concat(rows);}
function arSh_(){var ss=SpreadsheetApp.getActiveSpreadsheet(),s=ss.getSheetByName('Areas');if(!s){s=ss.insertSheet('Areas');s.getRange('A:A').setNumberFormat('@');s.appendRow(['name','fee','active']);}return s;}
function areas_(){var c=CacheService.getScriptCache(),j=c.get('ar_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var l=rows_(arSh_()).filter(function(r){return r[0];}).map(function(r){return {name:String(r[0]).trim(),fee:+r[1]||0,active:r[2]===''||bool_(r[2])};});c.put('ar_v1',JSON.stringify(l),60);return l;}
function pubCfg_(){var c=cfg_(),ar=areas_();return {ok:true,sched:{on:SCHED_ON,min:SCHED_MIN_LEAD},pickMin:PICK_MIN,hours:{enabled:c.hours_on==='true',open:c.open_at,close:c.close_at},busy:{extra:+c.busy_extra||0,msg:c.busy_msg},pause:{on:c.pause_on==='true',msg:c.pause_msg},pay:{cash:c.pay_cash!=='false',wallet:c.pay_wallet!=='false',instapay:c.pay_instapay!=='false',msg:c.pay_msg||''},vf:{mode:c.vf_mode||'off',wa:c.vf_wa||''},rev:{on:c.rev_on==='true'},free:{on:c.free_on==='true'&&+c.free_min>0,min:+c.free_min||0},
  areas:ar.length?ar.filter(function(x){return x.active;}).map(function(x){return {name:x.name,fee:x.fee};}):null,closedAreas:ar.filter(function(x){return !x.active;}).map(function(x){return x.name;}),feePin:feePin_()||{on:false},site:sitePub_()};}
function norm_(p){p=String(p||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/\D/g,'').replace(/^(0020|20)/,'0');return p.slice(-11);}
function sh_(n,h){var ss=SpreadsheetApp.getActiveSpreadsheet(),s=ss.getSheetByName(n);if(!s){s=ss.insertSheet(n);s.appendRow(h);}return s;}
function out_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
function rows_(s){return s.getDataRange().getValues().slice(1);}
/* ── الأصناف اللي نفدت (ورقة Soldout) ── */
function nm_(s){return String(s==null?'':s).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim();}
function soSh_(){return sh_('Soldout',['name','by','time','until']);}
function soRows_(){var c=CacheService.getScriptCache(),j=c.get('so_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var l=rows_(soSh_()).filter(function(r){return r[0];}).map(function(r){return {name:String(r[0]),by:String(r[1]||''),time:r[2]?new Date(r[2]).getTime():0,until:+r[3]||0};}).filter(function(x){return !x.until||x.until>Date.now();});   // الإيقاف المؤقت بيخلص لوحده
  c.put('so_v1',JSON.stringify(l),120);return l;}
/* بيرجّع أسماء الأصناف (أو الاختيارات جوه العروض) اللي موقوفة ومطلوبة في الأوردر */
function soBad_(items){var m={};soRows_().forEach(function(x){m[nm_(x.name)]=1;});var bad=[];if(!Object.keys(m).length)return bad;
  items.forEach(function(i){var n=String(i.n||''),b=n.replace(/\s*\(.*\)\s*$/,''),hit=(m[nm_(n)]||m[nm_(b)])?n:'';
    (i.o||[]).forEach(function(x){var o=String(x).replace(/^➕\s*/,'').replace(/\s*\(\+\d+\)\s*$/,'').replace(/^[^:]*:\s*/,'');if(!hit&&m[nm_(o)])hit=o;});
    if(hit&&bad.indexOf(hit)<0)bad.push(hit);});
  return bad;}
function findRow_(s,id){var n=s.getLastRow();if(n<2)return 0;var v=s.getRange(2,1,n-1,1).getValues();for(var i=v.length-1;i>=0;i--)if(String(v[i][0])===id)return i+2;return 0;}   // بحث في عمود الرقم بس (أسرع بكتير من قراءة الشيت كله)
function lastRows_(s,n){var last=s.getLastRow();if(last<2)return [];var st=Math.max(2,last-n+1);return s.getRange(st,1,last-st+1,s.getLastColumn()).getValues();}
function colVals_(s,col){var n=s.getLastRow();return n<2?[]:s.getRange(2,col,n-1,1).getValues();}   // بنقرا العمود المطلوب بس (مش الشيت كله)
function used_(key){var s=sh_('Coupons',['code','phone','time','key']),v=colVals_(s,4);for(var i=0;i<v.length;i++)if(String(v[i][0])===key)return true;return false;}
function balDrop_(ph){try{CacheService.getScriptCache().removeAll(['bal_'+ph,'ptl_v1']);}catch(_){}}
function balance_(phone,fresh){
  var c=CacheService.getScriptCache(),k='bal_'+phone,j=fresh?null:c.get(k);if(j){try{return JSON.parse(j);}catch(_){}}
  var o=sh_('Orders',['time','orderId','phone','total','points','confirmed']),P=colVals_(o,3),T=colVals_(o,5),F=colVals_(o,6),ok=0,pend=0,spent=0;
  for(var i=0;i<P.length;i++){if(norm_(P[i][0])!==phone)continue;if(F[i][0]===true)ok+=+T[i][0];else pend+=+T[i][0];}
  var r=sh_('Redeem',['time','phone','points','value','code','used']),RP=colVals_(r,2),RV=colVals_(r,3);
  for(var q=0;q<RP.length;q++)if(norm_(RP[q][0])===phone)spent+=+RV[q][0];
  var res={points:ok-spent,pending:pend};c.put(k,JSON.stringify(res),120);return res;
}

/* ── الأوردرات (Tickets) ── */
function tk_(){var s=sh_('Tickets',TK_HEAD),cc_=CacheService.getScriptCache();if(cc_.get('tkh_v4'))return s;if(s.getLastColumn()<24||s.getRange(1,24).getValue()!=='area'||s.getRange(1,19).getValue()!=='reason'||s.getRange(1,20).getValue()!=='log'||s.getRange(1,21).getValue()!=='payref'||s.getRange(1,22).getValue()!=='paid'||s.getRange(1,23).getValue()!=='did')s.getRange(1,19,1,6).setValues([['reason','log','payref','paid','did','area']]);if(s.getMaxColumns()<29)s.insertColumnsAfter(s.getMaxColumns(),29-s.getMaxColumns());if(s.getRange(1,27).getValue()!=='drv')s.getRange(1,25,1,3).setValues([['lat','lon','drv']]);if(s.getRange(1,28).getValue()!=='chg')s.getRange(1,28).setValue('chg');if(s.getRange(1,29).getValue()!=='sched')s.getRange(1,29).setValue('sched');cc_.put('tkh_v4','1',3600);return s;}
function safe_(v,n){v=String(v==null?'':v).slice(0,n||300);return /^[=+\-@]/.test(v)?"'"+v:v;}   // يمنع حقن المعادلات من بيانات العميل
function tkObj_(r){var it=[];try{it=JSON.parse(r[7]||'[]');}catch(_){}
  return {id:String(r[0]),time:new Date(r[1]).getTime(),name:String(r[2]),phone:norm_(r[3]),phone2:r[4]?norm_(r[4]):'',type:String(r[5]),address:String(r[6]),items:it,
    subtotal:+r[8]||0,discount:+r[9]||0,coupon:String(r[10]||''),fee:+r[11]||0,total:+r[12]||0,payment:String(r[13]),notes:String(r[14]||''),
    status:String(r[15]),updated:new Date(r[16]).getTime(),history:String(r[17]||''),reason:String(r[18]||''),log:String(r[19]||''),payref:String(r[20]||''),paid:r[21]===true||String(r[21]).toLowerCase()==='true',area:String(r[23]||''),lat:(r[24]===''||r[24]==null)?null:+r[24],lon:(r[25]===''||r[25]==null)?null:+r[25],drv:String(r[26]||''),chg:chgParse_(r[27]),sched:schedOf_(r[28])};}
/* ── الحسابات: المدير (من الكود) + موظفين (ورقة Staff) ── */
function hash_(salt,pass){return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,salt+'|'+pass).map(function(x){return ('0'+(x&255).toString(16)).slice(-2);}).join('');}
function staffSh_(){var ss=SpreadsheetApp.getActiveSpreadsheet(),s=ss.getSheetByName('Staff');
  if(!s){s=ss.insertSheet('Staff');s.getRange('A:D').setNumberFormat('@');s.appendRow(['username','salt','hash','name','active','created','level','access']);}
  else if(s.getLastColumn()<8){if(s.getMaxColumns()<8)s.insertColumnsAfter(s.getMaxColumns(),8-s.getMaxColumns());s.getRange(1,7,1,2).setValues([['level','access']]);}return s;}   // level: staff|sup|manager · access: dash|fleet|both
function staffMap_(){var c=CacheService.getScriptCache(),j=c.get('staff_v2');if(j){try{return JSON.parse(j);}catch(_){}}
  var m={};rows_(staffSh_()).forEach(function(r){var u=String(r[0]).toLowerCase();if(u)m[u]={salt:String(r[1]),hash:String(r[2]),name:String(r[3]||u),active:r[4]===true||String(r[4]).toLowerCase()==='true',level:rbacLv_(r[6]),access:rbacAc_(r[7],rbacLv_(r[6]))};});
  c.put('staff_v2',JSON.stringify(m),300);return m;}
/* ── أدوات أمان ── */
function eq_(a,b){a=String(a);b=String(b);var r=a.length^b.length,n=Math.max(a.length,b.length);for(var i=0;i<n;i++)r|=(a.charCodeAt(i)||0)^(b.charCodeAt(i)||0);return r===0;}   // مقارنة بزمن ثابت
function rl_(key,max,sec){var c=CacheService.getScriptCache(),n=+(c.get(key)||0);if(n>=max)return false;c.put(key,String(n+1),sec);return true;}   // حد معدّل بسيط
function bool_(v){return v===true||String(v).toLowerCase()==='true';}
function ymd_(v){if(v===''||v==null)return '';if(Object.prototype.toString.call(v)==='[object Date]')return Utilities.formatDate(v,'Africa/Cairo','yyyy-MM-dd');var x=String(v).trim();return /^\d{4}-\d{2}-\d{2}$/.test(x)?x:'';}
/* ── جلسات الداشبورد: التوكن بيتخزن مشفّر (SHA-256) في ورقة Sessions، والمتصفح مابيحتفظش بكلمة السر ── */
function sessSh_(){return sh_('Sessions',['hash','user','role','name','exp']);}
function login_(b){var au=auth_(b.user,b.pass);if(au.err)return au;
  if((b.app==='fleet'&&au.access==='dash')||(b.app==='dash'&&au.access==='fleet'))return {err:'noaccess'};   // الحساب مالوش صلاحية على الصفحة دي
  var tok=Utilities.getUuid().replace(/-/g,'')+Utilities.getUuid().replace(/-/g,''),ttl=b.remember?30*864e5:12*36e5,exp=Date.now()+ttl,h=hash_('tok',tok),s=sessSh_();
  var v=s.getDataRange().getValues(),nowT_=Date.now(),keep_=[],dead_=0;for(var i=1;i<v.length;i++){if(+v[i][4]<nowT_)dead_++;else keep_.push(v[i]);}
  if(dead_>0){s.getRange(2,1,v.length-1,v[0].length).clearContent();if(keep_.length)s.getRange(2,1,keep_.length,v[0].length).setValues(keep_);}   // تنضيف الجلسات المنتهية دفعة واحدة (بدل مسح صف صف — كان بيبطّأ الدخول)
  s.appendRow([h,au.user,au.role,au.name,exp]);
  CacheService.getScriptCache().put('ses_'+h,JSON.stringify({user:au.user,role:au.role,name:au.name,exp:exp}),Math.min(21600,Math.floor(ttl/1000)));
  return {role:au.role,level:au.level,access:au.access,user:au.user,name:au.name,token:tok,exp:exp};}
function sess_(user,token){var h=hash_('tok',String(token)),c=CacheService.getScriptCache(),j=c.get('ses_'+h),o=null;
  if(j){try{o=JSON.parse(j);}catch(_){}}
  if(!o){var v=sessSh_().getDataRange().getValues();for(var i=1;i<v.length;i++)if(String(v[i][0])===h){o={user:String(v[i][1]),role:String(v[i][2]),name:String(v[i][3]),exp:+v[i][4]};break;}
    if(o&&o.exp>Date.now())c.put('ses_'+h,JSON.stringify(o),Math.min(21600,Math.floor((o.exp-Date.now())/1000)));}
  if(!o||o.exp<Date.now()||o.user!==String(user||'').toLowerCase().trim())return {err:'bad_token'};
  if(o.user!==MANAGER_USER.toLowerCase()){var m=staffMap_()[o.user];if(!m||!m.active)return {err:'disabled'};return rbacAcct_(o.user,m);}   // الحساب المتوقّف بيتفصل فورًا، والدور والصلاحية دايمًا من ورقة Staff (أي تغيير بيسري فورًا)
  return {role:'manager',level:'manager',access:'both',user:o.user,name:o.name};}
function logout_(b){var h=hash_('tok',String(b.token||'')),s=sessSh_(),v=s.getDataRange().getValues();CacheService.getScriptCache().remove('ses_'+h);
  for(var i=v.length-1;i>=1;i--)if(String(v[i][0])===h)s.deleteRow(i+1);}
function authAny0_(b){return b.token?sess_(b.user,b.token):auth_(b.user,b.pass);}
function revokeUser_(u){var s=sessSh_(),v=s.getDataRange().getValues(),c=CacheService.getScriptCache();for(var i=v.length-1;i>=1;i--)if(String(v[i][1])===u){c.remove('ses_'+String(v[i][0]));s.deleteRow(i+1);}}   // يلغي كل جلسات المستخدم

/* ── الكوبونات (ورقة CouponDefs): بتتدار من الداشبورد، والسيرفر هو المرجع في الصلاحية والخصم ── */
var CD_HEAD=['code','type','value','min','firstOrderOnly','active','expires','maxUses','hidden','label','created'];
function cdSh_(){var ss=SpreadsheetApp.getActiveSpreadsheet(),s=ss.getSheetByName('CouponDefs');
  if(!s){s=ss.insertSheet('CouponDefs');s.appendRow(CD_HEAD);s.getRange('A:A').setNumberFormat('@');s.getRange('G:G').setNumberFormat('@');
    s.appendRow(['RED20','percent',20,0,true,true,'',0,false,'خصم 20% لأول طلب',new Date()]);
    s.appendRow(['WELCOME','fixed',20,150,true,true,'',0,true,'',new Date()]);}
  return s;}
function cdMap_(){var c=CacheService.getScriptCache(),j=c.get('cd_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var m={};rows_(cdSh_()).forEach(function(r){var code=String(r[0]).toUpperCase().trim();if(!code)return;var ex=ymd_(r[6]);
    m[code]={code:code,type:String(r[1])==='percent'?'percent':'fixed',value:+r[2]||0,min:+r[3]||0,first:bool_(r[4]),active:bool_(r[5]),exp:ex,
      expires:ex?Utilities.parseDate(ex+' 23:59:59','Africa/Cairo','yyyy-MM-dd HH:mm:ss').getTime():0,maxUses:+r[7]||0,hidden:bool_(r[8]),label:String(r[9]||'')};});
  c.put('cd_v1',JSON.stringify(m),60);return m;}
function cdUsesAll_(fresh){var c=CacheService.getScriptCache(),j=fresh?null:c.get('cdu_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var t=tk_(),n=t.getLastRow(),m={};
  if(n>=2){var cp=t.getRange(2,11,n-1,1).getValues(),st=t.getRange(2,16,n-1,1).getValues();
    for(var i=0;i<cp.length;i++){var k=String(cp[i][0]).toUpperCase();if(k&&String(st[i][0])!=='cancelled')m[k]=(m[k]||0)+1;}}
  c.put('cdu_v1',JSON.stringify(m),60);return m;}
function cdCheck_(d,sub,fresh){if(!d||!d.active)return 'coupon_invalid';if(d.expires&&d.expires<Date.now())return 'coupon_expired';
  if(d.maxUses&&(cdUsesAll_(fresh)[d.code]||0)>=d.maxUses)return 'coupon_limit';if(d.min&&sub<d.min)return 'coupon_min';return '';}
function cdDisc_(d,sub){var v=d.type==='percent'?Math.round(sub*d.value/100):d.value;return Math.min(v,sub);}
function cdPub_(d){return {code:d.code,type:d.type,value:d.value,min:d.min,firstOrderOnly:d.first,expires:d.exp,label:d.label,hidden:d.hidden};}
/* ── أسعار المنيو (ورقة MenuPrices): الداشبورد بتزامنها من الموقع، والسيرفر بيرفض أي صنف سعره أقل من سعره المعلن ── */
function mpMap_(){var c=CacheService.getScriptCache(),j=c.get('mp_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var m={};rows_(sh_('MenuPrices',['name','price','updated'])).forEach(function(r){var k=nm_(r[0]),p=+r[1];if(k&&p>0)m[k]=p;});c.put('mp_v1',JSON.stringify(m),300);return m;}
/* إحصائيات الكوبونات: الاستخدام + تكلفة الخصم + مين رجع يطلب تاني من غير الكود ده */
function cdStats_(){var t=tk_(),n=t.getLastRow(),rows=n>=2?t.getRange(Math.max(2,n-4999),1,Math.min(n-1,5000),t.getLastColumn()).getValues():[];
  var ok=rows.map(tkObj_).filter(function(o){return o.status!=='cancelled';}),byPh={};
  ok.forEach(function(o){(byPh[o.phone]=byPh[o.phone]||[]).push(o);});
  var plain=ok.filter(function(o){return !o.coupon;}),aovPlain=plain.length?plain.reduce(function(s,o){return s+o.total;},0)/plain.length:0,st={};
  ok.forEach(function(o){if(!o.coupon||/^RR-/.test(o.coupon))return;
    var s=st[o.coupon]=st[o.coupon]||{code:o.coupon,uses:0,discount:0,revenue:0,phones:{},ret:{}};
    s.uses++;s.discount+=o.discount;s.revenue+=o.total;s.phones[o.phone]=1;
    if((byPh[o.phone]||[]).some(function(x){return x.time>o.time&&x.coupon!==o.coupon;}))s.ret[o.phone]=1;});
  return {aovPlain:Math.round(aovPlain),stats:Object.keys(st).map(function(k){var s=st[k],cu=Object.keys(s.phones).length,rt=Object.keys(s.ret).length;
    return {code:k,uses:s.uses,discount:Math.round(s.discount),revenue:Math.round(s.revenue),customers:cu,returned:rt,returnRate:cu?rt/cu:0,aov:s.uses?Math.round(s.revenue/s.uses):0};})};}
/* ── تقدير وقت الوصول من الطلبات اللي اتسلّمت فعلًا (آخر ٢١ يوم، النسبة ٧٠٪ عشان التقدير متفائلش) ── */
function eta_(){var c=CacheService.getScriptCache(),j=c.get('eta_v2');if(j){try{return JSON.parse(j);}catch(_){}}
  var by={delivery:[],pickup:[]},ba={},lim=Date.now()-21*864e5;
  lastRows_(tk_(),1500).forEach(function(r){if(String(r[15])!=='delivered'||r[28])return;var t0=new Date(r[1]).getTime();if(t0<lim)return;var dt=0;
    String(r[17]||'').split(';').forEach(function(p){var a=p.split('@');if(a[0]==='delivered'&&a[1])dt=+a[1];});
    var m=(dt-t0)/60000;if(m<5||m>180)return;var pk=String(r[5])==='pickup';by[pk?'pickup':'delivery'].push(m);
    if(!pk&&r[23]){var k=String(r[23]);(ba[k]=ba[k]||[]).push(m);}});
  function pc(a,min){if(a.length<(min||5))return null;a.sort(function(x,y){return x-y;});return Math.round(a[Math.min(a.length-1,Math.floor(a.length*0.7))]);}   // نسبة ٧٠٪ عشان التقدير مايكونش متفائل
  var areas={};Object.keys(ba).forEach(function(k){var v=pc(ba[k],4);if(v)areas[k]=v;});
  var res={delivery:pc(by.delivery),pickup:pc(by.pickup),areas:areas};c.put('eta_v2',JSON.stringify(res),1800);return res;}
/* اقتراحات السلة: الأصناف اللي بتتطلب مع بعض في الطلبات الفعلية (كاش ساعة) */
function suggest_(){var c=CacheService.getScriptCache(),j=c.get('sg_v2');if(j){try{return JSON.parse(j);}catch(_){}}
  /* آخر ٩٠ يوم (مش آخر ١٥٠٠ أوردر): الاقتراحات تتحدّث مع المنيو والموسم. الترتيب بالـ lift: الصنف اللي بيتطلب مع ده أكتر من المعتاد، مش الصنف الأكتر مبيعًا عمومًا */
  var cnt={},pr={},N=0,from=Date.now()-90*864e5;
  rowsSince_(tk_(),from).forEach(function(r){if(String(r[15])==='cancelled')return;var t=r[1]?new Date(r[1]).getTime():0;if(t<from)return;var it=[];try{it=JSON.parse(r[7]||'[]');}catch(_){}
    var names=[];it.forEach(function(i){var n=String(i.n||'').replace(/\s*\(.*\)\s*$/,'').trim();if(n&&names.indexOf(n)<0)names.push(n);});names=names.slice(0,12);if(!names.length)return;N++;
    names.forEach(function(a){cnt[a]=(cnt[a]||0)+1;names.forEach(function(b2){if(a===b2)return;pr[a]=pr[a]||{};pr[a][b2]=(pr[a][b2]||0)+1;});});});
  var pairs={},keys=Object.keys(cnt).sort(function(x,y){return cnt[y]-cnt[x];});
  keys.filter(function(n){return cnt[n]>=3;}).slice(0,120).forEach(function(a){
    var ls=Object.keys(pr[a]||{}).map(function(b2){var ab=pr[a][b2],conf=ab/cnt[a],lift=N?conf/(cnt[b2]/N):1;return {n:b2,ab:ab,conf:conf,lift:lift,sc:conf*Math.sqrt(Math.max(lift,0.01))};});
    var good=ls.filter(function(x){return x.ab>=3&&x.lift>=1.15;}).sort(function(x,y){return y.sc-x.sc;}).slice(0,5);
    if(!good.length)good=ls.filter(function(x){return x.ab>=2;}).sort(function(x,y){return y.ab-x.ab;}).slice(0,4);   // داتا قليلة: نرجع لعدد المرات
    if(good.length)pairs[a]=good.map(function(x){return x.n;});});
  var res={ok:true,pairs:pairs,top:keys.slice(0,8)};c.put('sg_v2',JSON.stringify(res),3600);return res;}
/* ── آراء العملاء على الموقع: المتوسط من كل التقييمات (حقيقي)، والتعليقات اللي بتظهر بس اللي تقييمها >= الحد وما اتخبّتش — الاسم الأول بس ── */
function revCfg_(){var c=cfg_();return {on:c.rev_on==='true',min:Math.max(1,Math.min(5,+c.rev_min||4)),minN:Math.max(1,Math.min(1000,+c.rev_minn||10))};}
function reviews_(){var k=revCfg_();if(!k.on)return {ok:true,on:false};
  var c=CacheService.getScriptCache(),j=c.get('rv_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var rs=rows_(sh_('Ratings',['time','orderId','stars','comment','hide'])),n=0,sum=0;
  rs.forEach(function(r){var st=+r[2]||0;if(st>=1&&st<=5){n++;sum+=st;}});
  var res;if(n<k.minN)res={ok:true,on:false};
  else{var cand=rs.filter(function(r){var st=+r[2]||0;return st>=k.min&&String(r[3]||'').trim().length>=6&&String(r[4]||'')!=='x';}).slice(-40).reverse(),ids={},nm={};
    cand.forEach(function(r){ids[String(r[1]).toUpperCase()]=1;});
    lastRows_(tk_(),3000).forEach(function(r){var id=String(r[0]).toUpperCase();if(ids[id])nm[id]=String(r[2]||'').trim().split(/\s+/)[0].slice(0,14);});
    var items=[];cand.forEach(function(r){var id=String(r[1]).toUpperCase(),nn=nm[id]||'عميل';if(items.length>=12)return;items.push({n:nn,s:+r[2]||0,c:String(r[3]).trim().slice(0,160),t:new Date(r[0]).getTime()});});
    res={ok:true,on:true,avg:Math.round(sum/n*10)/10,count:n,items:items};}
  c.put('rv_v1',JSON.stringify(res),600);return res;}
/* بيرجّع {role,user,name} أو {err:'bad'|'locked'|'disabled'} */
function auth_(user,pass){
  var c=CacheService.getScriptCache(),u=String(user||'').toLowerCase().trim().replace(/[^a-z0-9_]/g,'').slice(0,20);
  if(!u)return {err:'bad'};
  var k='fail_'+u,f=+(c.get(k)||0),g=+(c.get('adm_fail')||0);
  if(f>=8||g>=60)return {err:'locked'};
  pass=String(pass||'');var r=null;
  if(u===MANAGER_USER.toLowerCase()){if(ADMIN_PIN&&eq_(pass,ADMIN_PIN))r={role:'manager',level:'manager',access:'both',user:u,name:'المدير'};}
  else{var m=staffMap_()[u];if(m&&eq_(hash_(m.salt,pass),m.hash)){if(!m.active)return {err:'disabled'};r=rbacAcct_(u,m);}}
  if(!r){c.put(k,String(f+1),600);c.put('adm_fail',String(g+1),600);return {err:'bad'};}
  if(f)c.remove(k);return r;}
function scanSince_(s,from){var last=s.getLastRow(),out=[],end=last;
  while(end>=2&&out.length<20000){var st=Math.max(2,end-999),ch=s.getRange(st,1,end-st+1,s.getLastColumn()).getValues();out=ch.concat(out);
    if(new Date(ch[0][1]).getTime()<from)break;end=st-1;}
  return out;}
function rowsSince_(s,from){var out=scanSince_(s,from);
  if(!out.length||new Date(out[0][1]).getTime()>from){var a=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Archive');if(a&&a.getLastRow()>1)out=scanSince_(a,from).concat(out);}   // التقارير الأقدم من فترة الأرشفة بتقرا الأرشيف كمان
  return out;}
/* ── إشعارات الحالة (OneSignal) — بتوصل للعميل حتى لو الموقع/التطبيق مقفول ──
 *  الإعداد: Project Settings ▸ Script properties، ضيف:
 *    ONESIGNAL_APP_ID  = الـ App ID من OneSignal
 *    ONESIGNAL_API_KEY = الـ REST API Key (من Settings ▸ Keys & IDs)
 *    SITE_URL          = رابط الموقع (مثال https://yourname.github.io/rr/index.html) عشان الضغط على الإشعار يفتح التتبع
 *  وبعد اللصق شغّل الدالة pushTest مرة واحدة من المحرر وادّي الصلاحية (External request). */
function push_(did,id,st,type,reason){   // did = معرّف الجهاز العشوائي المخزّن مع الطلب (مش رقم الموبايل)
  try{
    var P=PropertiesService.getScriptProperties(),app=P.getProperty('ONESIGNAL_APP_ID'),key=P.getProperty('ONESIGNAL_API_KEY'),site=P.getProperty('SITE_URL')||'';
    if(!app||!key||!/^[a-f0-9]{32}$/.test(String(did||'')))return;
    var pk=type==='pickup',tag='#'+id,M={
      confirmed:['طلبك اتأكد ✅','بدأنا نجهّز طلبك '+tag],
      preparing:['بنجهّز طلبك 👨‍🍳','طلبك '+tag+' بيتحضّر طازج'],
      out:pk?['طلبك جاهز 🏪','طلبك '+tag+' جاهز تستلمه من الفرع']:['طلبك في الطريق 🛵','الطيار خرج بطلبك '+tag+' وهيوصلك قريب'],
      delivered:['تم التسليم 🎉','بالهنا والشفا! قيّم تجربتك مع طلبك '+tag+' ⭐'],
      cancelled:['طلبك اتلغى ❌',reason?('السبب: '+reason):'كلمنا لو محتاج مساعدة'],
      reqok:['اتنفّذ طلبك ✅','المطعم وافق على طلبك للتعديل في '+tag],reqno:['المطعم مقدرش ينفّذ طلبك',reason?('السبب: '+reason):'كلمنا لو محتاج مساعدة']};
    var m=M[st];if(!m)return;
    var body={app_id:app,target_channel:'push',include_aliases:{external_id:[did]},headings:{en:m[0],ar:m[0]},contents:{en:m[1],ar:m[1]},
      ttl:43200,priority:10,web_push_topic:'rr'+String(id).replace(/[^A-Za-z0-9]/g,''),collapse_id:'rr'+String(id).replace(/[^A-Za-z0-9]/g,'')};
    if(site)body.url=site.split('#')[0]+'#track='+id;
    var rs=UrlFetchApp.fetch('https://api.onesignal.com/notifications?c=push',{method:'post',contentType:'application/json',headers:{Authorization:'Key '+key},payload:JSON.stringify(body),muteHttpExceptions:true});
    var rc=rs&&rs.getResponseCode?rs.getResponseCode():200;pushLog_(id,st,rc,rc>=300&&rs.getContentText?String(rs.getContentText()).slice(0,160):'');
  }catch(e){pushLog_(id,st,0,String(e&&e.message||e).slice(0,160));}
}
/* ── مراقبة الإشعارات: أي فشل بيتسجّل في ورقة PushLog، والداشبورد بتعرض الحالة، وبيجيلك إيميل (مرة كل ٦ ساعات) لو المفتاح/الحساب فيه مشكلة ── */
/* ═══ إشعارات الموظفين والطيارين (OneSignal — نفس إعدادات إشعارات العميل) ═══
 *  - الموظف/المدير: external_id = stf_<hash> (بيتحسب من ot_key + اسم المستخدم) وبياخده من الأكشن pushReg بعد الدخول.
 *  - الطيار: external_id = drv_<توكن صفحته> (نفس t في رابط صفحة الطيار).
 *  لازم Script properties: ONESIGNAL_APP_ID و ONESIGNAL_API_KEY و SITE_URL (موجودين لإشعارات العميل) + ot_key متحدد في الإعدادات. */
function stfId_(u){var k=cfg_().ot_key;return k?'stf_'+hash_(k+'|stfpush',String(u).toLowerCase()).slice(0,24):'';}
function pushIds_(){var ids=[],m=stfId_(MANAGER_USER);if(m)ids.push(m);var sm=staffMap_();Object.keys(sm).forEach(function(u){if(sm[u].active){var x=stfId_(u);if(x)ids.push(x);}});return ids;}
function siteDir_(){var s=PropertiesService.getScriptProperties().getProperty('SITE_URL')||'';return s?s.split('#')[0].split('?')[0].replace(/[^\/]*$/,''):'';}
function pushTo_(ids,title,msg,url,key,extra){
  try{
    var P=PropertiesService.getScriptProperties(),app=P.getProperty('ONESIGNAL_APP_ID'),ak=P.getProperty('ONESIGNAL_API_KEY');
    if(!app||!ak||!ids||!ids.length)return {rc:-1,txt:''};
    var tp='rr'+String(key||'x').replace(/[^A-Za-z0-9]/g,'').slice(0,40);
    var bd={app_id:app,target_channel:'push',include_aliases:{external_id:ids.slice(0,200)},headings:{en:title,ar:title},contents:{en:msg,ar:msg},ttl:3600,priority:10,web_push_topic:tp,collapse_id:tp};
    if(url)bd.url=url;
    if(extra)for(var xk in extra)bd[xk]=extra[xk];
    var rs=UrlFetchApp.fetch('https://api.onesignal.com/notifications?c=push',{method:'post',contentType:'application/json',headers:{Authorization:'Key '+ak},payload:JSON.stringify(bd),muteHttpExceptions:true});
    var rc=rs&&rs.getResponseCode?rs.getResponseCode():200;pushLog_(String(key||'').slice(0,20),'staff',rc,rc>=300&&rs.getContentText?String(rs.getContentText()).slice(0,160):'');
    return {rc:rc,txt:(rs&&rs.getContentText?String(rs.getContentText()):'')};
  }catch(e){pushLog_(String(key||'').slice(0,20),'staff',0,String(e&&e.message||e).slice(0,160));return {rc:0,txt:''};}
}
function pushStaff_(title,msg,key){var d=siteDir_();pushTo_(pushIds_(),title,msg,d?d+'dashboard.html':'',key);}
/* قناة إشعارات الطيار: Script property اسمها DRV_CHANNEL_ID = Channel ID من OneSignal ▸ Settings ▸ Push & In-App ▸ Android Notification Channels (القناة بصوت custom اسمه new_order، Importance=Urgent). من غيرها الصوت بيرجع للافتراضي على أندرويد 8+. */
function drvPushExtra_(){var P=PropertiesService.getScriptProperties(),ch=P.getProperty('DRV_CHANNEL_ID')||'',x={android_sound:'new_order'};if(ch)x.android_channel_id=ch;
  if(P.getProperty('DRV_WEB_PUSH')!=='1')x.isAndroid=true;   // إشعارات الطيار لتطبيق الأندرويد بس — عشان اشتراك المتصفح/PWA لنفس الطيار ميبعتش إشعار بيفتح المتصفح. لو في طيارين لسه على الويب بس (مثلاً آيفون) ضيف Script property: DRV_WEB_PUSH = 1
  return x;}
/* الطلب اتلغى وهو مع طيار → إشعار للطيار بالسبب (والسبب بيظهر كمان في سجل الطيار) */
function drvCancelNote_(t,r,old,id,reason){try{if(old!=='out')return;var dv=String(t.getRange(r,27).getValue()||'');if(!dv||!drvName_(dv))return;var tk=drvTok_(dv);if(!tk)return;var d=siteDir_(),
  ct='❌ الطلب #'+id+' اتلغى',cm='السبب: '+(String(reason||'').trim().slice(0,100)||'مفيش سبب مسجّل')+' — متكملش توصيله';
  pushTo_(['drv_'+tk],ct,cm,d?d+'driver.html?d='+encodeURIComponent(dv)+'&t='+tk:'','X'+id+dv,drvPushExtra_());ringAdd_('N'+id,dv,id,'cancel',ct,cm+' — دوس «تمام» في التطبيق');}catch(_){}}
/* ═══ جغرافيا الفرع: «طلع/رجع» تلقائي من إشارة الطيار (Script properties: BRANCH_LAT و BRANCH_LON و BRANCH_RADIUS بالمتر — الافتراضي 150) ═══ */
function branch_(){var c=CacheService.getScriptCache(),j=c.get('br_v1');if(j){try{var o=JSON.parse(j);return o.ok?o.v:null;}catch(_){}}
  var P=PropertiesService.getScriptProperties(),la=parseFloat(P.getProperty('BRANCH_LAT')),lo=parseFloat(P.getProperty('BRANCH_LON')),R=parseFloat(P.getProperty('BRANCH_RADIUS'))||150,ok=isFinite(la)&&isFinite(lo)&&Math.abs(la)<=90&&Math.abs(lo)<=180;
  c.put('br_v1',JSON.stringify({ok:ok,v:ok?[la,lo,R]:null}),600);return ok?[la,lo,R]:null;}
/* ═══ رسوم التوصيل من الدبوس: مسافة من الفرع × معامل الطرق ← شرائح ═══
   Script properties: FEE_TIERS = «كم:رسوم» مفصولة بفاصلة، مثال 2:25,4:35,6:45,8:60 (آخر شريحة = أقصى مسافة توصيل — بعدها الطلب بيتقفل) · FEE_FACTOR = معامل الطرق (الافتراضي 1.3) · لازم BRANCH_LAT و BRANCH_LON.
   لو FEE_TIERS فاضية الرسوم بتفضل حسب المنطقة زي ما هي. التعديل بيسري خلال دقيقة. */
function feePin_(){var c=CacheService.getScriptCache(),j=c.get('fp_v1');if(j){try{var o0=JSON.parse(j);return o0.on?o0:null;}catch(_){}}
  var P=PropertiesService.getScriptProperties(),br=branch_(),ts=[];
  String(P.getProperty('FEE_TIERS')||'').split(/[,،\s]+/).forEach(function(x){var p=x.split(':'),k=parseFloat(p[0]),f=parseFloat(p[1]);if(isFinite(k)&&k>0&&isFinite(f)&&f>=0&&f<=150)ts.push([k,Math.round(f)]);});
  ts.sort(function(a,b){return a[0]-b[0];});
  var fc=parseFloat(P.getProperty('FEE_FACTOR'));if(!isFinite(fc)||fc<1||fc>3)fc=1.3;
  var o=(br&&ts.length)?{on:true,branch:[br[0],br[1]],tiers:ts,factor:fc}:{on:false};
  c.put('fp_v1',JSON.stringify(o),60);return o.on?o:null;}
function feeQuote_(lat,lon){var f=feePin_();if(!f)return null;
  var r=function(x){return x*Math.PI/180;},a=r(f.branch[0]),b=r(lat),dl=r(lat-f.branch[0]),dn=r(lon-f.branch[1]),
    h=Math.pow(Math.sin(dl/2),2)+Math.cos(a)*Math.cos(b)*Math.pow(Math.sin(dn/2),2),
    km=Math.round(12742*Math.asin(Math.sqrt(h))*f.factor*10)/10;
  for(var i=0;i<f.tiers.length;i++)if(km<=f.tiers[i][0])return {km:km,fee:f.tiers[i][1],out:false};
  return {km:km,fee:f.tiers[f.tiers.length-1][1],out:true};}
function distM_(a,b,c,d){var r=function(x){return x*Math.PI/180;},h=Math.pow(Math.sin(r(c-a)/2),2)+Math.cos(r(a))*Math.cos(r(c))*Math.pow(Math.sin(r(d-b)/2),2);return 12742000*Math.asin(Math.sqrt(h));}
function geoUpdate_(id,lat,lon){try{var br=branch_();if(!br)return;var c=CacheService.getScriptCache(),k='gf_'+id,s={at:null,left:0,ret:0},j=c.get(k);if(j){try{s=JSON.parse(j);}catch(_){}}
  var d=distM_(lat,lon,br[0],br[1]),now=Date.now();
  if(s.at===null||s.at===undefined){s.at=d<=br[2];if(s.at)s.ret=now;}   // أول إشارة
  else if(!s.at&&d<=br[2]){s.at=true;s.ret=now;}                       // رجع المطعم
  else if(s.at&&d>br[2]*1.6){s.at=false;s.left=now;}                    // طلع (هستيرسيس 1.6× عشان الإشارة المتذبذبة)
  c.put(k,JSON.stringify(s),21600);}catch(e){}}
/* ═══ تأكيد استلام الطيار للطلب + تنبيهات المراقبة (بتشتغل من نبض adminList) ═══ */
function ackKey_(id){return 'ack_'+String(id).toUpperCase();}
function outAtOf_(o){var t=0;String(o.history||'').split(';').forEach(function(x){var p=x.split('@');if(p[0]==='out'&&+p[1])t=+p[1];});return t||+o.updated||o.time;}
function pushIdsFleet_(){var ids=[],m=stfId_(MANAGER_USER);if(m)ids.push(m);var sm=staffMap_();Object.keys(sm).forEach(function(u){if(sm[u].active&&sm[u].access!=='dash'){var x=stfId_(u);if(x)ids.push(x);}});return ids;}   // المدير + اللي يدخل على المراقبة
function pushFleet_(title,msg,key){var d=siteDir_();pushTo_(pushIdsFleet_(),title,msg,d?d+'fleet.html':'',key);}
function pushDriverNudge_(o,dv){var tk=drvTok_(dv);if(!tk)return;var d=siteDir_(),x=drvPushExtra_();if(d)x.web_url=d+'driver.html?d='+encodeURIComponent(dv)+'&t='+tk;
  pushTo_(['drv_'+tk],'⚠️ اكّد استلام الطلب #'+o.id,'افتح التطبيق ودوس «استلمت الطلب» — الإدارة مستنية','','N'+o.id+dv,x);}
function fleetWatch_(all,dl){var c=CacheService.getScriptCache(),now=Date.now(),n=0;
  for(var i=0;i<all.length&&n<2;i++){var o=all[i];if(o.type==='pickup')continue;var st=o.status;
    if(st==='out'){var dv=(dl.asg&&dl.asg[o.id])||o.drv;if(!dv||(dl.ack&&dl.ack[o.id]))continue;var m=(now-outAtOf_(o))/60000;
      if(m>=3&&m<30&&!c.get('na_'+o.id)){c.put('na_'+o.id,'1',3600);pushFleet_('📵 الطيار ماأكدش الاستلام','الطيار '+(drvName_(dv)||'؟')+' — طلب #'+o.id+' بقاله '+Math.round(m)+' د','A'+o.id);n++;}}
    else if(st==='new'||st==='confirmed'||st==='preparing'){var m2=(now-(o.sched||o.time))/60000;
      if(m2>=(o.sched?10:40)&&m2<360&&!c.get('nl_'+o.id)){c.put('nl_'+o.id,'1',21600);pushFleet_('⏰ طلب متأخر في المطعم','طلب #'+o.id+' — '+Math.round(m2)+' د ولسه ماخرجش','L'+o.id);n++;}}}}
/* ═══ رنين متكرر عند المندوب لحد ما يدوس «تمام» ═══
   كل تنبيه مهم (طلب جديد / تأكيد-إلغاء تحويل / إلغاء طلب) بيتسجّل في شيت RingQ ويتعاد إرساله كل ~30 ثانية (بنفس collapse_id فبيستبدل اللي قبله)
   لحد ما المندوب يدوس «استلمت الطلب» أو «تمام» في التطبيق (أو بعد RING_MAX_MIN دقيقة). بيشتغل من trigger كل دقيقة (ringTick_) — بيتركّب لوحده، أو شغّل setupRing() مرة من المحرر.
   Script property اختيارية: RING_KINDS = new,pay,cancel (احذف نوع عشان يبطّل يتكرر) */
var RING_EVERY=25000,RING_MAX_MIN=12,RING_MAX_N={new:24,pay1:8,pay0:8,cancel:8,loc:10};
function ringSh_(){return sh_('RingQ',['key','driver','order','kind','title','msg','t0','last','n','done']);}
function ringKinds_(){var p=PropertiesService.getScriptProperties().getProperty('RING_KINDS');return p===null?['new','pay','cancel','loc']:String(p).split(',');}
function ringFind_(s,key){var n=s.getLastRow();if(n<2)return 0;var v=s.getRange(2,1,n-1,1).getValues();for(var i=v.length-1;i>=0;i--)if(String(v[i][0])===key)return i+2;return 0;}
function ringAdd_(key,dv,id,kind,title,msg){try{var kg=String(kind).replace(/[01]$/,'');if(ringKinds_().indexOf(kg)<0)return;
  var s=ringSh_(),r=ringFind_(s,key),now=Date.now();
  if(r)s.getRange(r,2,1,9).setValues([[dv,id,kind,title,msg,now,0,0,'']]);else s.appendRow([key,dv,id,kind,title,msg,now,0,0,'']);
  CacheService.getScriptCache().put('ring_open','1',900);ringEnsure_();}catch(e){}}
function ringDone_(key,dv){try{if(!CacheService.getScriptCache().get('ring_open'))return;var s=ringSh_(),r=ringFind_(s,key);
  if(r&&!s.getRange(r,10).getValue()&&(!dv||String(s.getRange(r,2).getValue())===String(dv)))s.getRange(r,10).setValue(1);}catch(e){}}
function ringSend_(r){var dv=String(r[1]),tk=drvTok_(dv);if(!tk||!drvName_(dv))return;var d=siteDir_(),x=drvPushExtra_();if(d)x.web_url=d+'driver.html?d='+encodeURIComponent(dv)+'&t='+tk;
  pushTo_(['drv_'+tk],String(r[4]),String(r[5]),'','R'+String(r[0])+dv,x);}
/* حماية لو الموبايل قتل خدمة التتبّع: الطيار «في الشغل» (آخر إشارة من تطبيق v7+ ومادسش أنهي الشغل) وإشارته وقفت 150 ثانية → رنين «افتح التطبيق» لحد ما الموقع يرجع (حلقة واحدة لكل انقطاع) */
function locWatch_(){try{var ds=drv_();if(!ds.length)return;var c=CacheService.getScriptCache(),ks=[];ds.forEach(function(d){ks.push('on_'+d.id,'otl_'+d.id,'lw_'+d.id);});var g=c.getAll(ks),now=Date.now();
  ds.forEach(function(d){if(!g['on_'+d.id]||g['lw_'+d.id])return;var t=0;try{t=+JSON.parse(g['otl_'+d.id]||'{}').t||0;}catch(_){}
    if(now-t<150000)return;c.put('lw_'+d.id,'1',21600);
    ringAdd_('L'+d.id,d.id,'','loc','📡 موقعك واقف — افتح التطبيق','التتبّع وقف عندك والإدارة مش شايفة مكانك. افتح تطبيق ريد روستر عشان يرجع يشتغل.');});}catch(e){}}
function ringTick_(){try{locWatch_();}catch(_){}var s=ringSh_();if(s.getLastRow()<2)return;
  for(var pass=0;pass<2;pass++){var n=s.getLastRow(),v=s.getRange(2,1,n-1,10).getValues(),now=Date.now(),act=0;
    v.forEach(function(r,i){if(r[9])return;var mx=RING_MAX_N[r[3]]||8;
      if(now-r[6]>RING_MAX_MIN*60000||+r[8]>=mx){s.getRange(i+2,10).setValue(1);return;}
      act++;if(now-r[7]>=RING_EVERY){try{ringSend_(r);}catch(_){}s.getRange(i+2,8,1,2).setValues([[now,(+r[8])+1]]);}});
    if(!act||pass===1)break;Utilities.sleep(30000);}
  try{if(s.getLastRow()>150){var all=s.getRange(2,1,s.getLastRow()-1,10).getValues().filter(function(r){return !r[9];});s.getRange(2,1,s.getLastRow()-1,10).clearContent();if(all.length)s.getRange(2,1,all.length,10).setValues(all);}}catch(_){}}
function ringEnsure_(){try{var c=CacheService.getScriptCache();if(c.get('rt_ok'))return;if(hasTrig_('ringTick_')===false)ScriptApp.newTrigger('ringTick_').timeBased().everyMinutes(1).create();c.put('rt_ok','1',21600);}catch(e){}}
function setupRing(){ScriptApp.getProjectTriggers().forEach(function(t){if(t.getHandlerFunction()==='ringTick_')ScriptApp.deleteTrigger(t);});ScriptApp.newTrigger('ringTick_').timeBased().everyMinutes(1).create();return 'ok';}
function ringOpenFor_(dv){try{if(!CacheService.getScriptCache().get('ring_open'))return [];var s=ringSh_(),n=s.getLastRow();if(n<2)return [];var o=[];
  s.getRange(2,1,n-1,10).getValues().forEach(function(r){if(!r[9]&&String(r[1])===dv&&(r[3]==='pay1'||r[3]==='pay0'))o.push({id:String(r[2]),k:r[3],msg:String(r[5]),t:+r[6]});});return o;}catch(e){return [];}}
/* الإدارة أكّدت (أو شالت) تحويل طلب مع المندوب → إشعار للمندوب: متحصّلش فلوس / اتأكد قبل التسليم */
function payNote_(dv,id,paid,pay,total){try{var tk=drvTok_(dv);if(!tk||!drvName_(dv))return false;var d=siteDir_(),x=drvPushExtra_();if(d)x.web_url=d+'driver.html?d='+encodeURIComponent(dv)+'&t='+tk;
  var pn={wallet:'محفظة',instapay:'إنستا باي'}[pay]||'تحويل';
  var pt_=paid?'✅ العميل دفع — متحصّلش فلوس':'⚠️ التحويل اتلغى — اتأكد قبل التسليم',pm_=paid?'طلب #'+id+' — دفع '+pn+' ('+total+' ج.م) واتأكد. سلّم الطلب من غير تحصيل.':'طلب #'+id+' — تأكيد التحويل اتشال. كلّم الفرع قبل ما تسلّم.';
  pushTo_(['drv_'+tk],pt_,pm_,'','P'+id+dv+(paid?'1':'0'),x);ringAdd_('N'+id,dv,id,paid?'pay1':'pay0',pt_,pm_+' — دوس «تمام» في التطبيق');return true;}catch(e){return false;}}
function pushDriver_(dv,id,msg){var tk=drvTok_(dv);if(!tk){pushLog_('D'+id,'drv-notoken',404,'ot_key غير مضبوط');return;}var d=siteDir_();
  var x=drvPushExtra_();if(d)x.web_url=d+'driver.html?d='+encodeURIComponent(dv)+'&t='+tk;   // web_url للمتصفح بس — بدون url عشان الضغط على الإشعار يفتح التطبيق مش المتصفح
  var r=pushTo_(['drv_'+tk],'🛵 طلب جديد معاك #'+id,msg,'','D'+id+dv,x);
  ringAdd_('O'+id,dv,id,'new','🔔 طلب #'+id+' مستنيك — دوس «استلمت»',msg+' — دوس «استلمت الطلب» في التطبيق');
  try{var j=JSON.parse((r&&r.txt)||'{}');if(r&&r.rc>=200&&r.rc<300&&(!j.id||(j.errors&&j.errors.invalid_aliases)))pushLog_('D'+id,'drv-noreg',404,String(r.txt).slice(0,160));}catch(_){}}   // لو OneSignal رجّع 200 بس مفيش جهاز مسجّل للطيار → يتسجّل في PushLog
function pushLog_(id,st,code,msg){try{var P=PropertiesService.getScriptProperties(),now=Date.now();
  if(code>=200&&code<300){P.setProperty('PUSH_LAST',JSON.stringify({ok:true,t:now}));CacheService.getScriptCache().remove('ph_v1');return;}
  var s=sh_('PushLog',['time','order','status','code','msg']);s.appendRow([new Date(now),safe_(id,20),st,code,safe_(msg,160)]);if(s.getLastRow()>400)s.deleteRows(2,150);
  P.setProperty('PUSH_LAST',JSON.stringify({ok:false,t:now,code:code,msg:String(msg).slice(0,120)}));CacheService.getScriptCache().remove('ph_v1');
  if((code===401||code===403||code===0)&&rl_('push_mail',1,21600))alertMail_('⚠️ إشعارات العملاء مش بتتبعت','OneSignal رجّع خطأ '+code+': '+String(msg).slice(0,200)+'\n\nراجع Script properties: ONESIGNAL_APP_ID و ONESIGNAL_API_KEY (ممكن المفتاح اتغيّر أو الحساب فيه مشكلة).');
}catch(e){}}
function pushHealth_(){var c=CacheService.getScriptCache(),j=c.get('ph_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var P=PropertiesService.getScriptProperties(),conf=!!(P.getProperty('ONESIGNAL_APP_ID')&&P.getProperty('ONESIGNAL_API_KEY')),last=null;try{last=JSON.parse(P.getProperty('PUSH_LAST')||'null');}catch(_){}
  var ss=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('PushLog'),f24=0,rec=[];
  if(ss&&ss.getLastRow()>1){var n=ss.getLastRow()-1,v=ss.getRange(Math.max(2,ss.getLastRow()-99),1,Math.min(100,n),5).getValues(),lim=Date.now()-864e5;
    v.forEach(function(r){if(new Date(r[0]).getTime()>=lim)f24++;});rec=v.slice(-6).reverse().map(function(r){return {t:new Date(r[0]).getTime(),id:String(r[1]),st:String(r[2]),code:+r[3],msg:String(r[4]||'')};});}
  var state=!conf?'off':(last&&!last.ok&&(last.code===401||last.code===403||last.code===0))?'bad':(f24>0||(last&&!last.ok))?'warn':last?'ok':'idle';
  var res={configured:conf,state:state,last:last,fails24:f24,recent:rec};c.put('ph_v1',JSON.stringify(res),60);return res;}
function pushTest(){push_(PropertiesService.getScriptProperties().getProperty('TEST_DID')||'','TEST','confirmed','delivery','');}   // ضيف Script property اسمها TEST_DID وقيمتها localStorage.rr_did من متصفحك (Console ▸ localStorage.rr_did)
/* ── ربط الحساب بالجهاز: النقاط ماتتشافش ولا تتبدّل إلا من جهاز عمل طلب بالرقم ده (did اتخزّن مع الطلب) ── */
var DID_RE=/^[a-f0-9]{32}$/;
function tkCols_(){var t=tk_(),n=t.getLastRow();if(n<2)return {n:0,P:[],S:[],D:[]};return {n:n-1,P:t.getRange(2,4,n-1,1).getValues(),S:t.getRange(2,16,n-1,1).getValues(),D:t.getRange(2,23,n-1,1).getValues()};}
function ownsPhone_(ph,did){did=String(did||'');if(!DID_RE.test(did)||ph.length!==11)return false;var c=CacheService.getScriptCache(),k='own_'+ph+'_'+did;if(c.get(k))return true;
  if(!rl_('own_scan',300,600))return false;   // حد لعدد الفحوصات عشان محدش يستنزف الشيت بمحاولات تخمين
  var X=tkCols_();for(var i=X.n-1;i>=0;i--)if(String(X.D[i][0])===did&&norm_(X.P[i][0])===ph){c.put(k,'1',900);return true;}return false;}
/* ── حظر وتنبيه الأرقام (ورقة Blocklist) ── */
var STRIKES_BLOCK=3;   // عدد التنبيهات اللي بيتحظر عندها الرقم تلقائيًا
function blSh_(){var ss=SpreadsheetApp.getActiveSpreadsheet(),s=ss.getSheetByName('Blocklist');if(!s){s=ss.insertSheet('Blocklist');s.getRange('A:A').setNumberFormat('@');s.appendRow(['phone','strikes','blocked','reason','by','time']);}return s;}
function blMap_(){var c=CacheService.getScriptCache(),j=c.get('bl_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var m={};rows_(blSh_()).forEach(function(r){var p=norm_(r[0]);if(p.length===11)m[p]={s:+r[1]||0,b:bool_(r[2]),reason:String(r[3]||''),by:String(r[4]||''),t:r[5]?new Date(r[5]).getTime():0};});c.put('bl_v1',JSON.stringify(m),60);return m;}
function blSave_(ph,strikes,blocked,reason,by){var s=blSh_(),v=s.getDataRange().getValues(),ix=-1;for(var i=1;i<v.length;i++)if(norm_(v[i][0])===ph){ix=i+1;break;}
  var row=[ph,strikes,!!blocked,safe_(reason,120),safe_(by,20),new Date()];if(ix<0){s.appendRow([ "'"+ph].concat(row.slice(1)));}else s.getRange(ix,1,1,6).setValues([["'"+ph].concat(row.slice(1))]);CacheService.getScriptCache().remove('bl_v1');}
function blDelete_(ph){var s=blSh_(),v=s.getDataRange().getValues();for(var i=v.length-1;i>=1;i--)if(norm_(v[i][0])===ph)s.deleteRow(i+1);CacheService.getScriptCache().remove('bl_v1');}
function cancelCounts_(){var c=CacheService.getScriptCache(),j=c.get('cc_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var t=tk_(),n=t.getLastRow(),m={};if(n>=2){var st=Math.max(2,n-2999),cnt=n-st+1,P=t.getRange(st,4,cnt,1).getValues(),S=t.getRange(st,16,cnt,1).getValues();for(var i=0;i<cnt;i++)if(String(S[i][0])==='cancelled'){var p=norm_(P[i][0]);m[p]=(m[p]||0)+1;}}
  c.put('cc_v1',JSON.stringify(m),300);return m;}
function flags_(list){var bm=blMap_(),cc=cancelCounts_(),fl={};list.forEach(function(o){var p=o.phone;if(fl[p]!==undefined)return;var x=bm[p],k=cc[p]||0;if(x||k>=2)fl[p]={s:x?x.s:0,b:x?!!x.b:false,c:k};});return fl;}
/* ── تحقق رقم العميل بواتساب: العميل بيبعت الكود لرقم المطعم، والموظف بيأكد من الداشبورد (يدوي) ──
   الأرقام المتحقق منها بتتخزّن في ورقة Verified، وأي رقم عنده طلب اتسلّم قبل كده بيتعتبر متحقق (عشان العملاء القدام مايتسألوش) */
function vfSh_(){return sh_('Verified',['phone','time','by','how']);}
function vfpSh_(){return sh_('VerPending',['phone','code','time','state']);}
function waNum_(v){var d=String(v||'').replace(/[٠-٩]/g,function(x){return '٠١٢٣٤٥٦٧٨٩'.indexOf(x)}).replace(/\D/g,'');if(/^0\d{10}$/.test(d))d='20'+d.slice(1);return /^\d{11,15}$/.test(d)?d:'';}
function vfMap_(){var c=CacheService.getScriptCache(),j=c.get('vf_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var m={};rows_(vfSh_()).forEach(function(r){var p=norm_(r[0]);if(p.length===11)m[p]=1;});c.put('vf_v1',JSON.stringify(m),120);return m;}
function delPhones_(){var c=CacheService.getScriptCache(),j=c.get('dp_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var t=tk_(),n=t.getLastRow(),m={};if(n>=2){var st=Math.max(2,n-2999),cnt=n-st+1,P=t.getRange(st,4,cnt,1).getValues(),S=t.getRange(st,16,cnt,1).getValues();for(var i=0;i<cnt;i++)if(String(S[i][0])==='delivered'){var p=norm_(P[i][0]);m[p]=1;}}
  c.put('dp_v1',JSON.stringify(m),300);return m;}
function vfOk_(ph){return !!(vfMap_()[ph]||delPhones_()[ph]);}
function vfCode_(ph){var c=CacheService.getScriptCache(),k='vfc_'+ph,cd=c.get(k);if(cd)return cd;
  cd=String(100000+Math.floor(Math.random()*900000));c.put(k,cd,1800);c.remove('vfr_'+ph);vfpSh_().appendRow(["'"+ph,cd,new Date(),'']);c.remove('vfpl_v1');return cd;}
function vfPend_(){var c=CacheService.getScriptCache(),j=c.get('vfpl_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var lim=Date.now()-1800000,seen={},out=[];lastRows_(vfpSh_(),80).reverse().forEach(function(r){var p=norm_(r[0]),t=r[2]?new Date(r[2]).getTime():0;if(p.length!==11||seen[p]||t<lim)return;seen[p]=1;if(String(r[3]||'')!==''||vfOk_(p))return;out.push({phone:p,code:String(r[1]),t:t});});
  c.put('vfpl_v1',JSON.stringify(out),8);return out;}
function vfMark_(ph,st){var s=vfpSh_(),n=s.getLastRow();if(n>=2){var a=Math.max(2,n-79),v=s.getRange(a,1,n-a+1,4).getValues();for(var i=0;i<v.length;i++)if(norm_(v[i][0])===ph&&String(v[i][3]||'')==='')s.getRange(a+i,4).setValue(st);}CacheService.getScriptCache().remove('vfpl_v1');}
function vfSave_(ph,by,how){var s=vfSh_(),v=s.getDataRange().getValues(),has=false;for(var i=1;i<v.length;i++)if(norm_(v[i][0])===ph){has=true;break;}
  if(!has)s.appendRow(["'"+ph,new Date(),safe_(by,20),safe_(how,20)]);var c=CacheService.getScriptCache();c.remove('vf_v1');c.remove('vfpl_v1');}
/* ── تقييم منخفض: آخر ١٤ يوم (١-٢ نجمة) — بنفس القايمة بتتعمل متابعة (ورقة Follow) ── */
function lowRate_(){var c=CacheService.getScriptCache(),j=c.get('lr_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var lim=Date.now()-14*864e5,l=lastRows_(sh_('Ratings',['time','orderId','stars','comment']),400).map(function(r){return {t:new Date(r[0]).getTime(),id:String(r[1]),stars:+r[2]||0,comment:String(r[3]||'')};}).filter(function(x){return x.stars<=2&&x.t>=lim;}).reverse();
  var lst=l.slice(0,40),om=ordFind_(lst.map(function(x){return x.id;}));lst.forEach(function(x){var o=om[x.id.toUpperCase()];if(o)x.o=ordLite_(o);});var res={n:l.length,list:lst};c.put('lr_v1',JSON.stringify(res),120);return res;}
/* ── متابعة (ورقة Follow): مفتاح → {d:اتحل؟, n:ملاحظة, b:مين, t:وقت} — بتتشارك بين كل الأجهزة ── */
function followMap_(){var c=CacheService.getScriptCache(),j=c.get('fl_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var s=sh_('Follow',['key','done','note','by','time']),m={},n=s.getLastRow();
  if(n>=2)s.getRange(Math.max(2,n-499),1,Math.min(n-1,500),5).getValues().forEach(function(r){var k=String(r[0]);if(k)m[k]={d:r[1]===true||String(r[1]).toLowerCase()==='true',n:String(r[2]||''),b:String(r[3]||''),t:new Date(r[4]).getTime()};});
  c.put('fl_v1',JSON.stringify(m),300);return m;}
/* ── دعوة صديق: كوبون FRIEND للصاحب الجديد + نقاط للي دعاه (بتتأكد لما طلب صاحبه يتسلّم) ── */
var REF_COUPON='FRIEND';
function refSh_(){var ss=SpreadsheetApp.getActiveSpreadsheet(),s=ss.getSheetByName('Referrals');if(!s){s=ss.insertSheet('Referrals');s.getRange('A:B').setNumberFormat('@');s.appendRow(['code','phone','created']);}return s;}
function refCodeFor_(ph){var s=refSh_(),v=rows_(s);for(var i=0;i<v.length;i++)if(norm_(v[i][1])===ph)return String(v[i][0]);
  var code='';do{code=Utilities.getUuid().replace(/-/g,'').slice(0,7).toUpperCase();}while(v.some(function(r){return String(r[0])===code;}));
  s.appendRow([code,"'"+ph,new Date()]);return code;}
function refPhone_(code){code=String(code||'').toUpperCase().trim();if(!/^[A-Z0-9]{7}$/.test(code))return '';var v=rows_(refSh_());for(var i=0;i<v.length;i++)if(String(v[i][0])===code)return norm_(v[i][1]);return '';}
function refEnsureDef_(){if(cdMap_()[REF_COUPON]!==undefined)return;cdSh_().appendRow([REF_COUPON,'fixed',30,150,true,true,'',0,true,'خصم دعوة صاحب',new Date()]);CacheService.getScriptCache().removeAll(['cd_v1','cdu_v1']);}
function refRewards_(ph){var o=sh_('Orders',['time','orderId','phone','total','points','confirmed']),n=o.getLastRow(),r={n:0,n30:0,earned:0,pending:0};if(n<2)return r;
  var V=o.getRange(2,1,n-1,6).getValues(),lim=Date.now()-30*864e5;
  for(var i=0;i<V.length;i++){if(!/^REF-/.test(String(V[i][1]))||norm_(V[i][2])!==ph)continue;r.n++;if(new Date(V[i][0]).getTime()>=lim)r.n30++;if(V[i][5]===true)r.earned+=+V[i][4];else r.pending+=+V[i][4];}return r;}
function refInfo_(ph){var cf=cfg_();if(cf.ref_on!=='true')return null;refEnsureDef_();var rw=refRewards_(ph),d=cdMap_()[REF_COUPON];
  return {code:refCodeFor_(ph),invited:rw.n,earned:rw.earned,pending:rw.pending,reward:+cf.ref_points||0,friend:d&&d.active?{type:d.type,value:d.value,min:d.min}:null};}
/* الصاحب لازم يكون جديد فعلًا (رقم وجهاز مالهمش طلبات قبل كده) ومش نفس صاحب الدعوة */
function refValidate_(b,ph){var cf=cfg_();if(cf.ref_on!=='true')return {err:'coupon_invalid'};var rp=refPhone_(b.ref);if(!rp||rp===ph)return {err:'coupon_invalid'};
  var did=String(b.did||'');if(!DID_RE.test(did))return {err:'coupon_invalid'};
  var X=tkCols_();for(var i=0;i<X.n;i++){if(String(X.S[i][0])==='cancelled')continue;if(norm_(X.P[i][0])===ph||String(X.D[i][0])===did)return {err:'coupon_not_new'};}
  return {rp:rp};}
/* ── أرشفة الطلبات القديمة (أكتر من ١٨٠ يوم) لورقة Archive: بتخلّي الشيت الأساسي خفيف. بتشتغل بس لو فيه نسخة احتياطية ناجحة في آخر ٣٦ ساعة ── */
var ARCHIVE_DAYS=180;
function arcVal_(v){return typeof v==='string'&&(/^\d+$/.test(v)||/^[=+\-@]/.test(v))?"'"+v:v;}
function archiveOld(){var P=PropertiesService.getScriptProperties(),lock=LockService.getScriptLock();
  if(!lock.tryLock(25000))return {ok:false,error:'busy'};
  try{var lb=lastBackup_();if(!lb||!lb.ok||Date.now()-lb.t>36*36e5){var e0={ok:false,error:'no_recent_backup',t:Date.now()};P.setProperty('LAST_ARCHIVE',JSON.stringify(e0));return e0;}
    var t=tk_(),n=t.getLastRow();if(n<2)return {ok:true,moved:0};
    var cut=Date.now()-ARCHIVE_DAYS*864e5,T=t.getRange(2,2,n-1,1).getValues(),S=t.getRange(2,16,n-1,1).getValues(),k=0;
    while(k<T.length&&new Date(T[k][0]).getTime()<cut&&(String(S[k][0])==='delivered'||String(S[k][0])==='cancelled'))k++;   // بنوقف عند أول طلب لسه شغّال أو أحدث من الحد
    if(k<50){var r0={ok:true,moved:0,t:Date.now()};P.setProperty('LAST_ARCHIVE',JSON.stringify(r0));return r0;}
    var cols=t.getLastColumn(),ar=sh_('Archive',TK_HEAD),before=ar.getLastRow();if(ar.getMaxColumns()<cols)ar.insertColumnsAfter(ar.getMaxColumns(),cols-ar.getMaxColumns());if(ar.getRange(1,28).getValue()!=='chg')ar.getRange(1,28).setValue('chg');if(ar.getRange(1,29).getValue()!=='sched')ar.getRange(1,29).setValue('sched');ar.getRange('D:E').setNumberFormat('@');ar.getRange('U:U').setNumberFormat('@');ar.getRange('W:W').setNumberFormat('@');
    for(var f=0;f<k;f+=2000){var m=Math.min(2000,k-f),rows=t.getRange(2+f,1,m,cols).getValues().map(function(r){return r.map(arcVal_);});ar.getRange(ar.getLastRow()+1,1,m,cols).setValues(rows);}
    if(ar.getLastRow()-before!==k)throw new Error('عدد الصفوف في الأرشيف مش مطابق — الأرشفة اتوقفت من غير مسح');
    t.deleteRows(2,k);CacheService.getScriptCache().removeAll(['cc_v1']);
    var res={ok:true,moved:k,t:Date.now()};P.setProperty('LAST_ARCHIVE',JSON.stringify(res));return res;
  }catch(e){var er={ok:false,error:String(e&&e.message||e).slice(0,160),t:Date.now()};P.setProperty('LAST_ARCHIVE',JSON.stringify(er));alertMail_('⚠️ فشلت أرشفة الطلبات القديمة',er.error);return er;}
  finally{lock.releaseLock();}}
function archiveInfo_(){var P=PropertiesService.getScriptProperties(),last=null;try{last=JSON.parse(P.getProperty('LAST_ARCHIVE')||'null');}catch(_){}
  var ss=SpreadsheetApp.getActiveSpreadsheet(),a=ss.getSheetByName('Archive'),t=ss.getSheetByName('Tickets');
  return {last:last,live:t?Math.max(0,t.getLastRow()-1):0,archived:a?Math.max(0,a.getLastRow()-1):0,days:ARCHIVE_DAYS,trigger:hasTrig_('archiveOld')};}
/* أثر تغيير الحالة على النقاط والكوبونات */
function after_(row,old,st){
  var id=String(row[0]),code=String(row[10]||''),ph=norm_(row[3]);
  var needO=(st==='delivered'||st==='cancelled'||old==='delivered'),o=sh_('Orders',['time','orderId','phone','total','points','confirmed']),ov=needO?o.getDataRange().getValues():[];
  for(var i=ov.length-1;i>=1;i--){ var oi=String(ov[i][1]);if(oi!==id&&oi!=='REF-'+id)continue;   // صف النقاط بتاع الطلب + مكافأة الدعوة المرتبطة بيه
    var op_=norm_(ov[i][2]);
    if(st==='cancelled')o.deleteRow(i+1);                       // طلب ملغي: مفيش نقاط
    else o.getRange(i+1,6).setValue(st==='delivered');          // تم التسليم: النقاط تتأكد
    balDrop_(op_);
  }
  if(st==='cancelled'&&old!=='cancelled'&&code){               // طلب ملغي: نفك الكوبون عشان العميل يقدر يستخدمه تاني
    if(/^RR-/.test(code)){var r=sh_('Redeem',['time','phone','points','value','code','used']),rv=r.getDataRange().getValues();
      for(var j=1;j<rv.length;j++)if(String(rv[j][4])===code)r.getRange(j+1,6).setValue(false);}
    else{var c=sh_('Coupons',['code','phone','time','key']),cv=c.getDataRange().getValues(),key=code+'|'+ph;
      for(var k=cv.length-1;k>=1;k--)if(String(cv[k][3])===key)c.deleteRow(k+1);}
  }
  if(old==='cancelled'&&st!=='cancelled'&&code){               // الطلب اترجّع من الملغي: نرجّع حجز الكوبون (عشان مايتستخدمش مرتين)
    if(/^RR-/.test(code)){var r2=sh_('Redeem',['time','phone','points','value','code','used']),rv2=r2.getDataRange().getValues();
      for(var j2=1;j2<rv2.length;j2++)if(String(rv2[j2][4])===code)r2.getRange(j2+1,6).setValue(true);}
    else{var d2=cdMap_()[code];if(d2&&d2.first&&!used_(code+'|'+ph))sh_('Coupons',['code','phone','time','key']).appendRow([code,"'"+ph,new Date(),code+'|'+ph]);}
  }
}

/* ═══ تعديل/إلغاء العميل لطلبه + طلبات بعد المدة (ورقة Changes) ═══
 *  - خلال المدة (إعداد edit_min، افتراضي ٥ دقايق): العميل يعدّل الكميات/الملاحظات أو يلغي بنفسه، والتعديل بيتطبّق فورًا + تنبيه للداشبورد (status=pending لحد ما حد يضغط «تم الاطلاع»).
 *  - بعد المدة: العميل بيبعت «طلب» (req_edit / req_cancel) والداشبورد تعرضه popup وتقبله (بيتنفّذ) أو ترفضه (بسبب) والعميل بيستنى ويتبلّغ.
 *  - السيرفر هو المرجع: العميل مايقدرش يغيّر سعر ولا يضيف صنف — بس يعدّل كمية/يشيل صنف/ملاحظة، والأسعار بتتاخد من الطلب المسجّل. */
var CH_HEAD=['cid','time','orderId','name','phone','kind','detail','status','by','handled','reason'];
var EDITABLE=['new','confirmed','preparing'];
function chgParse_(v){if(!v)return null;try{var o=JSON.parse(String(v));return o&&o.k?o:null;}catch(_){return null;}}
function editMs_(){var m=cfg_().edit_min;m=(m===''||m==null||isNaN(+m))?5:+m;return (m>0?Math.min(m,60):0)*60000;}
function chSh_(){var ss=SpreadsheetApp.getActiveSpreadsheet(),s=ss.getSheetByName('Changes');if(!s){s=ss.insertSheet('Changes');s.getRange('A:A').setNumberFormat('@');s.getRange('E:E').setNumberFormat('@');s.appendRow(CH_HEAD);}return s;}
function chAdd_(id,name,ph,kind,detail,status){var cid='c'+Utilities.getUuid().replace(/-/g,'').slice(0,9),d=JSON.stringify(detail||{});
  if(d.length>40000)d=JSON.stringify({note:String(detail&&detail.note||'').slice(0,500),diff:(detail&&detail.diff||[]).slice(0,40),big:true});
  chSh_().appendRow([cid,new Date(),safe_(id,20),safe_(name,80),"'"+ph,kind,d,status,'','','']);CacheService.getScriptCache().put('ch_ver',String(Date.now())+Math.random(),21600);
  if(status==='pending'){try{var dI=detail||{};pushStaff_(kind==='drvissue'?'🛵 بلاغ من الطيار — طلب #'+id:kind==='edit'?'✏️ العميل عايز يعدّل طلب #'+id:'⚠️ العميل عايز يلغي طلب #'+id,kind==='drvissue'?safe_(String(dI.drv||'')+': '+String(dI.rl||'')+(dI.note?' — '+dI.note:''),90):safe_(name,30),'C'+cid);}catch(_){}}
  return cid;}
function chFind_(cid){var s=chSh_(),n=s.getLastRow();if(n<2)return null;var v=s.getRange(2,1,n-1,1).getValues();
  for(var i=v.length-1;i>=0;i--)if(String(v[i][0])===cid){var r=i+2;return {s:s,r:r,v:s.getRange(r,1,1,11).getValues()[0]};}return null;}
function chObj_(r){var d={};try{d=JSON.parse(r[6]||'{}');}catch(_){}return {cid:String(r[0]),t:new Date(r[1]).getTime(),id:String(r[2]),name:String(r[3]),phone:norm_(r[4]),kind:String(r[5]),d:d,status:String(r[7]),by:String(r[8]||''),reason:String(r[10]||'')};}
function chPending_(){var c=CacheService.getScriptCache(),ver=c.get('ch_ver')||'0',j=c.get('ch_v2');
  if(j){try{var o=JSON.parse(j);if(o.v===ver)return o.l;}catch(_){}}
  var lim=Date.now()-12*36e5,l=lastRows_(chSh_(),150).map(chObj_).filter(function(x){return x.status==='pending'&&x.t>lim;}).sort(function(a,b){return a.t-b.t;}).slice(0,40);
  var js=JSON.stringify({v:ver,l:l});if(js.length<90000)c.put('ch_v2',js,20);return l;}   // الكاش مربوط بنسخة: أي كتابة بتبوّظه فورًا (حتى لو قراءة كانت شغالة وقتها)
function setChg_(t,r,o){t.getRange(r,28).setValue(o?JSON.stringify(o):'');}
function itN_(i){return {n:String(i.n||''),q:+i.q||0,p:+i.p||0,o:(i.o||[]).map(String),t:String(i.t||'')};}
/* أصناف جديدة بيضيفها العميل من المنيو: بنفس تحقق newOrder (سعر ≥ السعر المعلن في MenuPrices، والأصناف الموقوفة مرفوضة) */
function edAdds_(arr,force){
  if(arr==null)return {list:[]};
  if(!Array.isArray(arr)||arr.length>15)return {err:'bad_items'};
  var out=[];
  for(var k=0;k<arr.length;k++){var x=arr[k]||{},n=String(x.n||'').replace(/\s+/g,' ').trim().slice(0,120),q=Math.round(+x.q),p=+x.p;
    if(!n||!(q>=1&&q<=30)||!(p>0&&p<=5000))return {err:'bad_items'};
    out.push({n:n,q:q,p:p,o:(Array.isArray(x.o)?x.o:[]).slice(0,12).map(function(y){return String(y).slice(0,80);}),t:String(x.t||'').replace(/\s+/g,' ').trim().slice(0,200)});}
  if(out.length){
    var mpm=mpMap_(),strict=PropertiesService.getScriptProperties().getProperty('MENU_STRICT')==='1',mpOn=Object.keys(mpm).length>0;
    if(mpOn)for(var i=0;i<out.length;i++){var mk=nm_(out[i].n),mb=nm_(out[i].n.replace(/\s*\(.*\)\s*$/,'')),fl=mpm[mk]!==undefined?mpm[mk]:mpm[mb];
      if(fl===undefined){if(strict)return {err:'bad_item',items:[out[i].n]};continue;}
      if(out[i].p+0.01<fl)return {err:'bad_price'};}
    if(!force){var bad=soBad_(out);if(bad.length)return {err:'soldout',items:bad};}}
  return {list:out};}
/* بيحسب الطلب بعد التعديل: inp = {items:[{i:رقم الصنف في الطلب, q:الكمية الجديدة (0 = شيله)}], add:[{n,q,p,o,t} أصناف جديدة من المنيو], notes} */
function edCalc_(v,inp,force){
  var old=[];try{old=JSON.parse(v[7]||'[]').map(itN_);}catch(_){}
  if(!old.length||!inp||!inp.items||!inp.items.length||inp.items.length>old.length)return {err:'bad_items'};
  var ad=edAdds_(inp.add,force);if(ad.err)return {err:ad.err,items:ad.items};
  var by={};
  for(var k=0;k<inp.items.length;k++){var x=inp.items[k]||{},ix=+x.i,q=Math.round(+x.q);
    if(!(ix>=0&&ix<old.length)||ix!==Math.floor(ix)||by[ix]!==undefined||!(q>=0&&q<=30))return {err:'bad_items'};by[ix]=q;}
  var out=[],diff=[];
  for(var m=0;m<old.length;m++){var o=old[m],nq=by[m]===undefined?o.q:by[m];
    if(nq!==o.q)diff.push(nq?(o.n+': من '+o.q+' لـ '+nq):(o.n+': اتشال'));
    if(nq)out.push({n:o.n,q:nq,p:o.p,o:o.o,t:o.t});}
  ad.list.forEach(function(a){var hit=null;out.forEach(function(y){if(!hit&&y.n===a.n&&y.p===a.p&&y.t===a.t&&JSON.stringify(y.o)===JSON.stringify(a.o))hit=y;});
    if(hit)hit.q=Math.min(30,hit.q+a.q);else out.push({n:a.n,q:a.q,p:a.p,o:a.o,t:a.t});
    diff.push('➕ أضاف: '+a.q+'× '+a.n+(a.o.length?' ('+a.o.join('، ')+')':'')+(a.t?' — '+a.t:''));});
  if(!out.length)return {err:'empty'};if(out.length>60)return {err:'bad_items'};
  var oldN=String(v[14]||'').trim(),nn=inp.notes==null?oldN:String(inp.notes).replace(/\s+/g,' ').trim().slice(0,400),nch=nn!==oldN;
  if(nch)diff.push('الملاحظات: '+(nn||'اتمسحت'));
  if(!diff.length)return {err:'nochange'};
  var sub=0;out.forEach(function(i){sub+=i.p*i.q;});
  var fee=+v[11]||0,od=+v[9]||0,cp=String(v[10]||''),nd=0;
  if(od>0){nd=Math.min(od,sub);
    if(cp&&!/^RR-/.test(cp)){var d=cdMap_()[cp];
      if(d&&d.min&&sub<d.min){if(!force)return {err:'coupon_min',min:d.min};}
      else if(d)nd=Math.min(sub,cdDisc_(d,sub));}}
  var cfE=cfg_();   // طلب كان توصيله مجاني: مايتعدّلش لتحت الحد الأدنى (غير كده يبقى التوصيل المجاني بيتخطّى)
  if(!force&&fee===0&&String(v[5])!=='pickup'&&cfE.free_on==='true'&&+cfE.free_min>0&&((+v[8]||0)-(+v[9]||0))>=+cfE.free_min&&(sub-nd)<+cfE.free_min)return {err:'free_min',min:+cfE.free_min};
  return {old:old,items:out,adds:ad.list,diff:diff,sub:sub,nd:nd,fee:fee,tot:sub-nd+fee,oldTot:+v[12]||0,notes:nn,nch:nch};}
function edWrite_(t,r,v,c,id,ph,who){
  var lg=String(v[19]||'');
  t.getRange(r,8,1,6).setValues([[JSON.stringify(c.items),c.sub,c.nd,v[10],c.fee,c.tot]]);   // الأصناف + المجموع + الخصم + الكوبون + التوصيل + الإجمالي
  if(c.nch)t.getRange(r,15).setValue(safe_(c.notes,400));
  t.getRange(r,20).setValue((lg?lg+';':'')+'cedit@'+who+'@'+Date.now());
  var o=sh_('Orders',['time','orderId','phone','total','points','confirmed']),ov=o.getDataRange().getValues(),base=Math.max(0,c.sub-c.nd);
  for(var i=ov.length-1;i>=1;i--)if(String(ov[i][1])===id){o.getRange(i+1,4,1,2).setValues([[base,Math.round(base*EARN_PER_EGP)]]);break;}   // النقاط تتحسب على المجموع الجديد
  balDrop_(ph);}
function tkCancel_(t,r,v,reason,who){var n=new Date(),old=String(v[15]),hist=String(v[17]||''),lg=String(v[19]||'');
  t.getRange(r,16,1,5).setValues([['cancelled',n,(hist?hist+';':'')+'cancelled@'+n.getTime(),safe_(reason,150),(lg?lg+';':'')+'cancelled@'+who+'@'+n.getTime()]]);after_(v,old,'cancelled');drvCancelNote_(t,r,old,String(v[0]),reason);}
/* ═══ إدارة الطيارين من الداشبورد (بدل كتابة النص يدويًا) ═══ */
function drvRaw_(l){return l.map(function(d){return d.id+':'+d.name+(d.phone?':'+d.phone:'');}).join(', ');}
function cfgSet_(k,v){var s=setSh_(),d=s.getDataRange().getValues(),ix=0;for(var i=1;i<d.length;i++)if(String(d[i][0])===k){ix=i+1;break;}
  if(ix)s.getRange(ix,2).setValue(String(v));else s.appendRow([k,String(v)]);CacheService.getScriptCache().remove('set_v1');}
function drvOut_(){var c=cfg_();return {ok:true,ot_key:c.ot_key,raw:c.drivers,drivers:drv_().map(function(d){d.tok=drvTok_(d.id);return d;})};}

/* ═══ سجل الطلبات + تفاصيل الطلب جنب التقييم ═══ */
function ordLite_(o){return {id:o.id,time:o.time,name:o.name,phone:o.phone,phone2:o.phone2,type:o.type,address:o.address,area:o.area,items:o.items,subtotal:o.subtotal,discount:o.discount,coupon:o.coupon,fee:o.fee,total:o.total,payment:o.payment,paid:o.paid,notes:o.notes,status:o.status,reason:o.reason,drv:o.drv,sched:o.sched};}
/* بيرجّع {رقم الطلب بحروف كبيرة: الطلب} من الشيت الشغّال وبعدين الأرشيف للي ناقص */
function ordFind_(ids){var want={};ids.forEach(function(i){want[String(i).toUpperCase()]=1;});var out={};
  function take(rows){rows.forEach(function(r){var k=String(r[0]).toUpperCase();if(want[k]&&!out[k])out[k]=tkObj_(r);});}
  take(lastRows_(tk_(),5000));
  var miss=Object.keys(want).filter(function(k){return !out[k];});
  if(miss.length){var a=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Archive');if(a&&a.getLastRow()>1)take(lastRows_(a,8000));}
  return out;}
function ratMap_(){var m={};rows_(sh_('Ratings',['time','orderId','stars','comment'])).forEach(function(r){m[String(r[1]).toUpperCase()]={stars:+r[2]||0,comment:String(r[3]||''),time:new Date(r[0]).getTime()};});return m;}

function doGet(e){
  var p=(e&&e.parameter)||{}, a=p.action;
  if(a==='check'){var c=String(p.code||'').toUpperCase().trim(),ph=norm_(p.phone);if(!c||ph.length!==11)return out_({ok:false});return out_({ok:true,used:used_(c+'|'+ph)});}
  if(a==='points'){var ph2=norm_(p.phone);if(ph2.length!==11)return out_({ok:false});
    if(!ownsPhone_(ph2,p.did))return out_({ok:true,locked:true});   // الرصيد بيظهر بس للجهاز اللي طلب بالرقم ده
    var b=balance_(ph2);return out_({ok:true,points:b.points,pending:b.pending,ref:refInfo_(ph2)});}
  if(a==='validate'){var vk_='val_bad_'+(norm_(p.phone).length===11?norm_(p.phone):'anon');if(+(CacheService.getScriptCache().get(vk_)||0)>=(vk_==='val_bad_anon'?150:40))return out_({ok:false,error:'busy'});var code=String(p.code||'').toUpperCase().trim(),f=null;rows_(sh_('Redeem',['time','phone','points','value','code','used'])).forEach(function(r){if(String(r[4])===code)f=r;});
    if(!f){rl_(vk_,200,600);return out_({ok:true,valid:false});}return out_({ok:true,valid:f[5]!==true,used:f[5]===true,value:+f[3]});}
  if(a==='track'){var tid=String(p.id||'').toUpperCase().trim(),tph=norm_(p.phone);if(!tid||tph.length!==11)return out_({ok:false});
    var hit=null;lastRows_(tk_(),1500).forEach(function(r){if(String(r[0]).toUpperCase()===tid&&norm_(r[3])===tph)hit=r;});
    if(!hit)return out_({ok:true,found:false});var t=tkObj_(hit);
    return out_({ok:true,found:true,order:{id:t.id,time:t.time,type:t.type,status:t.status,updated:t.updated,history:t.history,items:t.items,subtotal:t.subtotal,discount:t.discount,fee:t.fee,total:t.total,payment:t.payment,paid:t.paid,hasRef:!!t.payref,sched:t.sched||0,eta:t.sched?null:(function(){var ea=eta_(),bs=t.type==='pickup'?ea.pickup:((ea.areas||{})[t.area]||ea.delivery);return bs?bs+(t.type==='pickup'?0:(+cfg_().busy_extra||0)):null;})(),reason:t.status==='cancelled'?t.reason:'',notes:t.notes,chg:t.chg?{k:t.chg.k,s:t.chg.s,r:t.chg.r||'',t:t.chg.t||0}:null,canEdit:(EDITABLE.indexOf(t.status)>=0&&editMs_()>0&&!(t.chg&&t.chg.s==='pending')&&Date.now()-t.time<=editMs_()),winLeft:Math.max(0,t.time+editMs_()-Date.now()),editMin:Math.round(editMs_()/60000)}});}
  if(a==='drvpos'){var dpi=String(p.id||'').toUpperCase().trim(),dph=norm_(p.phone);if(!dpi||dph.length!==11)return out_({ok:false});if(!rl_('dp_'+dph,200,600))return out_({ok:false,error:'busy'});
    var dh=null;lastRows_(tk_(),1500).forEach(function(r){if(String(r[0]).toUpperCase()===dpi&&norm_(r[3])===dph)dh=r;});
    if(!dh||String(dh[15])!=='out'||String(dh[5])==='pickup')return out_({ok:true,on:false});
    var dcc=CacheService.getScriptCache(),ddv=dcc.get('odrv_'+dpi);if(!ddv)return out_({ok:true,on:false});
    var dl=dcc.get('otl_'+ddv);if(!dl)return out_({ok:true,on:true,name:drvName_(ddv),lat:null});
    var dj=JSON.parse(dl);return out_({ok:true,on:true,name:drvName_(ddv),lat:dj.lat,lon:dj.lon,age:Math.max(0,Math.round((Date.now()-dj.t)/1000)),dlat:(dh[24]===''||dh[24]==null)?null:+dh[24],dlon:(dh[25]===''||dh[25]==null)?null:+dh[25]});}
  if(a==='menuov'){var mo=movList_();return out_({ok:true,ver:mo.ver,items:mo.items});}   // تعديلات المنيو (عامة: أسعار/صور/وصف/أصناف جديدة)
  if(a==='drvorders'){var ddr=drvChk_(p.d,p.t);if(!ddr)return out_({ok:false});if(!rl_('do_'+ddr,900,600))return out_({ok:false,error:'busy'});   // صفحة الطيار: طلباته بس
    var dds=dayStart_(Date.now()),ddo=tkRecent_(tk_(),300).map(tkObj_).filter(function(o){return o.drv===ddr;}),
      dsl=function(o){return {id:o.id,time:o.time,name:o.name,phone:o.phone,address:o.address,area:o.area,items:o.items,total:o.total,payment:o.payment,paid:o.paid,notes:o.notes,lat:o.lat,lon:o.lon,sched:o.sched,ack:+(ddA[ackKey_(o.id)]||0)};},
      ddn=ddo.filter(function(o){return o.status==='delivered'&&o.updated>=dds;});
    var ddA=(function(){var ks=ddo.filter(function(o){return o.status==='out';}).map(function(o){return ackKey_(o.id);});return ks.length?CacheService.getScriptCache().getAll(ks):{};})();
    return out_({ok:true,nt:ringOpenFor_(ddr),name:drvName_(ddr),orders:ddo.filter(function(o){return o.status==='out';}).sort(function(x,y){return (x.sched||x.time)-(y.sched||y.time);}).map(dsl),today:{n:ddn.length,cash:ddn.reduce(function(s,o){return s+(o.payment==='cash'?o.total:0);},0)},owed:stlOwed_(ddr),cnl:ddo.filter(function(o){return o.status==='cancelled'&&o.updated>=dds;}).sort(function(x,y){return y.updated-x.updated;}).slice(0,30).map(function(o){return {id:o.id,name:o.name,total:o.total,reason:o.reason,t:o.updated};}),iss:lastRows_(chSh_(),150).map(chObj_).filter(function(x){return x.kind==='drvissue'&&x.d&&x.d.did===ddr&&x.t>=dds;}).map(function(x){return {id:x.id,r:String(x.d.rl||''),n:String(x.d.note||''),t:x.t,st:x.status};}),appv:+(PropertiesService.getScriptProperties().getProperty('DRV_APP_VER')||0),done:ddn.sort(function(x,y){return y.updated-x.updated;}).slice(0,40).map(function(o){return {id:o.id,name:o.name,total:o.total,payment:o.payment,t:o.updated};})});}
  if(a==='coupons'){var cm=cdMap_(),cl=[],cu=cdUsesAll_(false);Object.keys(cm).forEach(function(k){var d=cm[k];if(d.active&&!d.hidden&&(!d.expires||d.expires>Date.now())&&(!d.maxUses||(cu[k]||0)<d.maxUses))cl.push(cdPub_(d));});return out_({ok:true,coupons:cl});}
  if(a==='couponDef'){var cc=String(p.code||'').toUpperCase().trim().slice(0,30);if(!cc||/^RR-/.test(cc))return out_({ok:false});
    var ck_='cd_bad_'+(norm_(p.phone).length===11?norm_(p.phone):'anon');if(+(CacheService.getScriptCache().get(ck_)||0)>=(ck_==='cd_bad_anon'?150:40))return out_({ok:false,error:'busy'});
    var cd=cdMap_()[cc],er=cdCheck_(cd,0,false);if(er==='coupon_min')er='';if(!er&&cc===REF_COUPON&&cfg_().ref_on!=='true')er='coupon_invalid';   // الحد الأدنى بيتتحقق منه الموقع حسب السلة
    if(er){if(!cd)rl_(ck_,200,600);return out_({ok:true,found:false,reason:er});}return out_({ok:true,found:true,def:cdPub_(cd)});}
  if(a==='eta'){return out_({ok:true,eta:eta_(),busy:+cfg_().busy_extra||0});}
  if(a==='config'){return out_(pubCfg_());}
  if(a==='suggest'){return out_(suggest_());}
  if(a==='reviews'){if(!rl_('rv_all',900,600))return out_({ok:false,error:'busy'});return out_(reviews_());}
  if(a==='soldout'){return out_({ok:true,list:soRows_().map(function(x){return x.name;})});}
  if(a==='top'){var c=CacheService.getScriptCache(),j=c.get('top_v1');if(j)return out_(JSON.parse(j));
    var cnt={};lastRows_(tk_(),1500).forEach(function(r){if(String(r[15])==='cancelled')return;try{JSON.parse(r[7]||'[]').forEach(function(i){var n=String(i.n||'').replace(/\s*\(.*\)\s*$/,'').trim();if(n)cnt[n]=(cnt[n]||0)+(+i.q||1);});}catch(_){}});
    var top=Object.keys(cnt).sort(function(x,y){return cnt[y]-cnt[x];}).slice(0,8),res={ok:true,top:top};c.put('top_v1',JSON.stringify(res),3600);return out_(res);}
  return out_({ok:true,service:'rr'});
}
/* ===== إدارة المنيو من الداشبورد: تعديل سعر/وصف/صورة، إخفاء، وأصناف جديدة (ورقة MenuOv) ===== */
function movSh_(){return sh_('MenuOv',['key','name','prices','hidden','img','desc','sec','added','by','updated']);}
function movList_(){var c=CacheService.getScriptCache(),j=c.get('mov_v1');if(j){try{return JSON.parse(j);}catch(_){}}
  var items=[],mx=0;rows_(movSh_()).forEach(function(r){if(!r[0])return;var p=String(r[2]==null?'':r[2]).split('/').map(Number).filter(function(x){return x>0;}),u=+r[9]||0;if(u>mx)mx=u;
    items.push({k:String(r[0]),n:String(r[1]),p:p,h:String(r[3])==='true',i:String(r[4]||''),d:String(r[5]||''),s:String(r[6]||''),a:String(r[7])==='true'});});
  var o={ver:items.length?mx+'-'+items.length:'',items:items};c.put('mov_v1',JSON.stringify(o),300);return o;}
function menuSet_(b){var ma=authAny_(b);if(ma.err)return out_({ok:false,error:ma.err});if(ma.role!=='manager')return out_({ok:false,error:'forbidden'});
  var nm=String(b.name||'').replace(/\s+/g,' ').trim().slice(0,120);if(!nm)return out_({ok:false,error:'bad_name'});var key=nm_(nm);
  var ps=[],raw=String(b.prices==null?'':b.prices).trim();
  if(raw){ps=raw.split('/').map(function(x){return +String(x).trim();}).filter(function(x){return x>0&&x<=5000;});if(!ps.length||ps.length>4)return out_({ok:false,error:'bad_price'});}
  if(b.added&&ps.length!==1)return out_({ok:false,error:'bad_price'});
  var img=String(b.img||'').trim();if(img&&!/^https:\/\/[^\s"'<>\\]{4,290}$/.test(img))return out_({ok:false,error:'bad_img'});
  var lk=LockService.getScriptLock();try{lk.waitLock(5000);}catch(_){return out_({ok:false,error:'busy'});}
  try{var sh=movSh_();if(sh.getLastRow()<2)sh.getRange('A:H').setNumberFormat('@');
    var v=sh.getDataRange().getValues(),ri=0;for(var i=1;i<v.length;i++)if(String(v[i][0])===key){ri=i+1;break;}
    if(b.remove){if(ri)sh.deleteRow(ri);}
    else{var row=[key,safe_(nm,120),ps.join('/'),b.hidden?'true':'',img,safe_(String(b.desc||'').replace(/\s+/g,' ').trim(),200),safe_(String(b.sec||''),60),b.added?'true':'',ma.user,Date.now()];
      if(ri)sh.getRange(ri,1,1,10).setValues([row]);else sh.appendRow(row);
      if(ps.length){var mp=sh_('MenuPrices',['name','price','updated']),mv=mp.getDataRange().getValues(),mi=0,mn=Math.min.apply(null,ps);   // السعر المعتمد لتحقق السيرفر من الطلبات
        for(var z=1;z<mv.length;z++)if(nm_(mv[z][0])===key){mi=z+1;break;}if(mi)mp.getRange(mi,2,1,2).setValues([[mn,new Date()]]);else mp.appendRow([safe_(nm,120),mn,new Date()]);}}
  }finally{lk.releaseLock();}
  var cc=CacheService.getScriptCache();cc.remove('mov_v1');cc.remove('mp_v1');
  audit_({action:'menuSet',user:ma.user,name:nm,prices:raw,hidden:b.hidden,img:img,desc:b.desc,added:b.added,remove:b.remove},{},{});
  return out_({ok:true,menu:movList_()});}
/* ===== صفحة الطيار + سجل المراجعة + مسار الطلب ===== */
var DRV_AUTH_='';
/* ═══ الأدوار والصلاحيات ═══
   level: staff (موظف) · sup (مشرف) · manager (مدير) — المدير الأساسي (MANAGER_USER) ثابت ومش في ورقة Staff
   access: dash (الداشبورد بس) · fleet (مراقبة الطيارين بس) · both (الاتنين) — المدير دايمًا both
   المشرف = صلاحيات الموظف + اللي بيحدّدها المدير من الداشبورد ▸ الموظفين ▸ صلاحيات المشرف (SUP_ALL_ = الاختيارات المتاحة):
     reports  = التقارير والتحليلات وسجل الطلبات وأرقام المبيعات      finished = تعديل/إرجاع طلب منتهي (اتسلّم/اتلغى)
     ratings  = متابعة التقييمات المنخفضة */
var LEVELS_={staff:1,sup:1,manager:1},ACCESS_={dash:1,fleet:1,both:1},SUP_ALL_=['reports','finished','ratings'];
function supPerms_(){var p=PropertiesService.getScriptProperties().getProperty('SUP_PERMS');if(p===null)return SUP_ALL_.slice();return String(p).split(',').filter(function(x){return SUP_ALL_.indexOf(x)>=0;});}   // بتتعدّل من الداشبورد ▸ الموظفين ▸ صلاحيات المشرف
function rbacLv_(v){v=String(v||'').toLowerCase();return LEVELS_[v]?v:'staff';}
function rbacAc_(v,lv){if(lv==='manager')return 'both';v=String(v||'').toLowerCase();return ACCESS_[v]?v:'both';}   // الحساب القديم (بدون قيمة) = both عشان محدّش يتقفل عليه
function rbacAcct_(u,m){var lv=m.level||'staff';return {role:lv==='manager'?'manager':'staff',level:lv,access:m.access||'both',user:u,name:m.name};}
function rbacCan_(au,p){return !!au&&(au.role==='manager'||(au.level==='sup'&&supPerms_().indexOf(p)>=0));}
function rbacPerms_(au){return au.role==='manager'?['all']:(au.level==='sup'?supPerms_():[]);}
function authAny_(b){if(DRV_AUTH_&&b&&b.user===DRV_AUTH_&&b.action==='setStatus'&&b.status==='delivered')return {role:'staff',user:DRV_AUTH_,name:DRV_AUTH_};
  var au=authAny0_(b);
  if(au&&!au.err){var fl=!!b&&b.action==='adminList'&&b.app==='fleet',sh=!!b&&b.action==='pushReg';   // صفحة المراقبة بتبعت app:'fleet' مع adminList · pushReg (تسجيل إشعارات الموبايل) مشترك بين الصفحتين
    if((au.access==='fleet'&&!fl&&!sh)||(au.access==='dash'&&fl))return {err:'noaccess'};}
  return au;}   // الطيار يقدر «يسلّم» طلباته بس
/* ═══ تسوية كاش الطيارين: كل تسوية بتسجّل أرقام الطلبات اللي اتسوّت (فمفيش طلب بيتحسب مرتين) ═══ */
function stlSh_(){return sh_('DrvSettle',['time','driver','name','expected','received','diff','orders','by','note']);}
function stlRow_(r){return {t:new Date(r[0]).getTime(),d:String(r[1]),name:String(r[2]),exp:+r[3]||0,rec:+r[4]||0,diff:+r[5]||0,n:String(r[6]||'').split(',').filter(function(x){return x;}).length,by:String(r[7]||''),note:String(r[8]||'')};}
function stlDone_(){var s=stlSh_(),n=s.getLastRow(),m={};if(n<2)return m;var st=Math.max(2,n-400+1);s.getRange(st,7,n-st+1,1).getValues().forEach(function(r){String(r[0]||'').split(',').forEach(function(x){x=x.trim();if(x)m[x]=1;});});return m;}
function delTime_(o){var m=/(?:^|;)delivered@(\d+)/.exec(String(o.history||''));return m?+m[1]:o.updated;}
function stlScan_(){   // كاش الطلبات المتسلّمة (بطيار مسجّل) ولسه ماتسوّتش، متجمّع بالطيار — قراءة واحدة للشيت
  var from=Date.now()-SETTLE_DAYS*864e5,done=stlDone_(),m={};
  rowsSince_(tk_(),from-864e5).map(tkObj_).forEach(function(o){if(!o.drv||o.status!=='delivered'||o.payment!=='cash'||done[o.id])return;var t=delTime_(o);if(t<from)return;(m[o.drv]||(m[o.drv]=[])).push({id:o.id,total:+o.total||0,t:t,name:o.name});});
  Object.keys(m).forEach(function(k){m[k].sort(function(a,b){return a.t-b.t;});});return m;}
function stlOwed_(id){var c=CacheService.getScriptCache(),j=c.get('stl_sum'),m=null;if(j){try{m=JSON.parse(j);}catch(_){}}
  if(!m){var s=stlScan_();m={};Object.keys(s).forEach(function(k){m[k]={n:s[k].length,amt:s[k].reduce(function(a,o){return a+o.total;},0)};});try{c.put('stl_sum',JSON.stringify(m),30);}catch(_){}}
  return m[id]||{n:0,amt:0};}
function drvTok_(id){var k=cfg_().ot_key;return k?hash_(k+'|drvpage',id).slice(0,24):'';}
function drvChk_(id,tok){id=String(id||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);var t=drvTok_(id);return(id&&t&&drvName_(id)&&String(tok||'')===t)?id:'';}
var AUD_={siteClose:1,siteOpen:1,permsSave:1,setStatus:1,setPaid:1,settingsSave:1,couponSave:1,couponDelete:1,staffSave:1,setSoldout:1,soldoutClear:1,areasSave:1,backupNow:1,custFlag:1,pointsAdd:1,verConfirm:1,revHide:1};
var EVS_=['visit','cart','checkout','submit','order'];
function audit_(b,pre,j){try{var A=b.action,t='',d='';
  if(A==='setStatus'){t=b.id;d=(pre.old||'?')+'→'+b.status+(b.driver?' · طيار '+b.driver:'')+(b.reason?' · '+String(b.reason).slice(0,60):'');}
  else if(A==='setPaid'){t=b.id;d=b.paid!==false?'مدفوع':'غير مدفوع';}
  else if(A==='settingsSave'){var n=cfg_(),o=pre.cfg||{},ch=[];Object.keys(n).forEach(function(k){if(String(n[k])!==String(o[k]))ch.push(k==='ot_key'?'ot_key (اتغيّر)':k+': '+o[k]+'→'+n[k]);});d=ch.join(' | ')||'من غير تغيير';t='الإعدادات';}
  else if(A==='couponSave'||A==='couponDelete'){t=String(b.code||'');d=A==='couponDelete'?'حذف':(b.type+' '+b.value+(b.min?' · حد أدنى '+b.min:''));}
  else if(A==='staffSave'){t=String(b.username||'');d=(b.password?'باسورد جديد · ':'')+(b.level?'دور '+b.level+' · ':'')+(b.access?'دخول '+b.access+' · ':'')+(b.active===false?'تعطيل':'حفظ');}
  else if(A==='permsSave'){t='صلاحيات المشرف';d=(b.perms||[]).join(', ')||'بدون صلاحيات إضافية';}
  else if(A==='setSoldout'){t=String(b.name||'');d=b.soldout===false?'رجّعه':'وقّفه'+(+b.until>0?' مؤقتًا':'');}
  else if(A==='soldoutClear'){t='كل الأصناف';d='رجّع الكل';}
  else if(A==='areasSave'){t='المناطق';d=(b.areas||[]).length+' منطقة';}
  else if(A==='custFlag'){t=String(b.phone||'');d=String(b.op||'')+(b.reason?' · '+String(b.reason).slice(0,60):'');}
  else if(A==='revHide'){t=String(b.id||'');d=b.hide?'إخفاء تقييم من الموقع':'إظهار تقييم على الموقع';}
  else if(A==='verConfirm'){t=String(b.phone||'');d=b.op==='reject'?'رفض تحقق الرقم':'تأكيد تحقق الرقم';}
  else if(A==='pointsAdd'){t=String(b.phone||'');d=(b.op==='sub'?'خصم ':'إضافة ')+Math.round(+b.points||0)+' نقطة'+(b.reason?' · '+String(b.reason).slice(0,60):'');}
  else if(A==='menuSet'){t=String(b.name||'');d=b.remove?'رجّع الأصلي / حذف':(b.added?'صنف جديد · ':'')+(b.prices?'سعر '+b.prices:'')+(b.hidden?' · مخفي':'')+(b.img?' · صورة':'')+(b.desc?' · وصف':'');}
  else if(A==='drvSave'||A==='drvDelete'){t=String(b.id||b.name||'');d=A==='drvDelete'?'حذف طيار':'حفظ طيار '+String(b.name||'');}
  else if(A==='chResolve'){t=String(b.id||b.cid||'');d=String(b.op||'')+(b.reason?' · '+String(b.reason).slice(0,60):'');}
  else if(A==='stlSave'){t=String(b.driver||'');d='تسوية كاش — مستلم '+(+b.received||0)+' ج'+(b.note?' · '+String(b.note).slice(0,60):'');}
  else if(A==='siteClose'||A==='siteOpen'){t='الموقع';d=A==='siteOpen'?'فتح الموقع للطلبات':'قفل الموقع — '+(SITE_WHY_[b.why]||'سبب آخر')+(+b.until>0?' · لحد '+Utilities.formatDate(new Date(+b.until),'Africa/Cairo','HH:mm dd/MM'):' · لحد إشعار آخر')+(b.msg?' · '+String(b.msg).slice(0,80):'');}
  else if(A==='backupNow'){t='نسخة احتياطية';}
  var s=sh_('Audit',['time','user','action','target','detail']);s.appendRow([new Date(),String(b.user||''),A,safe_(t,80),safe_(d,300)]);
  if(s.getLastRow()>6000)s.deleteRows(2,1000);}catch(_){}}
function evRec_(b){var sid=String(b.sid||''),ev=String(b.e||'');if(!/^[a-z0-9]{8,32}$/.test(sid)||EVS_.indexOf(ev)<0)return out_({ok:false});
  var cc=CacheService.getScriptCache(),day=Utilities.formatDate(new Date(Date.now()-DAY_START_H*36e5),'Africa/Cairo','yyyy-MM-dd'),k='evd_'+day+sid+ev;if(cc.get(k))return out_({ok:true,dup:true});
  if(!rl_('ev_'+sid,30,3600))return out_({ok:false});
  /* append-only من غير قفل: القفل كان بيتزاحم مع تسجيل الطلب (بيمسك القفل لحد 10 ثواني) فالحدث كان بيضيع. التجميع بيتم عند فتح التقرير. */
  try{sh_('FunnelLog',['day','event']).appendRow(["'"+day,ev]);cc.put(k,'1',21600);}catch(e){return out_({ok:false});}
  return out_({ok:true});}
/* تجميع سجل الأحداث الخام في شيت Funnel (بيتنفّذ لما السجل يكبر؛ الأحداث الجديدة اللي بتتسجّل أثناء التجميع بتفضل زي ما هي) */
function funnelCompact_(){try{var lg=sh_('FunnelLog',['day','event']),n=lg.getLastRow();if(n<3001)return;var lk=LockService.getScriptLock();if(!lk.tryLock(3000))return;
  try{n=lg.getLastRow();var v=lg.getRange(2,1,n-1,2).getValues(),m={};v.forEach(function(r){var d=ymd_(r[0]),e=String(r[1]);if(d&&EVS_.indexOf(e)>=0)m[d+'|'+e]=(m[d+'|'+e]||0)+1;});
    var rows=Object.keys(m).map(function(x){var p=x.split('|');return [p[0],p[1],m[x]];}),f=sh_('Funnel',['day','event','count']);
    if(rows.length){var st=f.getLastRow()+1;f.getRange(st,1,rows.length,1).setNumberFormat('@');f.getRange(st,1,rows.length,3).setValues(rows);}
    lg.deleteRows(2,n-1);}finally{lk.releaseLock();}}catch(_){}}
function drvDeliver_(b){var di=drvChk_(b.d,b.t);if(!di)return out_({ok:false,error:'auth'});try{ringDone_('O'+String(b.id||''),di);ringDone_('N'+String(b.id||''),di);}catch(_){}if(!rl_('dd_'+di,200,600))return out_({ok:false,error:'busy'});
  var id=String(b.id||''),t=tk_(),r=findRow_(t,id);if(!r)return out_({ok:false,error:'not_found'});
  var row=t.getRange(r,1,1,27).getValues()[0];if(String(row[26])!==di||String(row[15])!=='out')return out_({ok:false,error:'forbidden'});
  var u='driver:'+di,body={action:'setStatus',user:u,id:id,status:'delivered'};DRV_AUTH_=u;
  try{var o=doPost_({postData:{contents:JSON.stringify(body)},parameter:{}}),j=JSON.parse(o.getContent());if(j&&j.ok){audit_(body,{old:'out'},j);try{CacheService.getScriptCache().remove('stl_sum');}catch(_){}}return o;}finally{DRV_AUTH_='';}}
function doPost(e){
  var b={};try{b=JSON.parse(e.postData.contents);}catch(_){}
  var A=b&&b.action;
  if(A==='ev')return evRec_(b);
  if(A==='drvDeliver')return drvDeliver_(b);
  if(A==='drvPos'){var pi=drvChk_(b.d,b.t);if(!pi)return out_({ok:false,error:'auth'});   // موقع الطيار من صفحته نفسها (بديل/مكمّل لتطبيق OwnTracks) — بنفس الكاش اللي بيقراه العميل والداشبورد
    if(!rl_('dpp_'+pi,10,60))return out_({ok:false,error:'busy'});
    var plat=+b.lat,plon=+b.lon;if(b.lat==null||b.lon==null||!isFinite(plat)||!isFinite(plon)||Math.abs(plat)>90||Math.abs(plon)>180||+b.acc>300)return out_({ok:false,error:'bad'});
    CacheService.getScriptCache().put('otl_'+pi,JSON.stringify({lat:plat,lon:plon,t:Date.now(),v:+b.vel||0}),21600);geoUpdate_(pi,plat,plon);
    if(+b.v>=7){var pcc=CacheService.getScriptCache();pcc.put('on_'+pi,'1',21600);if(pcc.get('lw_'+pi)){pcc.remove('lw_'+pi);ringDone_('L'+pi,pi);}}   // تطبيق v7+ بيبعت v → «في الشغل»
    return out_({ok:true});}
  if(A==='drvOff'){var ofd=drvChk_(b.d,b.t);if(!ofd)return out_({ok:false,error:'auth'});   // الطيار داس «أنهي الشغل» → مفيش تنبيهات «موقعك واقف»
    var ofc=CacheService.getScriptCache();ofc.remove('on_'+ofd);ofc.remove('lw_'+ofd);ringDone_('L'+ofd,ofd);return out_({ok:true});}
  if(A==='drvSeen'){var sed=drvChk_(b.d,b.t);if(!sed)return out_({ok:false,error:'auth'});var sei=String(b.id||'').slice(0,20);   // المندوب داس «تمام» على إشعار (تحويل/إلغاء) → الرنين يقف
    if(!sei)return out_({ok:false,error:'bad'});ringDone_('N'+sei,sed);return out_({ok:true});}
  if(A==='drvAck'){var akd=drvChk_(b.d,b.t);if(!akd)return out_({ok:false,error:'auth'});   // الطيار بيأكّد إنه استلم الطلب (بيظهر على الداشبورد والمراقبة)
    if(!rl_('dak_'+akd,60,600))return out_({ok:false,error:'busy'});
    var aki=String(b.id||''),akt=tk_(),akr=findRow_(akt,aki);if(!akr)return out_({ok:false,error:'not_found'});
    var akv=akt.getRange(akr,1,1,27).getValues()[0];if(String(akv[26])!==akd||String(akv[15])!=='out')return out_({ok:false,error:'forbidden'});
    var akc=CacheService.getScriptCache(),akk=ackKey_(aki),akx=akc.get(akk);ringDone_('O'+aki,akd);
    if(akx)return out_({ok:true,t:+akx,same:true});
    var akn=Date.now();akc.put(akk,String(akn),21600);
    try{var ako=tkObj_(akv),aka=outAtOf_(ako);sh_('DrvAck',['order','driver','assigned','acked','secs']).appendRow([aki,drvName_(akd)||akd,new Date(aka),new Date(akn),Math.round((akn-aka)/1000)]);}catch(_){}
    return out_({ok:true,t:akn});}
  if(A==='drvIssue'){var isd=drvChk_(b.d,b.t);if(!isd)return out_({ok:false,error:'auth'});   // بلاغ من الطيار عن مشكلة في طلب (بيظهر على الداشبورد + إشعار للإدارة)
    var IS_={noanswer:'العميل مش بيرد',wrongaddr:'العنوان مختلف / مش لاقيه',late:'العميل اتأخر في الاستلام',other:'سبب تاني'},isk=String(b.reason||''),isn=safe_(String(b.note||'').replace(/\s+/g,' ').trim(),150),isi=String(b.id||'');
    if(!IS_[isk])return out_({ok:false,error:'bad_reason'});
    if(!rl_('dis_'+isd+'_'+isi.slice(0,12),4,600))return out_({ok:false,error:'busy'});
    var ist=tk_(),isr=findRow_(ist,isi);if(!isr)return out_({ok:false,error:'not_found'});
    var isv=ist.getRange(isr,1,1,27).getValues()[0];if(String(isv[26])!==isd||String(isv[15])!=='out')return out_({ok:false,error:'forbidden'});
    chAdd_(isi,String(isv[2]||''),String(isv[3]||''),'drvissue',{rk:isk,rl:IS_[isk],note:isn,did:isd,drv:drvName_(isd)},'pending');
    return out_({ok:true});}
  if(A==='drvTestPush'){var tpi=drvChk_(b.d,b.t);if(!tpi)return out_({ok:false,error:'auth'});   // إشعار تجريبي للطيار نفسه (نفس القناة والصوت بتاعة الطلبات)
    if(!rl_('dtp_'+tpi,3,600))return out_({ok:false,error:'busy'});
    var ttk=drvTok_(tpi);if(!ttk)return out_({ok:false,error:'auth'});
    var trs=pushTo_(['drv_'+ttk],'🛵 إشعار تجريبي','لو سمعت الصوت ده يبقى إشعارات الطلبات شغّالة','','T'+tpi,drvPushExtra_()),tok=false,tj={};
    try{tj=JSON.parse(trs.txt||'{}');}catch(_){}
    tok=trs.rc>=200&&trs.rc<300&&!!tj.id;
    return out_({ok:tok,error:tok?'':(trs.rc>=200&&trs.rc<300?'no_device':(trs.rc===-1?'not_configured':'push_failed')),chan:!!PropertiesService.getScriptProperties().getProperty('DRV_CHANNEL_ID'),rc:trs.rc,raw:String(trs.txt||'').slice(0,200)});}
  if(A==='stlGet'){var sg=authAny_(b);if(sg.err)return out_({ok:false,error:sg.err});if(sg.role!=='manager'&&sg.role!=='staff')return out_({ok:false,error:'forbidden'});   // كاش معلّق على كل طيار
    var sm=stlScan_(),sd=drv_().map(function(d){var l=sm[d.id]||[];return {id:d.id,name:d.name,n:l.length,amt:l.reduce(function(s,o){return s+o.total;},0),orders:l};});
    return out_({ok:true,days:SETTLE_DAYS,drivers:sd,last:sg.role==='manager'?lastRows_(stlSh_(),25).reverse().map(stlRow_):[]});}
  if(A==='stlSave'){var sv=authAny_(b);if(sv.err)return out_({ok:false,error:sv.err});if(sv.role!=='manager'&&sv.role!=='staff')return out_({ok:false,error:'forbidden'});   // استلام الكاش من الطيار (بيتحسب من الطلبات المختارة بس — مش من رقم العميل)
    var slk=LockService.getScriptLock();try{slk.waitLock(5000);}catch(_){return out_({ok:false,error:'busy'});}
    try{var sdi=String(b.driver||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);if(!drvName_(sdi))return out_({ok:false,error:'bad_driver'});
      var swant={};(b.ids||[]).forEach(function(x){swant[String(x)]=1;});var sop=(stlScan_()[sdi]||[]).filter(function(o){return swant[o.id];});
      if(!sop.length)return out_({ok:false,error:'nothing'});
      var srec=Math.round(+b.received*100)/100;if(!(srec>=0&&srec<=1e6))return out_({ok:false,error:'bad_amount'});
      var sexp=sop.reduce(function(s,o){return s+o.total;},0);
      stlSh_().appendRow([new Date(),sdi,drvName_(sdi),sexp,srec,Math.round((srec-sexp)*100)/100,sop.map(function(o){return o.id;}).join(','),sv.user,safe_(b.note||'',120)]);
      CacheService.getScriptCache().remove('stl_sum');audit_(b,{},{});
      return out_({ok:true,exp:sexp,rec:srec,diff:srec-sexp,n:sop.length});}finally{slk.releaseLock();}}
  if(A==='stlLog'){var sl=authAny_(b);if(sl.err)return out_({ok:false,error:sl.err});if(!rbacCan_(sl,'reports'))return out_({ok:false,error:'forbidden'});   // تسويات فترة + الكاش المعلّق حاليًا (لتقرير أداء الطيارين)
    var sf=+b.from||0,st_=+b.to||Date.now(),sow={},ssm=stlScan_();Object.keys(ssm).forEach(function(k){sow[k]={n:ssm[k].length,amt:ssm[k].reduce(function(a,o){return a+o.total;},0)};});
    return out_({ok:true,rows:lastRows_(stlSh_(),1500).map(stlRow_).filter(function(x){return x.t>=sf&&x.t<st_;}),owed:sow});}
  if(A==='waMark'){var wm=authAny_(b);if(wm.err)return out_({ok:false,error:wm.err});if(wm.role!=='manager')return out_({ok:false,error:'forbidden'});   // سجل رسائل واتساب للعملاء (مشترك بين كل الأجهزة)
    var wph=norm_(b.phone);if(wph.length!==11)return out_({ok:false,error:'bad_phone'});
    var wsh=sh_('WaLog',['time','phone','user']),wr_=wsh.getLastRow()+1;wsh.getRange(wr_,2).setNumberFormat('@');wsh.getRange(wr_,1,1,3).setValues([[new Date(),wph,wm.user]]);return out_({ok:true});}
  if(A==='waLog'){var wl=authAny_(b);if(wl.err)return out_({ok:false,error:wl.err});if(wl.role!=='manager')return out_({ok:false,error:'forbidden'});
    var wls=sh_('WaLog',['time','phone','user']),wn=wls.getLastRow(),wmap={};
    if(wn>=2){var wst=Math.max(2,wn-3000+1);wls.getRange(wst,1,wn-wst+1,2).getValues().forEach(function(r){var p=norm_(r[1]),t=new Date(r[0]).getTime();if(p.length===11&&t>(wmap[p]||0))wmap[p]=t;});}
    return out_({ok:true,map:wmap});}
  if(A==='menuSet')return menuSet_(b);
  if(A==='auditList'){var au=authAny_(b);if(au.err)return out_({ok:false,error:au.err});if(au.role!=='manager')return out_({ok:false,error:'forbidden'});
    return out_({ok:true,rows:lastRows_(sh_('Audit',['time','user','action','target','detail']),300).reverse().map(function(r){return {t:new Date(r[0]).getTime(),u:String(r[1]),a:String(r[2]),id:String(r[3]),d:String(r[4])};})});}
  if(A==='funnel'){var fa=authAny_(b);if(fa.err)return out_({ok:false,error:fa.err});if(!rbacCan_(fa,'reports'))return out_({ok:false,error:'forbidden'});
    var f0=String(b.from||''),f1=String(b.to||'9999'),cnt={};EVS_.forEach(function(k){cnt[k]=0;});
    rows_(sh_('Funnel',['day','event','count'])).forEach(function(r){var dd=ymd_(r[0]);if(dd&&dd>=f0&&dd<=f1&&cnt[r[1]]!==undefined)cnt[r[1]]+=+r[2]||0;});
    rows_(sh_('FunnelLog',['day','event'])).forEach(function(r){var dd=ymd_(r[0]);if(dd&&dd>=f0&&dd<=f1&&cnt[r[1]]!==undefined)cnt[r[1]]+=1;});
    /* آخر مرحلة «الطلب اتسجّل» بتتحسب من الطلبات الفعلية في الشيت (مصدر واحد للحقيقة) مش من أحداث الجلسات: الجلسة اللي تعمل طلبين كانت بتتعدّ مرة، والحدث ممكن يضيع (ادبلوك/قفل التاب/نت واقع) */
    var exact=false;try{if(/^\d{4}-\d{2}-\d{2}$/.test(f0)&&/^\d{4}-\d{2}-\d{2}$/.test(f1)){var hh=(DAY_START_H<10?'0':'')+DAY_START_H+':00',
        fMs=Utilities.parseDate(f0+' '+hh,'Africa/Cairo','yyyy-MM-dd HH:mm').getTime(),tMs=Utilities.parseDate(f1+' '+hh,'Africa/Cairo','yyyy-MM-dd HH:mm').getTime()+864e5,on=0;
      rowsSince_(tk_(),fMs-864e5).forEach(function(r){var t=r[1]?new Date(r[1]).getTime():0;if(t>=fMs&&t<tMs)on++;});cnt.order=on;exact=true;}}catch(_ex){}
    var fixed=false;for(var q=EVS_.length-2;q>=0;q--){if(cnt[EVS_[q]]<cnt[EVS_[q+1]]){cnt[EVS_[q]]=cnt[EVS_[q+1]];fixed=true;}}   // أي مرحلة مينفعش تبقى أقل من اللي بعدها (أحداث قديمة ضاعت)
    funnelCompact_();return out_({ok:true,counts:cnt,fixed:fixed,exact:exact});}
  var pre=null;if(AUD_[A]){pre={};try{if(A==='settingsSave')pre.cfg=JSON.parse(JSON.stringify(cfg_()));else if(A==='setStatus'){var rr=findRow_(tk_(),String(b.id||''));if(rr)pre.old=String(tk_().getRange(rr,16).getValue());}}catch(_){}}
  var out=doPost_(e);
  if(pre){try{var j=JSON.parse(out.getContent());if(j&&j.ok!==false){audit_(b,pre,j);
    if(A==='setStatus'&&b.status==='out'&&b.driver!==undefined){var dv=String(b.driver||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8),rw=findRow_(tk_(),String(b.id||''));if(rw){var tkS=tk_(),prevD=String(tkS.getRange(rw,27).getValue()||''),newD=dv&&drvName_(dv)?dv:'';tkS.getRange(rw,27).setValue(newD);
      if(newD&&(newD!==prevD||String(pre.old)!=='out')){try{var ro=tkS.getRange(rw,1,1,14).getValues()[0];pushDriver_(newD,String(b.id||''),(String(ro[5])==='pickup'?'استلام':'توصيل')+' · '+String(ro[2]).slice(0,30)+(String(ro[13])==='cash'?' · 💵 كاش '+ro[12]+' ج.م':(String(tkS.getRange(rw,22).getValue()).toLowerCase()==='true'?' · ✅ مدفوع بالتحويل — متحصّلش فلوس':' · ⏳ التحويل لسه متأكدش')));}catch(e_){pushLog_('D'+String(b.id||''),'drv-error',0,String(e_&&e_.message||e_));}}}}}}catch(_){}}   // الطيار بيتسجّل على الطلب نفسه (للتقارير وصفحة الطيار)
  return out;}
function doPost_(e){
  var b={};try{b=JSON.parse(e.postData.contents);}catch(_){}
  if(b&&b._type){   // OwnTracks (HTTP mode): الموقع بيتخزّن في الكاش بس، والمفتاح السري في الرابط
    var otq_=(e&&e.parameter)||{},otk_=cfg_().ot_key;
    if(otk_&&String(otq_.k||'')===otk_&&b._type==='location'&&b.lat!=null&&b.lon!=null&&!(+b.acc>300)){
      var otd_=String(b.tid||otq_.d||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);
      if(otd_&&drvName_(otd_))CacheService.getScriptCache().put('otl_'+otd_,JSON.stringify({lat:+b.lat,lon:+b.lon,t:(+b.tst?+b.tst*1000:Date.now()),v:+b.vel||0}),21600);if(otd_&&drvName_(otd_))geoUpdate_(otd_,+b.lat,+b.lon);}
    return ContentService.createTextOutput('[]').setMimeType(ContentService.MimeType.JSON);}
  /* قراءة الداشبورد (من غير قفل عشان تبقى سريعة) */
  if(b.action==='adminList'){var au=authAny_(b);if(au.err)return out_({ok:false,error:au.err});
    var all=tkRecent_(tk_(),300).map(tkObj_);all.sort(function(x,y){return y.time-x.time;});
    var dl_=(function(){var cc=CacheService.getScriptCache(),ds=drv_(),seen={},pos={},asg={},outs=all.filter(function(o){return o.status==='out'&&o.type!=='pickup';}).slice(0,60),
      ks=ds.map(function(d){return 'otl_'+d.id;}).concat(ds.map(function(d){return 'gf_'+d.id;})).concat(outs.map(function(o){return 'odrv_'+String(o.id).toUpperCase();})).concat(outs.map(function(o){return ackKey_(o.id);})),g=ks.length?cc.getAll(ks):{};
      ds.forEach(function(d){var v=g['otl_'+d.id];if(v){try{var j=JSON.parse(v);seen[d.id]=Math.round((Date.now()-j.t)/1000);pos[d.id]=[j.lat,j.lon];}catch(_){}}});
      outs.forEach(function(o){var v=g['odrv_'+String(o.id).toUpperCase()];if(v)asg[o.id]=v;});
      var ack={},gf={};outs.forEach(function(o){var v=g[ackKey_(o.id)];if(v)ack[o.id]=+v;});ds.forEach(function(d){var v=g['gf_'+d.id];if(v){try{var s=JSON.parse(v);gf[d.id]={at:!!s.at&&(seen[d.id]==null||seen[d.id]<600),left:s.left||0,ret:s.ret||0};}catch(_){}}});   // gf: طلع/رجع المطعم (at بتتقفل لو الإشارة قديمة)
      return {seen:seen,pos:pos,asg:asg,ack:ack,gf:gf};})();   // مين الطيارين لايف وكل طيار معاه أنهي طلبات
    var exl={ok:true,orders:all,soldout:soRows_(),now:Date.now(),role:au.role,name:au.name,user:au.user,flags:flags_(all),drivers:drv_(),dseen:dl_.seen,dpos:dl_.pos,dasg:dl_.asg,dack:dl_.ack,dflt:dl_.gf,changes:chPending_()};
    var vmd=cfg_().vf_mode||'off';exl.vf={mode:vmd};if(vmd!=='off'){var vseen={};exl.vf.unv=all.map(function(o){return o.phone;}).filter(function(p){if(vseen[p])return false;vseen[p]=1;return !vfOk_(p);});exl.vf.pend=vfPend_();}
    exl.site=siteOut_();exl.alerts=alertsFrom_(all,dl_.ack);var qa=quietAlert_();if(qa)exl.alerts.push(qa);
    if(au.role==='manager'){exl.drivers=drv_().map(function(d){d.tok=drvTok_(d.id);return d;});exl.pushBad=pushHealth_().state==='bad';}
    if(rbacCan_(au,'ratings')){exl.low=lowRate_();exl.follow=followMap_();}
    exl.level=au.level||au.role;exl.access=au.access||'both';exl.perms=rbacPerms_(au);
    (function(){var P=PropertiesService.getScriptProperties(),la=parseFloat(P.getProperty('BRANCH_LAT')),lo=parseFloat(P.getProperty('BRANCH_LON'));if(isFinite(la)&&isFinite(lo)&&Math.abs(la)<=90&&Math.abs(lo)<=180)exl.branch=[la,lo];})();   // إحداثيات الفرع لصفحة مراقبة الطيارين (Script properties: BRANCH_LAT و BRANCH_LON)
    try{fleetWatch_(all,dl_);}catch(_){}   // تذكير الطيار + تنبيه الإدارة لو ماأكدش / طلب متأخر في المطعم
    return out_(exl);}
  /* تقرير الفترة (المدير بس) */
  if(b.action==='adminReport'){var ar=authAny_(b);if(ar.err)return out_({ok:false,error:ar.err});if(!rbacCan_(ar,'reports'))return out_({ok:false,error:'forbidden'});
    var f0=+b.from||0,t0=+b.to||Date.now(),rp=rowsSince_(tk_(),f0-864e5).map(tkObj_).filter(function(o){var e=eff_(o);return e>=f0&&e<t0;});
    rp.sort(function(x,y){return y.time-x.time;});var trunc=rp.length>5000;if(trunc)rp=rp.slice(0,5000);
    return out_({ok:true,orders:rp,truncated:trunc});}
  if(b.action==='orderSearch'){var os=authAny_(b);if(os.err)return out_({ok:false,error:os.err});if(!rbacCan_(os,'reports'))return out_({ok:false,error:'forbidden'});
    if(!rl_('osr_'+os.user,40,60))return out_({ok:false,error:'busy'});
    var sf=b.from===undefined?Date.now()-30*864e5:(+b.from||0),st2=+b.to||0,sq=String(b.q||'').trim().toLowerCase().slice(0,60),sd=/^[\d٠-٩\s+\-]+$/.test(sq)&&norm_(sq).length>=4?norm_(sq):'',sst=String(b.status||''),spy=String(b.payment||''),sra=String(b.rating||''),rm=ratMap_();
    var all2=rowsSince_(tk_(),sf).map(tkObj_).filter(function(o){
      if(o.time<sf||(st2&&o.time>st2))return false;if(sst&&o.status!==sst)return false;if(spy&&o.payment!==spy)return false;
      var r=rm[o.id.toUpperCase()];if(sra==='rated'&&!r)return false;if(sra==='low'&&!(r&&r.stars<=2))return false;if(sra==='high'&&!(r&&r.stars>=4))return false;if(sra==='unrated'&&r)return false;
      if(!sq)return true;
      var hay=(o.id+' '+o.name+' '+o.address+' '+o.area+' '+o.notes+' '+o.coupon+' '+o.items.map(function(i){return i.n+' '+(i.t||'')+' '+(i.o||[]).join(' ');}).join(' ')).toLowerCase();
      return hay.indexOf(sq)>=0||(sd&&(o.phone.indexOf(sd)>=0||(o.phone2&&o.phone2.indexOf(sd)>=0)));});
    all2.sort(function(x,y){return y.time-x.time;});var sum=0,cn=0;all2.forEach(function(o){if(o.status==='cancelled')cn++;else sum+=o.total;});
    var shown=all2.slice(0,80).map(function(o){var x=ordLite_(o),r=rm[o.id.toUpperCase()];if(r)x.rt=r;return x;});
    return out_({ok:true,total:all2.length,shown:shown.length,sum:sum,cancelled:cn,list:shown});}
  if(b.action==='adminRatings'){var ra=authAny_(b);if(ra.err)return out_({ok:false,error:ra.err});if(!rbacCan_(ra,'ratings'))return out_({ok:false,error:'forbidden'});
    var rl2=lastRows_(sh_('Ratings',['time','orderId','stars','comment']),300).map(function(r){return {time:new Date(r[0]).getTime(),id:String(r[1]),stars:+r[2]||0,comment:String(r[3]||''),hide:String(r[4]||'')==='x'};}).reverse(),om2=ordFind_(rl2.map(function(x){return x.id;}));
    rl2.forEach(function(x){var o=om2[x.id.toUpperCase()];if(o)x.o=ordLite_(o);});return out_({ok:true,ratings:rl2});}
  if(b.action==='revHide'){var rh=authAny_(b);if(rh.err)return out_({ok:false,error:rh.err});if(rh.role!=='manager')return out_({ok:false,error:'forbidden'});
    var rid2=String(b.id||'').toUpperCase().trim(),rsh=sh_('Ratings',['time','orderId','stars','comment','hide']),rv=rsh.getDataRange().getValues(),hit2=0;
    for(var ri=1;ri<rv.length;ri++){if(String(rv[ri][1]).toUpperCase()===rid2){rsh.getRange(ri+1,5).setValue(b.hide?'x':'');hit2=1;}}
    if(!hit2)return out_({ok:false,error:'not_found'});if(!rsh.getRange(1,5).getValue())rsh.getRange(1,5).setValue('hide');CacheService.getScriptCache().remove('rv_v1');return out_({ok:true});}
  /* تحقق الرقم: العميل بيطلب كود ويستنى التأكيد (عام) — والموظف/المدير بيأكد (محمي) */
  if(b.action==='verReq'||b.action==='verStatus'){var vm=cfg_().vf_mode||'off',vph=norm_(b.phone);
    if(vm==='off')return out_({ok:true,mode:'off',verified:true});
    if(vph.length!==11)return out_({ok:false,error:'bad_phone'});
    if(!rl_('vq_'+vph,b.action==='verReq'?8:700,b.action==='verReq'?600:1800)||!rl_('vq_all',3000,600))return out_({ok:false,error:'busy'});
    if(vfOk_(vph))return out_({ok:true,mode:vm,verified:true});
    var vcc=CacheService.getScriptCache();
    if(b.action==='verStatus')return out_({ok:true,mode:vm,verified:false,rejected:!!vcc.get('vfr_'+vph),code:vcc.get('vfc_'+vph)?1:0});
    var vbl=blMap_()[vph];if(vbl&&vbl.b)return out_({ok:false,error:'blocked'});
    return out_({ok:true,mode:vm,verified:false,code:vfCode_(vph),wa:cfg_().vf_wa||'',ttl:1800});}
  if(b.action==='verConfirm'){var vc=authAny_(b);if(vc.err)return out_({ok:false,error:vc.err});var cph=norm_(b.phone);if(cph.length!==11)return out_({ok:false,error:'bad_phone'});
    if(b.op==='reject'){vfMark_(cph,'no');var vc2=CacheService.getScriptCache();vc2.remove('vfc_'+cph);vc2.put('vfr_'+cph,'1',600);return out_({ok:true,pend:vfPend_()});}
    vfSave_(cph,vc.user,'manual');vfMark_(cph,'ok');return out_({ok:true,pend:vfPend_()});}
  if(b.action==='permsGet'){var pgx=authAny_(b);if(pgx.err)return out_({ok:false,error:pgx.err});if(pgx.role!=='manager')return out_({ok:false,error:'forbidden'});return out_({ok:true,perms:supPerms_(),all:SUP_ALL_});}
  if(b.action==='permsSave'){var psx=authAny_(b);if(psx.err)return out_({ok:false,error:psx.err});if(psx.role!=='manager')return out_({ok:false,error:'forbidden'});
    var plx=(Array.isArray(b.perms)?b.perms:[]).filter(function(x,i,a){return SUP_ALL_.indexOf(x)>=0&&a.indexOf(x)===i;});PropertiesService.getScriptProperties().setProperty('SUP_PERMS',plx.join(','));return out_({ok:true,perms:plx});}
  if(b.action==='staffList'){var al=authAny_(b);if(al.err)return out_({ok:false,error:al.err});if(al.role!=='manager')return out_({ok:false,error:'forbidden'});
    return out_({ok:true,staff:rows_(staffSh_()).filter(function(r){return r[0];}).map(function(r){return {username:String(r[0]),name:String(r[3]||r[0]),active:r[4]===true||String(r[4]).toLowerCase()==='true',created:r[5]?new Date(r[5]).getTime():0,level:rbacLv_(r[6]),access:rbacAc_(r[7],rbacLv_(r[6]))};})});}
  if(b.action==='couponList'){var cL=authAny_(b);if(cL.err)return out_({ok:false,error:cL.err});if(cL.role!=='manager')return out_({ok:false,error:'forbidden'});
    var cmL=cdMap_(),cuL=cdUsesAll_(true),csL=cdStats_();
    return out_({ok:true,defs:Object.keys(cmL).map(function(k){var d=cmL[k];return {code:d.code,type:d.type,value:d.value,min:d.min,firstOrderOnly:d.first,active:d.active,expires:d.exp,maxUses:d.maxUses,hidden:d.hidden,label:d.label,uses:cuL[k]||0};}),stats:csL.stats,aovPlain:csL.aovPlain});}
  if(b.action==='pushChange'){var pu=authAny_(b);if(pu.err)return out_({ok:false,error:pu.err});
    var pq=String(b.cid||'');if(!/^c[a-f0-9]{9}$/.test(pq))return out_({ok:false,error:'bad_cid'});
    var pf=chFind_(pq);if(!pf)return out_({ok:false,error:'not_found'});var po=chObj_(pf.v);
    if(!/^(approved|rejected)$/.test(po.status)||Date.now()-new Date(pf.v[9]).getTime()>180000)return out_({ok:false,error:'stale'});
    var pk=CacheService.getScriptCache();if(pk.get('pc_'+pq))return out_({ok:true,same:true});pk.put('pc_'+pq,'1',600);
    var pt=tk_(),pr=findRow_(pt,po.id);if(!pr)return out_({ok:false,error:'not_found'});var pv=pt.getRange(pr,1,1,28).getValues()[0],pd=String(pv[22]||''),py=String(pv[5]);
    if(po.status==='rejected')push_(pd,po.id,'reqno',py,po.reason);else if(po.kind==='req_cancel')push_(pd,po.id,'cancelled',py,'اتلغى بناءً على طلبك');else push_(pd,po.id,'reqok',py,'');
    return out_({ok:true});}
  if(b.action==='pushStatus'){var aq=authAny_(b);if(aq.err)return out_({ok:false,error:aq.err});
    var qid=String(b.id||''),qst=String(b.status||'');if(STATUSES.indexOf(qst)<0)return out_({ok:false,error:'bad_status'});
    var qk='psh_'+qid.replace(/[^A-Za-z0-9]/g,'')+'_'+qst,qc=CacheService.getScriptCache();if(qc.get(qk))return out_({ok:true,dup:true});
    var qt=tk_(),qr=findRow_(qt,qid);if(!qr)return out_({ok:false,error:'not_found'});var qv=qt.getRange(qr,1,1,23).getValues()[0];
    if(String(qv[15])!==qst||Date.now()-new Date(qv[16]).getTime()>180000)return out_({ok:false,error:'stale'});   // بنبعت إشعار للحالة الحالية بس وفي خلال ٣ دقايق
    qc.put(qk,'1',300);push_(String(qv[22]||''),qid,qst,String(qv[5]),qst==='cancelled'?String(qv[18]||'').slice(0,150):'');return out_({ok:true});}
  if(b.action==='backupStatus'){var bs_=authAny_(b);if(bs_.err)return out_({ok:false,error:bs_.err});if(bs_.role!=='manager')return out_({ok:false,error:'forbidden'});
    var P_=PropertiesService.getScriptProperties(),lr_=null;try{lr_=JSON.parse(P_.getProperty('LAST_REPORT')||'null');}catch(_){}
    return out_({ok:true,backup:lastBackup_(),report:lr_,backupTrigger:hasTrig_('dailyBackup'),reportTrigger:hasTrig_('dailyReport'),keep:BACKUP_KEEP,now:Date.now(),archive:archiveInfo_()});}
  if(b.action==='pushHealth'){var pH=authAny_(b);if(pH.err)return out_({ok:false,error:pH.err});if(pH.role!=='manager')return out_({ok:false,error:'forbidden'});CacheService.getScriptCache().remove('ph_v1');return out_(Object.assign({ok:true},pushHealth_()));}
  if(b.action==='blockList'){var bL=authAny_(b);if(bL.err)return out_({ok:false,error:bL.err});if(bL.role!=='manager')return out_({ok:false,error:'forbidden'});var bm0=blMap_();return out_({ok:true,list:Object.keys(bm0).map(function(k){return {phone:k,strikes:bm0[k].s,blocked:bm0[k].b,reason:bm0[k].reason,by:bm0[k].by,t:bm0[k].t};}).sort(function(x,y){return y.t-x.t;})});}
  if(b.action==='archiveNow'){var aN=authAny_(b);if(aN.err)return out_({ok:false,error:aN.err});if(aN.role!=='manager')return out_({ok:false,error:'forbidden'});if(!rl_('arc_now',3,600))return out_({ok:false,error:'busy'});var ar0=archiveOld();return out_(Object.assign({ok:ar0.ok,archive:archiveInfo_()},ar0.ok?{}:{error:ar0.error}));}
  if(b.action==='backupNow'){var bn_=authAny_(b);if(bn_.err)return out_({ok:false,error:bn_.err});if(bn_.role!=='manager')return out_({ok:false,error:'forbidden'});
    if(!rl_('bk_now',3,600))return out_({ok:false,error:'busy'});var okb=dailyBackup();return out_({ok:okb,backup:lastBackup_(),error:okb?undefined:'backup_failed'});}
  if(b.action==='reportNow'){var rn_=authAny_(b);if(rn_.err)return out_({ok:false,error:rn_.err});if(rn_.role!=='manager')return out_({ok:false,error:'forbidden'});
    if(!rl_('rp_now',5,600))return out_({ok:false,error:'busy'});
    try{var to_=dayStart_(Date.now()),rr_=b.today?report_(to_,Date.now()):report_(dayStart_(to_-72e5),to_),em_=sendReport_(rr_);return out_({ok:true,sent:em_,sales:rr_.sales,orders:rr_.valid});}catch(e){return out_({ok:false,error:'mail_failed',msg:String(e&&e.message||e).slice(0,200)});}}
  var lock=LockService.getScriptLock();try{lock.waitLock(20000);}catch(_){return out_({ok:false,error:'busy'});}   // لو السيرفر مشغول بنرد JSON (busy) بدل ما نرمي خطأ — الداشبورد بيعيد المحاولة لوحده
  try{
    var ph=norm_(b.phone);
    if(b.action==='claim'){var c=String(b.code||'').toUpperCase().trim();if(!c||ph.length!==11)return out_({ok:false});
      return out_({ok:true,used:used_(c+'|'+ph)});}   // للقراءة بس — الحجز بيتم جوه newOrder عشان محدش يحرق كوبون حد تاني
    if(b.action==='newOrder'){
      var id=String(b.id||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,20);
      if(!id||ph.length!==11||!b.items||!b.items.length)return out_({ok:false});
      var so0=siteOff_();if(so0)return out_({ok:false,error:'site_off',msg:so0.msg||'',until:so0.until||0});   // الموقع مقفول للطلب (من الداشبورد)
      var schedT=0,pickT=0;   // مجدول: نفس اليوم بس (من أقرب ميعاد لحد الإغلاق) · استلام الفرع: بعد PICK_MIN دقيقة على الأقل من الطلب — ولو مجدول مابنقفلوش لو المطعم مقفول دلوقتي
      if(b.sched){var nowS=Date.now(),shf=shift_(nowS);schedT=Math.round(+b.sched/60000)*60000;
        if(!SCHED_ON||b.type==='pickup'||!isFinite(schedT)||schedT<nowS+(SCHED_MIN_LEAD-5)*60000||schedT<shf.start||schedT>shf.end)return out_({ok:false,error:'bad_sched'});}
      if(b.type==='pickup'&&b.pick){var nowP=Date.now();pickT=Math.round(+b.pick/60000)*60000;
        if(!isFinite(pickT)||pickT<nowP+(PICK_MIN-3)*60000||pickT>nowP+24*36e5)return out_({ok:false,error:'bad_pick'});}
      if(!schedT&&!open_())return out_({ok:false,error:'closed'});
      var blx=blMap_()[ph];if(blx&&blx.b)return out_({ok:false,error:'blocked'});   // رقم محظور
      if(cfg_().vf_mode==='require'&&!vfOk_(ph))return out_({ok:false,error:'unverified'});   // التحقق إجباري والرقم لسه ماتحققش
      var t=tk_();if(lastRows_(t,1500).some(function(r){return String(r[0])===id;}))return out_({ok:true,dup:true});
      var items=b.items.slice(0,60).map(function(i){return {n:String(i.n||'').slice(0,120),q:+i.q||1,p:+i.p||0,o:(i.o||[]).slice(0,12).map(function(x){return String(x).slice(0,80);}),t:String(i.t||'').slice(0,200)};});
      var soBad=soBad_(items);if(soBad.length)return out_({ok:false,error:'soldout',items:soBad});   // صنف موقوف: نرفض قبل ما نحجز الكوبون
      /* الأسعار: السيرفر مابيصدّقش سعر الصنف من الموقع — بيقارنه بالسعر المعلن (ورقة MenuPrices) */
      var mpm=mpMap_(),mpOn=Object.keys(mpm).length>0,mpStrict=PropertiesService.getScriptProperties().getProperty('MENU_STRICT')==='1';
      if(mpOn){for(var mi=0;mi<items.length;mi++){var mk=nm_(items[mi].n),mb=nm_(items[mi].n.replace(/\s*\(.*\)\s*$/,'')),fl=mpm[mk]!==undefined?mpm[mk]:mpm[mb];
        if(fl===undefined){if(mpStrict)return out_({ok:false,error:'bad_item',items:[items[mi].n]});continue;}
        if(items[mi].p+0.01<fl)return out_({ok:false,error:'bad_price'});}}
      /* السيرفر مابيصدّقش أرقام الموقع: المجموع لازم يطابق الأصناف، والتوصيل منطقي، والخصم مطابق للكوبون */
      var sumI=0;items.forEach(function(i){sumI+=i.p*i.q;});
      var sub=+b.subtotal||0,dsc=+b.discount||0,fee=+b.fee||0,tot=+b.total||0;
      if(Math.abs(sumI-sub)>1||fee<0||fee>150||dsc<0||dsc>sub||Math.abs(tot-(sub-dsc+fee))>1)return out_({ok:false,error:'bad_total'});
      var typN=b.type==='pickup'?'pickup':'delivery',cfN=cfg_(),areaN='';
      var freeN=cfN.free_on==='true'&&+cfN.free_min>0&&(sub-dsc)>=+cfN.free_min;   // توصيل مجاني: صافي الطلب (بعد الخصم) وصل للحد
      if(typN==='pickup'&&fee!==0)return out_({ok:false,error:'bad_total'});
      if(typN==='delivery'){
        if(cfN.pause_on==='true'&&!schedT)return out_({ok:false,error:'delivery_paused',msg:cfN.pause_msg});   // إيقاف التوصيل = للطلبات الفورية بس
        var arN=areas_(),addrN=nm_(b.address),pinQ=feeQuote_(+b.lat,+b.lon);if(pinQ&&pinQ.out)return out_({ok:false,error:'out_of_range',km:pinQ.km});   // رسوم من الدبوس: خارج نطاق التوصيل
        if(arN.length){var afN=null;arN.forEach(function(x){var xn=nm_(x.name);if((addrN===xn||addrN.indexOf(xn+' - ')===0)&&(!afN||xn.length>nm_(afN.name).length))afN=x;});   // المنطقة = أول جزء من العنوان (الأطول يكسب)
          if(!afN)return out_({ok:false,error:'bad_area'});
          if(!afN.active)return out_({ok:false,error:'area_closed',area:afN.name});
          if(!(freeN&&fee===0)&&Math.abs(fee-(pinQ?pinQ.fee:afN.fee))>0.5)return out_({ok:false,error:'bad_total'});
          areaN=afN.name;}
        else{areaN=safe_(b.area,80);if(pinQ&&!(freeN&&fee===0)&&Math.abs(fee-pinQ.fee)>0.5)return out_({ok:false,error:'bad_total'});}
      }
      var cp=String(b.coupon||'').toUpperCase().trim().slice(0,30),claimKey='',burnRow=0,refPhone='';
      if(dsc>0&&!cp)return out_({ok:false,error:'bad_total'});
      if(!(dsc>0))cp='';
      if(cp){
        if(/^RR-/.test(cp)){   // كود نقاط الولاء: لازم موجود وماتستخدمش وقيمته تغطي الخصم — وبيتحرق هنا مش من الموقع
          var rsh=sh_('Redeem',['time','phone','points','value','code','used']),rv=rsh.getDataRange().getValues(),rrow=0;
          for(var q=1;q<rv.length;q++)if(String(rv[q][4])===cp){rrow=q;break;}
          if(!rrow)return out_({ok:false,error:'coupon_invalid'});
          if(rv[rrow][5]===true)return out_({ok:false,error:'coupon_used'});
          if(dsc>(+rv[rrow][3])+0.01)return out_({ok:false,error:'bad_total'});
          burnRow=rrow+1;
        }else{            // كوبون عادي: التعريف من ورقة CouponDefs (فعّال/تاريخ/حد استخدام/حد أدنى)
          var cdf=cdMap_()[cp],cer=cdCheck_(cdf,sub,true);if(cer)return out_({ok:false,error:cer});
          if(dsc>cdDisc_(cdf,sub)+1)return out_({ok:false,error:'bad_total'});
          if(cp===REF_COUPON){var rvv=refValidate_(b,ph);if(rvv.err)return out_({ok:false,error:rvv.err});refPhone=rvv.rp;}   // خصم دعوة الصاحب: لازم عميل جديد بكود دعوة صحيح
          if(cdf.first){claimKey=cp+'|'+ph;if(used_(claimKey))return out_({ok:false,error:'coupon_used'});}
        }
      }
      if(!rl_('ord_'+ph,6,600)||!rl_('ord_all',400,600))return out_({ok:false,error:'busy'});   // العدّاد بعد كل التحققات (المحاولات المرفوضة مابتتحسبش)
      var pay=['cash','wallet','instapay'].indexOf(b.payment)>=0?b.payment:'cash',now=new Date(),did=/^[a-f0-9]{32}$/.test(String(b.did||''))?String(b.did):'';
      if(cfg_()['pay_'+pay]==='false')return out_({ok:false,error:'pay_off'});   // طريقة الدفع مقفولة من الداشبورد
      if(b.type!=='pickup'){var la0=+b.lat,lo0=+b.lon;if(!(isFinite(la0)&&isFinite(lo0)&&la0>=21&&la0<=33&&lo0>=24&&lo0<=38))return out_({ok:false,error:'noloc'});}   // موقع التوصيل إجباري للدليفري (إحداثيات داخل مصر)
      if(claimKey)sh_('Coupons',['code','phone','time','key']).appendRow([cp,"'"+ph,now,claimKey]);
      if(burnRow)sh_('Redeem',['time','phone','points','value','code','used']).getRange(burnRow,6).setValue(true);
      var la_=+b.lat,lo_=+b.lon,loc_=(b.type!=='pickup'&&isFinite(la_)&&isFinite(lo_)&&Math.abs(la_)<=90&&Math.abs(lo_)<=180&&(la_||lo_))?{lat:+la_.toFixed(6),lon:+lo_.toFixed(6)}:{lat:'',lon:''};   // لوكيشن العميل (اختياري)
      t.appendRow([id,now,safe_(b.name,80),"'"+ph,b.phone2?"'"+norm_(b.phone2):'',b.type==='pickup'?'pickup':'delivery',safe_(b.address,400),JSON.stringify(items),
        sub,dsc,safe_(cp,30),fee,tot,pay,safe_(b.notes,400),'new',now,'new@'+now.getTime(),'','',pay==='cash'?'':"'"+String(b.payref||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[^\w\- ]/g,'').slice(0,40),false,did,areaN,loc_.lat,loc_.lon,'','',schedT?new Date(schedT):'']);
      try{pushStaff_('🔔 طلب جديد #'+id,(b.type==='pickup'?'استلام':'توصيل')+' · '+safe_(b.name,30)+' · '+tot+' ج.م'+(schedT?' · ⏰ مجدول':''),'N'+id);}catch(_){}   // إشعار للموظفين (حتى لو الداشبورد مقفولة)
      if(refPhone){var cfR=cfg_(),ptsR=Math.max(0,Math.round(+cfR.ref_points||0)),capR=Math.max(1,+cfR.ref_cap||20);   // مكافأة الداعي (قيد التأكيد لحد ما الطلب يتسلّم) بحد أقصى في الـ٣٠ يوم
        if(ptsR>0&&refRewards_(refPhone).n30<capR){var oR=sh_('Orders',['time','orderId','phone','total','points','confirmed']);oR.appendRow([now,'REF-'+id,"'"+refPhone,0,ptsR,false]);oR.getRange(oR.getLastRow(),6).insertCheckboxes();balDrop_(refPhone);}}
      return out_({ok:true});}
    if(b.action==='custEdit'||b.action==='custCancel'||b.action==='custReq'){
      var cid_=String(b.id||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,20);if(!cid_||ph.length!==11)return out_({ok:false,error:'bad_req'});
      if(!rl_('ce_'+ph,15,600))return out_({ok:false,error:'busy'});
      var ct=tk_(),cr=findRow_(ct,cid_);if(!cr)return out_({ok:false,error:'not_found'});
      var cv=ct.getRange(cr,1,1,28).getValues()[0];if(norm_(cv[3])!==ph)return out_({ok:false,error:'not_found'});
      var cst=String(cv[15]),cage=Date.now()-new Date(cv[1]).getTime(),cwin=editMs_(),cname=String(cv[2]),cch=chgParse_(cv[27]);
      if(cst==='delivered'||cst==='cancelled')return out_({ok:false,error:'closed'});
      if(cch&&cch.s==='pending')return out_({ok:false,error:'pending'});   // في طلب لسه مستني رد المطعم
      if(b.action!=='custReq'){
        if(EDITABLE.indexOf(cst)<0)return out_({ok:false,error:'locked'});
        if(!(cwin>0&&cage<=cwin+3000))return out_({ok:false,error:'expired'});   // ٣ ثواني سماح للنت
        if(b.action==='custEdit'){var ce=edCalc_(cv,b,false);if(ce.err)return out_({ok:false,error:ce.err,min:ce.min,items:ce.items});
          edWrite_(ct,cr,cv,ce,cid_,ph,'customer');
          chAdd_(cid_,cname,ph,'edit',{diff:ce.diff,before:ce.old,after:ce.items,oldTot:ce.oldTot,newTot:ce.tot},'pending');
          return out_({ok:true,total:ce.tot});}
        var cit=[];try{cit=JSON.parse(cv[7]||'[]').map(itN_);}catch(_){}
        tkCancel_(ct,cr,cv,'العميل ألغى الطلب بنفسه','customer');
        chAdd_(cid_,cname,ph,'cancel',{reason:'العميل ألغى الطلب بنفسه خلال المدة',before:cit,oldTot:+cv[12]||0},'pending');
        return out_({ok:true});}
      var rk=b.kind==='cancel'?'cancel':'edit',rd={note:String(b.note||'').replace(/\s+/g,' ').trim().slice(0,300)};
      if(rk==='edit'){var cq=edCalc_(cv,b,true);if(cq.err)return out_({ok:false,error:cq.err,items:cq.items});
        rd.inp={items:b.items.map(function(x){return {i:+x.i,q:Math.round(+x.q)};}),add:cq.adds,notes:b.notes==null?null:String(b.notes).slice(0,400)};rd.diff=cq.diff;rd.before=cq.old;rd.after=cq.items;rd.oldTot=cq.oldTot;rd.newTot=cq.tot;}
      else{var rit=[];try{rit=JSON.parse(cv[7]||'[]').map(itN_);}catch(_){}rd.before=rit;rd.oldTot=+cv[12]||0;}
      var rcid=chAdd_(cid_,cname,ph,'req_'+rk,rd,'pending'),rlg=String(cv[19]||'');
      setChg_(ct,cr,{k:rk,s:'pending',t:Date.now(),c:rcid});ct.getRange(cr,20).setValue((rlg?rlg+';':'')+'creq@customer@'+Date.now());
      return out_({ok:true});}
    if(b.action==='chResolve'){var cu=authAny_(b);if(cu.err)return out_({ok:false,error:cu.err});
      var qc=String(b.cid||'');if(!/^c[a-f0-9]{9}$/.test(qc))return out_({ok:false,error:'bad_cid'});
      var ch=chFind_(qc);if(!ch)return out_({ok:false,error:'not_found'});var co=chObj_(ch.v);if(co.status!=='pending')return out_({ok:true,same:true,status:co.status});
      var qop=String(b.op||''),qnow=new Date(),qrs=safe_(String(b.reason||'').replace(/\s+/g,' ').trim(),150);
      var fin=function(st2,rs2){ch.s.getRange(ch.r,8,1,4).setValues([[st2,cu.user,qnow,rs2||'']]);CacheService.getScriptCache().put('ch_ver',String(Date.now())+Math.random(),21600);if(qop!=='ack')audit_({action:'chResolve',user:cu.user,id:co.id,cid:qc,op:qop,reason:rs2},{},{});};
      if(co.kind==='edit'||co.kind==='cancel'||co.kind==='drvissue'){if(qop!=='ack')return out_({ok:false,error:'bad_op'});fin('ack','');return out_({ok:true});}
      var qt=tk_(),qr=findRow_(qt,co.id);if(!qr){fin('void','الطلب مش موجود');return out_({ok:false,error:'not_found'});}
      var qv=qt.getRange(qr,1,1,28).getValues()[0],qst=String(qv[15]),qk=co.kind==='req_cancel'?'cancel':'edit',qdid=String(qv[22]||''),qtype=String(qv[5]);
      if(qop==='reject'){var rj=qrs||'مقدرناش ننفّذ الطلب ده';fin('rejected',rj);setChg_(qt,qr,{k:qk,s:'no',t:Date.now(),r:rj});if(!b.deferPush)push_(qdid,co.id,'reqno',qtype,rj);return out_({ok:true});}
      if(qop!=='approve')return out_({ok:false,error:'bad_op'});
      if(qst==='delivered'||qst==='cancelled'){fin('void','الطلب اتقفل قبل الرد');setChg_(qt,qr,null);return out_({ok:false,error:'closed'});}
      if(co.kind==='req_cancel'){tkCancel_(qt,qr,qv,'بطلب العميل'+(co.d&&co.d.note?': '+co.d.note:''),cu.user);fin('approved','');setChg_(qt,qr,{k:'cancel',s:'ok',t:Date.now()});if(!b.deferPush)push_(qdid,co.id,'cancelled',qtype,'اتلغى بناءً على طلبك');return out_({ok:true,status:'cancelled'});}
      var qcur=[];try{qcur=JSON.parse(qv[7]||'[]').map(itN_);}catch(_){}
      if(JSON.stringify(qcur)!==JSON.stringify((co.d&&co.d.before)||[]))return out_({ok:false,error:'stale'});   // الطلب اتغيّر من ساعة ما العميل بعت الطلب — ارفضه أو اتواصل مع العميل
      var qe=edCalc_(qv,co.d.inp,true);if(qe.err)return out_({ok:false,error:qe.err});
      edWrite_(qt,qr,qv,qe,co.id,norm_(qv[3]),cu.user);fin('approved','');setChg_(qt,qr,{k:'edit',s:'ok',t:Date.now()});if(!b.deferPush)push_(qdid,co.id,'reqok',qtype,'');return out_({ok:true,total:qe.tot});}
    if(b.action==='drvSave'||b.action==='drvDelete'){var dm=authAny_(b);if(dm.err)return out_({ok:false,error:dm.err});if(dm.role!=='manager')return out_({ok:false,error:'forbidden'});
      var dl=drv_(),did2=String(b.id||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);
      if(b.action==='drvDelete'){dl=dl.filter(function(d){return d.id!==did2;});cfgSet_('drivers',drvRaw_(dl));CacheService.getScriptCache().remove('otl_'+did2);audit_({action:'drvDelete',user:dm.user,id:did2},{},{});return out_(drvOut_());}
      var dn=String(b.name||'').replace(/[:,،\n\r]/g,' ').replace(/\s+/g,' ').trim().slice(0,30);if(!dn)return out_({ok:false,error:'bad_name'});
      var dp=String(b.phone||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/\D/g,'');if(dp&&!(dp.length>=10&&dp.length<=13))return out_({ok:false,error:'bad_phone'});
      var dx=null;dl.forEach(function(d){if(d.id===did2)dx=d;});
      if(dx){dx.name=dn;dx.phone=dp;}
      else{if(!did2){var tries=0;do{did2='d'+Math.random().toString(36).slice(2,5);tries++;}while(tries<30&&(did2.length!==4||dl.some(function(d){return d.id===did2;})));}
        if(!did2||dl.some(function(d){return d.id===did2;}))return out_({ok:false,error:'bad_id'});dl.push({id:did2,name:dn,phone:dp});}
      var raw=drvRaw_(dl);if(raw.length>580||dl.length>15)return out_({ok:false,error:'too_many'});
      if(!cfg_().ot_key)cfgSet_('ot_key',Utilities.getUuid().replace(/-/g,'').slice(0,12));   // أول طيار: بنعمل المفتاح السري تلقائي (لازم عشان لينك صفحة الطيار)
      cfgSet_('drivers',raw);audit_({action:'drvSave',user:dm.user,id:did2,name:dn},{},{});var ro=drvOut_();ro.id=did2;return out_(ro);}
    if(b.action==='rate'){var rid=String(b.id||'').toUpperCase().trim(),stars=Math.round(+b.stars),hit=null;
      if(!rid||ph.length!==11||!(stars>=1&&stars<=5))return out_({ok:false});
      lastRows_(tk_(),1500).forEach(function(r){if(String(r[0]).toUpperCase()===rid&&norm_(r[3])===ph)hit=r;});
      if(!hit||String(hit[15])!=='delivered')return out_({ok:false,error:'not_delivered'});
      var rs=sh_('Ratings',['time','orderId','stars','comment']);if(rows_(rs).some(function(r){return String(r[1])===rid;}))return out_({ok:true,dup:true});
      rs.appendRow([new Date(),rid,stars,safe_(b.comment,200)]);
      if(stars<=2){CacheService.getScriptCache().remove('lr_v1');
        if(rl_('lowrate_mail',20,86400)){var ot=tkObj_(hit);alertMail_('⭐ تقييم منخفض ('+stars+'/5) — طلب #'+rid,'العميل: '+ot.name+' — '+ot.phone+'\nالتقييم: '+stars+'/5\nالتعليق: '+(String(b.comment||'').slice(0,200)||'—')+'\nالإجمالي: '+ot.total+' ج — '+(ot.type==='pickup'?'استلام من الفرع':'توصيل: '+ot.address)+'\nالأصناف: '+ot.items.map(function(i){return i.q+'× '+i.n;}).join('، ')+'\n\nكلّم العميل بسرعة وافتح اللوحة لو محتاج تراجع الطلب.');}}
      return out_({ok:true});}
    if(b.action==='staffSave'){var am=authAny_(b);if(am.err)return out_({ok:false,error:am.err});if(am.role!=='manager')return out_({ok:false,error:'forbidden'});
      var nu=String(b.username||'').toLowerCase().trim(),np=String(b.password||'').trim();
      if(!/^[a-z0-9_]{3,20}$/.test(nu)||nu===MANAGER_USER.toLowerCase())return out_({ok:false,error:'bad_username'});
      if(np&&np.length<6)return out_({ok:false,error:'bad_password'});
      var nlv=b.level!=null?String(b.level).toLowerCase():null,nac=b.access!=null?String(b.access).toLowerCase():null;
      if((nlv!==null&&!LEVELS_[nlv])||(nac!==null&&!ACCESS_[nac]))return out_({ok:false,error:'bad_access'});
      if(nu===am.user&&((nlv!==null&&nlv!=='manager')||(nac!==null&&nac!=='both')||b.active===false))return out_({ok:false,error:'self'});   // مينفعش المدير يقلّل صلاحياته أو يوقف نفسه
      var ss=staffSh_(),sv=ss.getDataRange().getValues(),ix=-1;for(var si=1;si<sv.length;si++)if(String(sv[si][0]).toLowerCase()===nu)ix=si;
      if(ix<0){if(!np)return out_({ok:false,error:'bad_password'});var sl=Utilities.getUuid();ss.appendRow([nu,sl,hash_(sl,np),safe_(b.name||nu,40),b.active!==false,new Date(),nlv||'staff',rbacAc_(nac||'dash',nlv||'staff')]);}
      else{if(np){var sl2=Utilities.getUuid();ss.getRange(ix+1,2,1,2).setValues([[sl2,hash_(sl2,np)]]);revokeUser_(nu);}   // كلمة سر جديدة = كل الجلسات القديمة تتلغي
        if(b.name!=null&&String(b.name).trim())ss.getRange(ix+1,4).setValue(safe_(b.name,40));
        if(typeof b.active==='boolean'){ss.getRange(ix+1,5).setValue(b.active);if(!b.active)revokeUser_(nu);}
        if(nlv!==null)ss.getRange(ix+1,7).setValue(nlv);
        if(nac!==null||nlv==='manager')ss.getRange(ix+1,8).setValue(rbacAc_(nac,nlv!==null?nlv:rbacLv_(sv[ix][6])));}
      CacheService.getScriptCache().remove('staff_v2');return out_({ok:true});}
    if(b.action==='setSoldout'){var as_=authAny_(b);if(as_.err)return out_({ok:false,error:as_.err});
      var sn=String(b.name||'').trim().slice(0,120);if(!sn)return out_({ok:false,error:'bad_name'});
      var ssh=soSh_(),sv=ssh.getDataRange().getValues(),k2=nm_(sn),has=false;
      for(var z=sv.length-1;z>=1;z--)if(nm_(sv[z][0])===k2){if(b.soldout===false)ssh.deleteRow(z+1);else has=true;}   // نمسح كل التكرارات من تحت لفوق
      if(b.soldout!==false&&!has)ssh.appendRow([safe_(sn,120),as_.user,new Date(),(+b.until>Date.now()&&+b.until<Date.now()+6048e5)?Math.round(+b.until):'']);
      CacheService.getScriptCache().remove('so_v1');return out_({ok:true,soldout:soRows_()});}
    if(b.action==='soldoutClear'){var ac_=authAny_(b);if(ac_.err)return out_({ok:false,error:ac_.err});
      var csh=soSh_(),cl=csh.getLastRow();if(cl>1)csh.deleteRows(2,cl-1);
      CacheService.getScriptCache().remove('so_v1');return out_({ok:true,soldout:[]});}
    if(b.action==='setStatus'){var au2=authAny_(b);if(au2.err)return out_({ok:false,error:au2.err});
      var st=String(b.status||'');if(STATUSES.indexOf(st)<0)return out_({ok:false,error:'bad_status'});
      var tt=tk_(),oid=String(b.id||''),ri=findRow_(tt,oid);if(!ri)return out_({ok:false,error:'not_found'});
      if(st==='out'&&b.driver!==undefined){var dv_=String(b.driver||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8),dc_=CacheService.getScriptCache();if(dv_&&drvName_(dv_))dc_.put('odrv_'+oid.toUpperCase(),dv_,21600);else if(!dv_)dc_.remove('odrv_'+oid.toUpperCase());}   // ربط الطلب بالطيار
      var rv0=tt.getRange(ri,1,1,23).getValues()[0],old=String(rv0[15]);
      if(old===st)return out_({ok:true,same:true,status:st});
      if(!rbacCan_(au2,'finished')&&(old==='delivered'||old==='cancelled'))return out_({ok:false,error:'forbidden'});   // الموظف مايعدّلش طلب منتهي
      var n=new Date(),hist=String(rv0[17]||''),lg=String(rv0[19]||'');
      tt.getRange(ri,16,1,5).setValues([[st,n,(hist?hist+';':'')+st+'@'+n.getTime(),st==='cancelled'?safe_(b.reason,150):'',(lg?lg+';':'')+st+'@'+au2.user+'@'+n.getTime()]]);   // الحالة + التاريخ + السبب + مين عمل الإجراء في كتابة واحدة
      after_(rv0,old,st);if(st!=='out')ringDone_('O'+oid);if(st==='cancelled')drvCancelNote_(tt,ri,old,oid,b.reason);
      if(!b.deferPush)push_(String(rv0[22]||''),oid,st,String(rv0[5]),st==='cancelled'?String(b.reason||'').slice(0,150):'');   // لو الداشبورد بعت deferPush بيبعت الإشعار بطلب منفصل عشان الحفظ مايستناش OneSignal
      return out_({ok:true,status:st,updated:n.getTime()});}
    if(b.action==='order'){if(ph.length!==11)return out_({ok:false});   // النقاط بتتحسب من الأوردر المسجّل على السيرفر مش من رقم بيبعته الموقع
      var oid=String(b.orderId||''),tkt=null;lastRows_(tk_(),1500).forEach(function(r){if(String(r[0])===oid&&norm_(r[3])===ph)tkt=r;});
      if(!tkt||String(tkt[15])==='cancelled')return out_({ok:false,error:'no_ticket'});
      var base=Math.max(0,(+tkt[8]||0)-(+tkt[9]||0));if(!(base>0))return out_({ok:false});
      var o=sh_('Orders',['time','orderId','phone','total','points','confirmed']);
      if(rows_(o).some(function(r){return String(r[1])===oid;}))return out_({ok:true,dup:true});
      o.appendRow([new Date(),oid,"'"+ph,base,Math.round(base*EARN_PER_EGP),false]);
      o.getRange(o.getLastRow(),6).insertCheckboxes();balDrop_(ph);return out_({ok:true});}
    if(b.action==='redeem'){if(!rl_('red_'+ph,8,600))return out_({ok:false,error:'busy'});var pts=+b.points;if(ph.length!==11||!pts||pts%STEP!==0)return out_({ok:false,error:'bad_points'});
      if(!ownsPhone_(ph,b.did))return out_({ok:false,error:'device'});   // الاستبدال بس من الجهاز اللي طلب بالرقم ده
      var bal=balance_(ph,true);if(bal.points<pts)return out_({ok:false,error:'not_enough',points:bal.points});
      var code='RR-'+Utilities.getUuid().replace(/-/g,'').slice(0,6).toUpperCase(),val=pts/POINTS_PER_EGP;
      sh_('Redeem',['time','phone','points','value','code','used']).appendRow([new Date(),"'"+ph,pts,val,code,false]);balDrop_(ph);
      return out_({ok:true,code:code,value:val,points:bal.points-pts});}
    if(b.action==='pointsList'){var pl=authAny_(b);if(pl.err)return out_({ok:false,error:pl.err});if(pl.role!=='manager')return out_({ok:false,error:'forbidden'});   // كل نقاط العملاء (للمدير بس) — كاش ٩٠ ثانية بيتمسح مع أي تغيير في النقاط
      var pcc=CacheService.getScriptCache(),pcj=b.fresh?null:pcc.get('ptl_v1');if(pcj){try{return out_({ok:true,list:JSON.parse(pcj),cached:true});}catch(_){}}
      var pm={},pg_=function(p){return pm[p]||(pm[p]={phone:p,name:'',points:0,pending:0,earned:0,manual:0,spent:0});};
      var oS=sh_('Orders',['time','orderId','phone','total','points','confirmed']),pon=oS.getLastRow();
      if(pon>=2)oS.getRange(2,1,pon-1,6).getValues().forEach(function(r){var p=norm_(r[2]);if(p.length!==11)return;var c=pg_(p),v=+r[4]||0,adj=/^ADJ-/.test(String(r[1]));
        if(r[5]===true){c.points+=v;if(adj)c.manual+=v;else if(v>0)c.earned+=v;}else c.pending+=v;});
      var rS=sh_('Redeem',['time','phone','points','value','code','used']),prn=rS.getLastRow();
      if(prn>=2)rS.getRange(2,2,prn-1,2).getValues().forEach(function(r){var p=norm_(r[0]);if(p.length!==11)return;var c=pg_(p),v=+r[1]||0;c.points-=v;c.spent+=v;});
      var nS=sh_('PtNames',['phone','name']),nn=nS.getLastRow();   // أسماء أرقام اتضافلها نقاط يدويًا ومالهاش طلبات
      if(nn>=2)nS.getRange(2,1,nn-1,2).getValues().forEach(function(r){var p=norm_(r[0]);if(pm[p]&&r[1])pm[p].name=String(r[1]);});
      var tS=tk_(),ptn=tS.getLastRow();
      if(ptn>=2)tS.getRange(2,3,ptn-1,2).getValues().forEach(function(r){var p=norm_(r[1]);if(p.length===11&&pm[p]&&r[0])pm[p].name=String(r[0]);});
      var plist=Object.keys(pm).map(function(k){return pm[k];}).filter(function(c){return c.points!==0||c.pending!==0||c.earned>0||c.manual!==0||c.spent>0;}).sort(function(x,y){return y.points-x.points;});
      try{pcc.put('ptl_v1',JSON.stringify(plist),90);}catch(_){}   // لو القايمة كبرت عن حد الكاش بنكمّل من غيره
      return out_({ok:true,list:plist});}
    if(b.action==='pointsHistory'){var ph_=authAny_(b);if(ph_.err)return out_({ok:false,error:ph_.err});if(ph_.role!=='manager')return out_({ok:false,error:'forbidden'});   // حركات نقاط عميل واحد
      var hph=norm_(b.phone);if(hph.length!==11)return out_({ok:false,error:'bad_phone'});var hr=[];
      var hO=sh_('Orders',['time','orderId','phone','total','points','confirmed']),hon=hO.getLastRow();
      if(hon>=2)hO.getRange(2,1,hon-1,Math.min(7,Math.max(6,hO.getLastColumn()))).getValues().forEach(function(r){if(norm_(r[2])!==hph)return;var id=String(r[1]);
        hr.push({t:new Date(r[0]).getTime(),kind:/^ADJ-/.test(id)?'adj':/^REF-/.test(id)?'ref':'order',ref:id,points:+r[4]||0,ok:r[5]===true,total:+r[3]||0,note:String(r[6]||'')});});
      var hR=sh_('Redeem',['time','phone','points','value','code','used']),hrn=hR.getLastRow();
      if(hrn>=2)hR.getRange(2,1,hrn-1,6).getValues().forEach(function(r){if(norm_(r[1])!==hph)return;hr.push({t:new Date(r[0]).getTime(),kind:'redeem',ref:String(r[4]),points:-(+r[2]||0),ok:true,used:r[5]===true,note:''});});
      hr.sort(function(x,y){return y.t-x.t;});var hb=balance_(hph,true);
      return out_({ok:true,phone:hph,balance:hb,rows:hr.slice(0,200),more:hr.length>200});}
    if(b.action==='pointsAdd'){var pa=authAny_(b);if(pa.err)return out_({ok:false,error:pa.err});if(pa.role!=='manager')return out_({ok:false,error:'forbidden'});   // إضافة/خصم نقاط يدويًا (للمدير بس)
      var pph=norm_(b.phone),ppn=Math.round(+b.points),pop=String(b.op||'add'),psub=pop==='sub';
      if(pop!=='add'&&pop!=='sub')return out_({ok:false,error:'bad_action'});
      if(pph.length!==11)return out_({ok:false,error:'bad_phone'});
      if(!(ppn>=1&&ppn<=10000))return out_({ok:false,error:'bad_points'});
      var pbal=balance_(pph,true);if(psub&&pbal.points<ppn)return out_({ok:false,error:'not_enough',points:pbal.points});
      var pO=sh_('Orders',['time','orderId','phone','total','points','confirmed']);
      pO.appendRow([new Date(),'ADJ-'+Utilities.getUuid().replace(/-/g,'').slice(0,8).toUpperCase(),"'"+pph,0,psub?-ppn:ppn,false,safe_(pa.user+(b.reason?' · '+String(b.reason).slice(0,60):''),120)]);
      var pr_=pO.getLastRow();pO.getRange(pr_,6).insertCheckboxes();pO.getRange(pr_,6).setValue(true);
      if(pO.getRange(1,7).getValue()==='')pO.getRange(1,7).setValue('note');
      var pnm=String(b.name||'').replace(/[\r\n]/g,' ').trim().slice(0,40);   // اسم اختياري لرقم عمره ما طلب
      if(pnm){var nS2=sh_('PtNames',['phone','name']),nv=nS2.getLastRow()>=2?nS2.getRange(2,1,nS2.getLastRow()-1,1).getValues():[],nr=0;
        for(var q=0;q<nv.length;q++)if(norm_(nv[q][0])===pph){nr=q+2;break;}
        if(nr)nS2.getRange(nr,2).setValue(safe_(pnm,40));else{nS2.appendRow(["'"+pph,safe_(pnm,40)]);}}
      balDrop_(pph);
      var pnb=balance_(pph,true);return out_({ok:true,points:pnb.points,pending:pnb.pending});}
    if(b.action==='custFlag'){var cf_=authAny_(b);if(cf_.err)return out_({ok:false,error:cf_.err});var fph=norm_(b.phone),fop=String(b.op||'');if(fph.length!==11)return out_({ok:false,error:'bad_phone'});
      var cur=blMap_()[fph]||{s:0,b:false},frs=safe_(b.reason,120);
      if(fop==='strike'){var ns=cur.s+1;blSave_(fph,ns,cur.b||ns>=STRIKES_BLOCK,frs||'طلب مزعج',cf_.user);}
      else if(fop==='block'){blSave_(fph,Math.max(cur.s,1),true,frs||'محظور يدويًا',cf_.user);}
      else if(fop==='unblock'||fop==='clear'){if(cf_.role!=='manager')return out_({ok:false,error:'forbidden'});if(fop==='clear')blDelete_(fph);else blSave_(fph,0,false,'اترفع الحظر',cf_.user);}
      else return out_({ok:false,error:'bad_op'});
      var nw=blMap_()[fph]||{s:0,b:false};return out_({ok:true,flag:{s:nw.s,b:nw.b}});}
    if(b.action==='useCode'){return out_({ok:true});}   // اتلغى: كود النقاط بيتحرق جوه newOrder (كان أي حد يقدر يحرق أكواد غيره)
    if(b.action==='siteClose'||b.action==='siteOpen'){var sx=authAny_(b);if(sx.err)return out_({ok:false,error:sx.err});   // قفل/فتح الموقع للطلب — أي موظف أو مدير
      if(!rl_('site_'+sx.user,20,600))return out_({ok:false,error:'busy'});
      var spP=PropertiesService.getScriptProperties(),scC=CacheService.getScriptCache();
      if(b.action==='siteOpen'){var wasOff=siteOff_();spP.deleteProperty('SITE_OFF');scC.remove('so_v2');
        if(wasOff){try{pushStaff_('✅ الموقع اتفتح للطلبات','فتحه '+sx.name,'S'+Date.now());}catch(_){}}
        return out_({ok:true,site:siteOut_()});}
      var su=Math.round(+b.until)||0;if(su&&(su<Date.now()+60000||su>Date.now()+7*864e5))return out_({ok:false,error:'bad_until'});
      var sw=SITE_WHY_[b.why]?String(b.why):'other',sm=String(b.msg||'').replace(/\s+/g,' ').trim().slice(0,120);
      spP.setProperty('SITE_OFF',JSON.stringify({on:true,msg:sm,until:su,why:sw,by:sx.user,name:sx.name,t:Date.now()}));scC.remove('so_v2');
      try{pushStaff_('⛔ الموقع اتقفل للطلبات','قفله '+sx.name+' — '+SITE_WHY_[sw]+(su?' · لحد '+Utilities.formatDate(new Date(su),'Africa/Cairo','HH:mm'):' · لحد إشعار آخر'),'S'+Date.now());}catch(_){}
      return out_({ok:true,site:siteOut_()});}
    if(b.action==='pushReg'){var pr_=authAny_(b);if(pr_.err)return out_({ok:false,error:pr_.err});var pe_=stfId_(pr_.user);return out_({ok:!!pe_,eid:pe_,error:pe_?'':'no_ot_key'});}   // الموظف/المدير بياخد external_id بتاع إشعاراته
    if(b.action==='login'){var lr=login_(b);if(lr.err)return out_({ok:false,error:lr.err});return out_({ok:true,role:lr.role,level:lr.level,access:lr.access,user:lr.user,name:lr.name,token:lr.token,exp:lr.exp});}
    if(b.action==='logout'){logout_(b);return out_({ok:true});}
    if(b.action==='setPaid'){var ap=authAny_(b);if(ap.err)return out_({ok:false,error:ap.err});
      var pt=tk_(),pid=String(b.id||''),pr=findRow_(pt,pid);if(!pr)return out_({ok:false,error:'not_found'});
      var pv=pt.getRange(pr,1,1,27).getValues()[0];if(String(pv[13])==='cash')return out_({ok:false,error:'cash'});
      var pf=b.paid!==false,pl=String(pv[19]||'');
      pt.getRange(pr,20).setValue((pl?pl+';':'')+(pf?'paid':'unpaid')+'@'+ap.user+'@'+Date.now());pt.getRange(pr,22).setValue(pf);
      var nf=false;if(String(pv[15])==='out'&&pv[26]&&String(pv[5])!=='pickup')nf=payNote_(String(pv[26]),pid,pf,String(pv[13]),pv[12]);   // الطلب مع مندوب دلوقتي → يتبلّغ
      return out_({ok:true,paid:pf,notified:nf});}   // مانلمسش خلية رقم العملية (عشان الأصفار)
    if(b.action==='menuSync'){var ms=authAny_(b);if(ms.err)return out_({ok:false,error:ms.err});if(ms.role!=='manager')return out_({ok:false,error:'forbidden'});
      var seenM={},listM=[];(b.items||[]).slice(0,800).forEach(function(x){var mn_=String(x&&x.name||'').trim().slice(0,120),mv_=+(x&&x.price);if(!mn_||!(mv_>0)||mv_>5000)return;var mk_=nm_(mn_);
        if(seenM[mk_]){if(mv_<seenM[mk_].p)seenM[mk_].p=mv_;return;}seenM[mk_]={n:mn_,p:mv_};listM.push(seenM[mk_]);});
      movList_().items.forEach(function(it){if(!it.p.length)return;var mn_=Math.min.apply(null,it.p),e_=seenM[it.k];if(e_)e_.p=mn_;else{seenM[it.k]={n:it.n,p:mn_};listM.push(seenM[it.k]);}});   // أسعار الداشبورد تكسب على أسعار ملف الموقع
      var oldM=Object.keys(mpMap_()).length;if(listM.length<10||(oldM&&listM.length<oldM*0.5&&!b.force))return out_({ok:false,error:'sync_small',n:listM.length,old:oldM});   // حماية من قراءة ناقصة تمسح الأسعار
      var msh=sh_('MenuPrices',['name','price','updated']),ml=msh.getLastRow();if(ml>1)msh.getRange(2,1,ml-1,3).clearContent();
      msh.getRange(2,1,listM.length,3).setValues(listM.map(function(o){return [safe_(o.n,120),o.p,new Date()];}));
      CacheService.getScriptCache().remove('mp_v1');return out_({ok:true,n:listM.length});}
    if(b.action==='settingsGet'){var sg=authAny_(b);if(sg.err)return out_({ok:false,error:sg.err});if(sg.role!=='manager')return out_({ok:false,error:'forbidden'});
      return out_({ok:true,settings:cfg_(),areas:areas_(),builtin:areas_().length===0});}
    if(b.action==='settingsSave'){var ss2=authAny_(b);if(ss2.err)return out_({ok:false,error:ss2.err});if(ss2.role!=='manager')return out_({ok:false,error:'forbidden'});
      var in_=b.settings||{},tm=function(v){var m=/^(\d{1,2}):(\d{2})$/.exec(String(v||'').trim());if(!m||+m[1]>23||+m[2]>59)return '';return ('0'+m[1]).slice(-2)+':'+m[2];};
      var oa=tm(in_.open_at),ca=tm(in_.close_at);if(!oa||!ca)return out_({ok:false,error:'bad_time'});
      var be=Math.max(0,Math.min(180,Math.round(+in_.busy_extra||0)));
      var nv={hours_on:String(in_.hours_on!==false&&in_.hours_on!=='false'),open_at:oa,close_at:ca,busy_extra:String(be),busy_msg:safe_(in_.busy_msg,120),pause_on:String(in_.pause_on===true||in_.pause_on==='true'),pause_msg:safe_(in_.pause_msg,120),
        ref_on:in_.ref_on===undefined?cfg_().ref_on:String(in_.ref_on!==false&&in_.ref_on!=='false'),ref_points:in_.ref_points===undefined?cfg_().ref_points:String(Math.max(0,Math.min(5000,Math.round(+in_.ref_points||0)))),ref_cap:in_.ref_cap===undefined?cfg_().ref_cap:String(Math.max(1,Math.min(100,Math.round(+in_.ref_cap||20)))),pay_cash:String(in_.pay_cash!==false&&in_.pay_cash!=='false'),pay_wallet:String(in_.pay_wallet!==false&&in_.pay_wallet!=='false'),pay_instapay:String(in_.pay_instapay!==false&&in_.pay_instapay!=='false'),pay_msg:safe_(in_.pay_msg,60),ot_key:String(in_.ot_key||'').replace(/[^A-Za-z0-9_-]/g,'').slice(0,40),drivers:safe_(in_.drivers,600),edit_min:in_.edit_min===undefined?cfg_().edit_min:String(Math.max(0,Math.min(60,Math.round(+in_.edit_min||0)))),vf_mode:in_.vf_mode===undefined?cfg_().vf_mode:(['off','flag','require'].indexOf(String(in_.vf_mode))>=0?String(in_.vf_mode):'off'),vf_wa:in_.vf_wa===undefined?cfg_().vf_wa:waNum_(in_.vf_wa),free_on:in_.free_on===undefined?cfg_().free_on:String(in_.free_on===true||in_.free_on==='true'),free_min:in_.free_min===undefined?cfg_().free_min:String(Math.max(0,Math.min(100000,Math.round(+in_.free_min||0)))),al_new_min:in_.al_new_min===undefined?cfg_().al_new_min:String(Math.max(2,Math.min(120,Math.round(+in_.al_new_min||10)))),al_stuck_h:in_.al_stuck_h===undefined?cfg_().al_stuck_h:String(Math.max(1,Math.min(24,Math.round(+in_.al_stuck_h||2)))),al_quiet_h:in_.al_quiet_h===undefined?cfg_().al_quiet_h:String(Math.max(0,Math.min(12,Math.round(+in_.al_quiet_h||0)))),alert_email:in_.alert_email===undefined?cfg_().alert_email:String(in_.alert_email||'').trim().slice(0,80),rev_on:in_.rev_on===undefined?cfg_().rev_on:String(in_.rev_on===true||in_.rev_on==='true'),rev_min:in_.rev_min===undefined?cfg_().rev_min:String(Math.max(1,Math.min(5,Math.round(+in_.rev_min||4)))),rev_minn:in_.rev_minn===undefined?cfg_().rev_minn:String(Math.max(1,Math.min(1000,Math.round(+in_.rev_minn||10))))};
      if(nv.alert_email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nv.alert_email))return out_({ok:false,error:'bad_email'});
      if(nv.free_on==='true'&&!(+nv.free_min>0))return out_({ok:false,error:'no_free_min'});   // التوصيل المجاني محتاج حد أدنى أكبر من صفر
      if(nv.vf_mode!=='off'&&!nv.vf_wa)return out_({ok:false,error:'no_wa'});   // لازم رقم واتساب صالح لو التحقق شغّال
      if(nv.pay_cash!=='true'&&nv.pay_wallet!=='true'&&nv.pay_instapay!=='true')return out_({ok:false,error:'no_pay'});   // لازم طريقة دفع واحدة شغّالة على الأقل
      var sst=setSh_(),sl_=sst.getLastRow();if(sl_>1)sst.getRange(2,1,sl_-1,2).clearContent();
      sst.getRange(2,1,SET_KEYS.length,2).setNumberFormat('@').setValues(SET_KEYS.map(function(k){return [k,nv[k]];}));
      CacheService.getScriptCache().remove('set_v1');return out_({ok:true,settings:cfg_()});}
    if(b.action==='areasSave'){var as2=authAny_(b);if(as2.err)return out_({ok:false,error:as2.err});if(as2.role!=='manager')return out_({ok:false,error:'forbidden'});
      var inA=(b.areas||[]).slice(0,250),seenA={},listA=[];
      inA.forEach(function(x){var n2=String(x&&x.name||'').replace(/\s+/g,' ').trim().slice(0,120),f2=+(x&&x.fee),k2=nm_(n2);if(!n2||seenA[k2]||!(f2>=0&&f2<=150))return;seenA[k2]=1;listA.push([safe_(n2,120),Math.round(f2),!(x&&x.active===false)]);});
      if(!listA.length&&!b.clear)return out_({ok:false,error:'empty'});   // لو عايز تمسح كل المناطق وترجع لقايمة الموقع ابعت clear:true
      var ash=arSh_(),al_=ash.getLastRow();if(al_>1)ash.getRange(2,1,al_-1,3).clearContent();
      if(listA.length)ash.getRange(2,1,listA.length,3).setValues(listA);
      CacheService.getScriptCache().remove('ar_v1');return out_({ok:true,n:listA.length});}
    if(b.action==='couponSave'){var cS=authAny_(b);if(cS.err)return out_({ok:false,error:cS.err});if(cS.role!=='manager')return out_({ok:false,error:'forbidden'});
      var cc=String(b.code||'').toUpperCase().trim();if(!/^[A-Z0-9_-]{3,20}$/.test(cc)||/^RR-/.test(cc))return out_({ok:false,error:'bad_code'});
      var ty=b.type==='percent'?'percent':'fixed',vl=+b.value,mn=Math.max(0,+b.min||0),mx=Math.max(0,Math.floor(+b.maxUses||0)),ex=ymd_(b.expires);
      if(b.expires&&!ex)return out_({ok:false,error:'bad_date'});if(!(vl>0)||(ty==='percent'&&vl>100))return out_({ok:false,error:'bad_value'});
      var csh=cdSh_(),cv=csh.getDataRange().getValues(),ci=-1;for(var z=1;z<cv.length;z++)if(String(cv[z][0]).toUpperCase().trim()===cc)ci=z;
      var row=[cc,ty,vl,mn,b.firstOrderOnly!==false,b.active!==false,ex,mx,!!b.hidden,safe_(b.label,80)];
      if(ci<0)csh.appendRow(row.concat([new Date()]));else csh.getRange(ci+1,1,1,10).setValues([row]);
      CacheService.getScriptCache().removeAll(['cd_v1','cdu_v1']);return out_({ok:true});}
    if(b.action==='followSet'){var fa=authAny_(b);if(fa.err)return out_({ok:false,error:fa.err});if(!rbacCan_(fa,'ratings'))return out_({ok:false,error:'forbidden'});   // متابعة تقييم سيء: اتحل + ملاحظة
      var fk=String(b.key||'').replace(/[^A-Za-z0-9:_-]/g,'').slice(0,60);if(!fk)return out_({ok:false,error:'bad_key'});
      var fs=sh_('Follow',['key','done','note','by','time']),fn=fs.getLastRow(),fv=fn>=2?fs.getRange(2,1,fn-1,1).getValues():[],fr=0;
      for(var fi=fv.length-1;fi>=0;fi--)if(String(fv[fi][0])===fk){fr=fi+2;break;}
      var frow=[fk,b.done!==false,safe_(b.note,200),fa.user,new Date()];
      if(fr)fs.getRange(fr,1,1,5).setValues([frow]);else fs.appendRow(frow);
      CacheService.getScriptCache().remove('fl_v1');return out_({ok:true});}
    if(b.action==='compLog'){var ka=authAny_(b);if(ka.err)return out_({ok:false,error:ka.err});if(ka.role!=='manager')return out_({ok:false,error:'forbidden'});   // تسجيل تعويض (نقاط أو كوبون) عشان نعرف تكلفته
      var kph=norm_(b.phone),kv=Math.round((+b.value||0)*100)/100;if(kph.length!==11)return out_({ok:false,error:'bad_phone'});if(!(kv>0&&kv<=5000))return out_({ok:false,error:'bad_value'});
      sh_('Comp',['time','by','phone','name','order','kind','points','value','code','reason']).appendRow([new Date(),ka.user,"'"+kph,safe_(b.name,40),safe_(b.order,20),b.kind==='coupon'?'coupon':'points',Math.round(+b.points||0),kv,safe_(b.code,20),safe_(b.reason,100)]);
      return out_({ok:true});}
    if(b.action==='compList'){var kl=authAny_(b);if(kl.err)return out_({ok:false,error:kl.err});if(kl.role!=='manager')return out_({ok:false,error:'forbidden'});
      var cs=sh_('Comp',['time','by','phone','name','order','kind','points','value','code','reason']),cn=cs.getLastRow(),cl=[];
      if(cn>=2)cs.getRange(Math.max(2,cn-399),1,Math.min(cn-1,400),10).getValues().forEach(function(r){cl.push({t:new Date(r[0]).getTime(),by:String(r[1]),phone:norm_(r[2]),name:String(r[3]),order:String(r[4]),kind:String(r[5]),points:+r[6]||0,value:+r[7]||0,code:String(r[8]),reason:String(r[9])});});
      cl.reverse();return out_({ok:true,list:cl.slice(0,200)});}
    if(b.action==='couponDelete'){var cX=authAny_(b);if(cX.err)return out_({ok:false,error:cX.err});if(cX.role!=='manager')return out_({ok:false,error:'forbidden'});
      var dc=String(b.code||'').toUpperCase().trim(),dsh=cdSh_(),dv=dsh.getDataRange().getValues();for(var dz=dv.length-1;dz>=1;dz--)if(String(dv[dz][0]).toUpperCase().trim()===dc)dsh.deleteRow(dz+1);
      CacheService.getScriptCache().removeAll(['cd_v1','cdu_v1']);return out_({ok:true});}
    return out_({ok:false,error:'bad_action'});
  }finally{lock.releaseLock();}
}

/* ═══ نسخ احتياطي تلقائي ═══
 * شغّل setupBackup مرة واحدة من محرر الكود (Run ▸ setupBackup) ووافق على صلاحيات Drive.
 * بيعمل نسخة كاملة من الشيت كل يوم الساعة ٦ الصبح (بعد الإقفال) في فولدر "RedRoosters Backups" ويحتفظ بآخر ١٤ نسخة. */
var BACKUP_KEEP=14;
function alertMail_(subj,body){try{var ce=String(cfg_().alert_email||'').trim(),to=ce||PropertiesService.getScriptProperties().getProperty('ALERT_EMAIL')||Session.getEffectiveUser().getEmail();if(to)MailApp.sendEmail(to,'[Red Roosters] '+subj,body);}catch(e){}}   // الإيميل: من إعدادات الداشبورد (تنبيهات التشغيل) أو Script property اسمها ALERT_EMAIL أو إيميل صاحب الحساب
/* ── تنبيهات التشغيل: طلب جديد مستني تأكيد / طلب عالق / سكون غير معتاد ──
   بتظهر في الداشبورد، وبتتبعت إيميل كل ١٠ دقايق لو شغّلت setupAlerts مرة واحدة من محرر Apps Script */
function alertCfg_(){var c=cfg_();return {newMin:Math.max(2,Math.min(120,+c.al_new_min||10)),stuckH:Math.max(1,Math.min(24,+c.al_stuck_h||2)),quietH:Math.max(0,Math.min(12,+c.al_quiet_h||0))};}
function alertsFrom_(all,ackm){var k=alertCfg_(),now=Date.now(),out=[],LBL={confirmed:'اتأكد',preparing:'بيتحضّر',out:'خرج للتوصيل'};
  all.forEach(function(o){var st=o.status;if(st==='delivered'||st==='cancelled')return;
    if(ackm&&st==='out'&&o.drv&&o.type!=='pickup'&&!ackm[o.id]){var ma=(now-outAtOf_(o))/60000;if(ma>=2&&ma<120)out.push({k:'noack:'+o.id,type:'noack',sev:'hi',id:o.id,name:o.name,phone:o.phone,mins:Math.round(ma),msg:'الطيار '+(drvName_(o.drv)||'؟')+' ماأكدش استلام #'+o.id+' ('+o.name+') بقاله '+Math.round(ma)+' دقيقة'});}
    if(o.sched&&o.sched>now+3600000)return;   // طلب مجدول لوقت بعيد: مستني ميعاده مش متأخر
    var ref=o.sched&&o.sched>o.time?Math.max(o.time,o.sched-45*60000):o.time;
    if(st==='new'){var m=Math.floor((now-ref)/60000);if(m>=k.newMin)out.push({k:'new:'+o.id,type:'new_wait',sev:'hi',id:o.id,name:o.name,phone:o.phone,mins:m,msg:'طلب جديد #'+o.id+' ('+o.name+') مستني تأكيد بقاله '+m+' دقيقة'});}
    else{var last=Math.max(+o.updated||0,o.time),h=(now-last)/3600000;if(h>=k.stuckH)out.push({k:'stuck:'+o.id+':'+st,type:'stuck',sev:'mid',id:o.id,name:o.name,phone:o.phone,mins:Math.round(h*60),msg:'طلب #'+o.id+' ('+o.name+') واقف في حالة «'+(LBL[st]||st)+'» بقاله '+(Math.round(h*10)/10)+' ساعة'});}});
  return out;}
function quietAlert_(){var k=alertCfg_();if(!k.quietH||!open_()||cfg_().pause_on==='true'||siteOff_())return null;
  var c=CacheService.getScriptCache(),j=c.get('qt_v1');if(j){try{var q0=JSON.parse(j);return q0&&q0.k?q0:null;}catch(_){}}
  var now=Date.now(),h=k.quietH*3600000,res=null,ts=[];
  rowsSince_(tk_(),now-15*864e5).forEach(function(r){var t=r[1]?new Date(r[1]).getTime():0;if(t)ts.push(t);});
  var last=ts.reduce(function(m,t){return t>m?t:m;},0);
  if(last&&now-last>=h){var days=0;for(var d=1;d<=14;d++){var hi=now-d*864e5,lo=hi-h;if(ts.some(function(t){return t>=lo&&t<hi;}))days++;}   // «عادةً بيجي طلبات» = في نص الأيام اللي فاتت على الأقل جالك طلب في نفس الفترة
    if(days>=7)res={k:'quiet:'+Math.floor(now/10800000),type:'quiet',sev:'mid',mins:Math.round((now-last)/60000),msg:'مفيش أي طلب بقاله '+(Math.round((now-last)/360000)/10)+' ساعة — وفي الوقت ده عادةً بيجيلك طلبات (اتأكد إن الموقع شغّال)'};}
  c.put('qt_v1',JSON.stringify(res||{}),600);return res;}
function alertsTick(){try{var all=tkRecent_(tk_(),300).map(tkObj_),list=alertsFrom_(all),q=quietAlert_();if(q)list.push(q);
  var c=CacheService.getScriptCache(),fresh=list.filter(function(a){return !c.get('al_m_'+a.k);});if(!fresh.length)return;
  fresh.forEach(function(a){c.put('al_m_'+a.k,'1',a.type==='quiet'?21600:7200);});   // نفس التنبيه مايتبعتش تاني قبل ساعتين (٦ للسكون)
  alertMail_('🚨 '+fresh.length+' تنبيه تشغيل — ريد روسترز',fresh.map(function(a){return '• '+a.msg;}).join('\n')+'\n\nافتح الداشبورد للتفاصيل.');}catch(e){}}
function setupAlerts(){ScriptApp.getProjectTriggers().forEach(function(t){if(t.getHandlerFunction()==='alertsTick')ScriptApp.deleteTrigger(t);});ScriptApp.newTrigger('alertsTick').timeBased().everyMinutes(10).create();alertsTick();}
function backupRun_(){
  var ss=SpreadsheetApp.getActiveSpreadsheet(),it=DriveApp.getFoldersByName('RedRoosters Backups'),dir=it.hasNext()?it.next():DriveApp.createFolder('RedRoosters Backups');
  var cp=DriveApp.getFileById(ss.getId()).makeCopy(ss.getName()+' — backup '+Utilities.formatDate(new Date(),'Africa/Cairo','yyyy-MM-dd HH:mm'),dir);
  var files=[],fi=dir.getFiles();while(fi.hasNext()){var x=fi.next();files.push({f:x,t:x.getDateCreated().getTime()});}
  files.sort(function(a,b){return b.t-a.t;});for(var i=BACKUP_KEEP;i<files.length;i++)files[i].f.setTrashed(true);
  return {name:cp.getName(),url:cp.getUrl(),kept:Math.min(files.length,BACKUP_KEEP)};}
function hasTrig_(fn){try{return ScriptApp.getProjectTriggers().some(function(t){return t.getHandlerFunction()===fn;});}catch(e){return null;}}
function setupBackup(){
  ScriptApp.getProjectTriggers().forEach(function(t){var h=t.getHandlerFunction();if(h==='dailyBackup'||h==='dailyReport'||h==='archiveOld'||h==='alertsTick')ScriptApp.deleteTrigger(t);});
  ScriptApp.newTrigger('dailyBackup').timeBased().everyDays(1).atHour(6).inTimezone('Africa/Cairo').create();
  ScriptApp.newTrigger('dailyReport').timeBased().everyDays(1).atHour(7).inTimezone('Africa/Cairo').create();   // تقرير الإقفال بعد النسخة الاحتياطية
  ScriptApp.newTrigger('archiveOld').timeBased().onMonthDay(1).atHour(8).inTimezone('Africa/Cairo').create();   // أرشفة شهرية (بعد النسخة الاحتياطية والتقرير)
  ScriptApp.newTrigger('alertsTick').timeBased().everyMinutes(10).create();   // تنبيهات التشغيل بالإيميل
  dailyBackup();}
function dailyBackup(){var P=PropertiesService.getScriptProperties();
  try{var i=backupRun_();P.setProperty('LAST_BACKUP',JSON.stringify({ok:true,t:Date.now(),name:i.name,url:i.url,kept:i.kept}));return true;}
  catch(e){var m=String(e&&e.message||e).slice(0,200);P.setProperty('LAST_BACKUP',JSON.stringify({ok:false,t:Date.now(),err:m}));alertMail_('⚠️ فشل النسخ الاحتياطي اليومي','النسخة الاحتياطية فشلت: '+m+'\n\nافتح محرر Apps Script وشغّل setupBackup مرة تانية ووافق على الصلاحيات، أو راجع مساحة Drive.');return false;}}
function lastBackup_(){try{return JSON.parse(PropertiesService.getScriptProperties().getProperty('LAST_BACKUP')||'null');}catch(_){return null;}}

/* ═══ تقرير الإقفال اليومي بالإيميل (اليوم التشغيلي بيبدأ ٦ الصبح بتوقيت القاهرة) ═══ */
function dayStart_(ts){var f=Utilities.formatDate(new Date(ts),'Africa/Cairo','yyyy-MM-dd HH'),d=f.slice(0,10),h=+f.slice(11,13),st=Utilities.parseDate(d+' 06:00','Africa/Cairo','yyyy-MM-dd HH:mm').getTime();return h<6?st-864e5:st;}
function esc_(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function report_(from,to){
  var all=rowsSince_(tk_(),from-864e5).map(tkObj_),cur=all.filter(function(o){var e=eff_(o);return e>=from&&e<to;}),prev=all.filter(function(o){var e=eff_(o);return e>=from-864e5&&e<from&&o.status!=='cancelled';});
  var ok=cur.filter(function(o){return o.status!=='cancelled';}),canc=cur.filter(function(o){return o.status==='cancelled';});
  var sum=function(a,f){return a.reduce(function(s2,o){return s2+(+f(o)||0);},0);};
  var im={},rs={},pm={},tms=[],late=0;
  ok.forEach(function(o){(o.items||[]).forEach(function(i){var n=String(i.n||'').replace(/\s*\(.*\)\s*$/,'').trim();if(n)im[n]=(im[n]||0)+(+i.q||1);});pm[o.payment]=(pm[o.payment]||0)+1;
    if(o.status==='delivered'&&o.type!=='pickup'&&!o.sched){var h={};String(o.history||'').split(';').forEach(function(x){var a=x.split('@');if(a[0]&&a[1]&&!h[a[0]])h[a[0]]=+a[1];});
      if(h['new']&&h['delivered']){var m=(h['delivered']-h['new'])/60000;if(m>=5&&m<=300){tms.push(m);if(m>60)late++;}}}});
  canc.forEach(function(o){var r=o.reason||'بدون سبب';rs[r]=(rs[r]||0)+1;});
  var rat=rows_(sh_('Ratings',['time','orderId','stars','comment'])).filter(function(r){var t=new Date(r[0]).getTime();return t>=from&&t<to;}).map(function(r){return {id:String(r[1]),stars:+r[2]||0,comment:String(r[3]||'')};});
  var unpaid=ok.filter(function(o){return o.payment!=='cash'&&!o.paid;});
  return {from:from,to:to,orders:cur.length,valid:ok.length,sales:sum(ok,function(o){return o.total;}),prevSales:sum(prev,function(o){return o.total;}),delivered:ok.filter(function(o){return o.status==='delivered';}).length,
    cancelled:canc.length,lost:sum(canc,function(o){return o.total;}),discount:sum(ok,function(o){return o.discount;}),aov:ok.length?Math.round(sum(ok,function(o){return o.total;})/ok.length):0,
    avgMin:tms.length?Math.round(tms.reduce(function(a,b){return a+b;},0)/tms.length):null,late:late,
    top:Object.keys(im).sort(function(x,y){return im[y]-im[x];}).slice(0,5).map(function(k){return [k,im[k]];}),
    reasons:Object.keys(rs).sort(function(x,y){return rs[y]-rs[x];}).map(function(k){return [k,rs[k]];}),pay:pm,
    unpaidN:unpaid.length,unpaidAmt:sum(unpaid,function(o){return o.total;}),
    ratingAvg:rat.length?Math.round(rat.reduce(function(a,x){return a+x.stars;},0)/rat.length*10)/10:null,ratingN:rat.length,lowRatings:rat.filter(function(x){return x.stars&&x.stars<=2;})};}
function reportHtml_(r){
  var day=Utilities.formatDate(new Date(r.from+36e5),'Africa/Cairo','yyyy-MM-dd'),money=function(n){return Math.round(n||0).toLocaleString('en-US')+' ج';},
    delta=r.prevSales?(Math.round((r.sales-r.prevSales)/r.prevSales*100)+'٪ عن اليوم اللي قبله'):'—',
    row=function(a,b){return '<tr><td style="padding:6px 10px;border-bottom:1px solid #eee">'+a+'</td><td style="padding:6px 10px;border-bottom:1px solid #eee;font-weight:700;text-align:left">'+b+'</td></tr>';},
    PAYL={cash:'كاش',wallet:'محفظة',instapay:'إنستا باي'};
  var h='<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;max-width:560px;margin:auto;color:#1E1411"><h2 style="background:#D92B2B;color:#fff;margin:0;padding:14px 16px;border-radius:12px 12px 0 0">🐓 تقرير إقفال '+day+'</h2><table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #eee">'
   +row('إجمالي المبيعات',money(r.sales)+' <small style="color:#6B6B6B">('+delta+')</small>')+row('الطلبات السارية / الكل',r.valid+' / '+r.orders)+row('متوسط قيمة الطلب',money(r.aov))+row('تم التسليم',r.delivered)
   +row('ملغي',r.cancelled+(r.cancelled?' — قيمتهم '+money(r.lost):''))+row('الخصومات',money(r.discount))+row('متوسط وقت التوصيل',r.avgMin==null?'—':r.avgMin+' دقيقة'+(r.late?' ('+r.late+' طلب عدّى ٦٠ دقيقة)':''))
   +row('طرق الدفع',Object.keys(r.pay).map(function(k){return (PAYL[k]||esc_(k))+' '+r.pay[k];}).join(' · ')||'—')
   +(r.unpaidN?row('⚠️ تحويلات لسه ماتأكدتش',r.unpaidN+' طلب — '+money(r.unpaidAmt)):'')
   +row('التقييم',r.ratingN?r.ratingAvg+' / 5 ('+r.ratingN+' تقييم)':'—')+'</table>';
  if(r.top.length)h+='<h3>🍗 أكتر الأصناف</h3><table style="width:100%;border-collapse:collapse">'+r.top.map(function(x){return row(esc_(x[0]),x[1]);}).join('')+'</table>';
  if(r.reasons.length)h+='<h3>❌ أسباب الإلغاء</h3><table style="width:100%;border-collapse:collapse">'+r.reasons.map(function(x){return row(esc_(x[0]),x[1]);}).join('')+'</table>';
  if(r.lowRatings.length)h+='<h3>⭐ تقييمات ضعيفة (محتاجة متابعة)</h3>'+r.lowRatings.map(function(x){return '<div style="padding:6px 0;border-top:1px dashed #ddd"><b dir="ltr">#'+esc_(x.id)+'</b> '+x.stars+'★ '+esc_(x.comment)+'</div>';}).join('');
  return h+'</div>';}
function sendReport_(r){var to=PropertiesService.getScriptProperties().getProperty('REPORT_EMAIL')||PropertiesService.getScriptProperties().getProperty('ALERT_EMAIL')||Session.getEffectiveUser().getEmail();
  if(!to)throw new Error('no email');MailApp.sendEmail({to:to,subject:'[Red Roosters] تقرير الإقفال — مبيعات '+Math.round(r.sales).toLocaleString('en-US')+' ج / '+r.valid+' طلب',htmlBody:reportHtml_(r)});return to;}
function dailyReport(){var P=PropertiesService.getScriptProperties();try{var to=dayStart_(Date.now()),r=report_(dayStart_(to-72e5),to);sendReport_(r);P.setProperty('LAST_REPORT',JSON.stringify({ok:true,t:Date.now(),sales:r.sales,orders:r.valid}));}
  catch(e){P.setProperty('LAST_REPORT',JSON.stringify({ok:false,t:Date.now(),err:String(e&&e.message||e).slice(0,200)}));}
  try{var ph_=pushHealth_();if(ph_.configured&&ph_.fails24>0)alertMail_('ℹ️ إشعارات العملاء: '+ph_.fails24+' محاولة فشلت في آخر ٢٤ ساعة','آخر خطأ: '+(ph_.last&&!ph_.last.ok?(ph_.last.code+' — '+ph_.last.msg):'—')+'\n\nافتح الداشبورد ▸ الإعدادات ▸ حالة الإشعارات.');}catch(_){}}