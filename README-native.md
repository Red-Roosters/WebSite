# زرار «بدون قيود البطارية» داخل تطبيق الطيار (بلجن RRBattery)

الميزة دي محتاجة تعديل بسيط في مشروع الأندرويد وإعادة بناء التطبيق. التعديل في الواجهة (`driver.html`) جاهز ولو البلجن مش متركّب بيرجع للخطوات اليدوية تلقائي.

## الخطوات
1. انسخ `RRBatteryPlugin.java` إلى:
   `android/app/src/main/java/com/redroosters/driver/`
2. **MainActivity.java** في نفس المجلد:
   - لو الملف الحالي فاضي (مفيش فيه غير `extends BridgeActivity`) استبدله بالملف المرفق.
   - لو فيه تسجيلات تانية، ضيف السطر ده بس **قبل** `super.onCreate(...)`:
     `registerPlugin(RRBatteryPlugin.class);`
3. ضيف في `android/app/src/main/AndroidManifest.xml` (برّه `<application>` جنب باقي الصلاحيات):
   `<uses-permission android:name="android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS" />`
4. حط `driver.html` الجديد في `www/` ثم:
   ```
   npx cap sync android
   cd android && ./gradlew assembleRelease     # أو assembleDebug للتجربة
   ```
5. ثبّت النسخة الجديدة (امسح القديمة لو التوقيع مختلف).

## بعد التثبيت
افتح «جهّز الموبايل» ▸ خطوة 2: لازم تلاقي حالة البطارية، ودوس «اسمح الآن (بدون قيود)» تظهر نافذة النظام. زرار «التشغيل التلقائي» بيفتح صفحة الشركة المصنّعة (شاومي/أوبو/فيفو/هواوي/سامسونج/تكنو).

## ملاحظات
- صلاحية `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` مقيّدة في Google Play، لكن مفيش مشكلة مع التثبيت المباشر (APK) اللي بتستخدمه.
- أسماء صفحات «التشغيل التلقائي» بتختلف حسب الشركة وإصدار النظام. لو موبايل معيّن مافتحش الصفحة الصح بيفتح صفحة التطبيق في الإعدادات، وابعتلي اسم الموبايل وأضيفه للقايمة.
