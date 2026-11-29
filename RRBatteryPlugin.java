package com.redroosters.driver;

import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * RRBattery — بلجن بسيط لتطبيق الطيار:
 *  isIgnoring()    → هل التطبيق مستثنى من تحسين البطارية؟ (+ اسم الشركة المصنّعة)
 *  request()       → بيفتح نافذة النظام «السماح بالتشغيل في الخلفية بدون قيود»
 *  openAutostart() → بيحاول يفتح صفحة «التشغيل التلقائي» حسب نوع الموبايل (شاومي/أوبو/فيفو/هواوي/سامسونج...)
 */
@CapacitorPlugin(name = "RRBattery")
public class RRBatteryPlugin extends Plugin {

    private boolean ignoring() {
        if (Build.VERSION.SDK_INT < 23) return true;
        PowerManager pm = (PowerManager) getContext().getSystemService(Context.POWER_SERVICE);
        return pm != null && pm.isIgnoringBatteryOptimizations(getContext().getPackageName());
    }

    @PluginMethod
    public void isIgnoring(PluginCall call) {
        JSObject r = new JSObject();
        r.put("ignoring", ignoring());
        r.put("manufacturer", Build.MANUFACTURER == null ? "" : Build.MANUFACTURER.toLowerCase());
        r.put("sdk", Build.VERSION.SDK_INT);
        call.resolve(r);
    }

    @PluginMethod
    public void request(PluginCall call) {
        if (ignoring()) { call.resolve(); return; }
        Context c = getContext();
        try {
            Intent i = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS,
                    Uri.parse("package:" + c.getPackageName()));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            c.startActivity(i);
            call.resolve();
        } catch (Exception e) {
            try { // بديل: قايمة التطبيقات المستثناة من تحسين البطارية
                Intent i = new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS);
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                c.startActivity(i);
                call.resolve();
            } catch (Exception e2) {
                call.reject("unavailable");
            }
        }
    }

    // صفحات «التشغيل التلقائي» المعروفة (بتختلف حسب الشركة وإصدار النظام — بنجرّب واحدة واحدة)
    private static final String[][] AUTOSTART = {
            {"com.miui.securitycenter", "com.miui.permcenter.autostart.AutoStartManagementActivity"},
            {"com.coloros.safecenter", "com.coloros.safecenter.permission.startup.StartupAppListActivity"},
            {"com.coloros.safecenter", "com.coloros.safecenter.startupapp.StartupAppListActivity"},
            {"com.oppo.safe", "com.oppo.safe.permission.startup.StartupAppListActivity"},
            {"com.vivo.permissionmanager", "com.vivo.permissionmanager.activity.BgStartUpManagerActivity"},
            {"com.iqoo.secure", "com.iqoo.secure.ui.phoneoptimize.AddWhiteListActivity"},
            {"com.huawei.systemmanager", "com.huawei.systemmanager.startupmgr.ui.StartupNormalAppListActivity"},
            {"com.huawei.systemmanager", "com.huawei.systemmanager.optimize.process.ProtectActivity"},
            {"com.samsung.android.lool", "com.samsung.android.sm.ui.battery.BatteryActivity"},
            {"com.transsion.phonemaster", "com.cyin.himgr.autostart.AutoStartActivity"},
            {"com.letv.android.letvsafe", "com.letv.android.letvsafe.AutobootManageActivity"},
            {"com.asus.mobilemanager", "com.asus.mobilemanager.powersaver.PowerSaverSettings"}
    };

    @PluginMethod
    public void openAutostart(PluginCall call) {
        Context c = getContext();
        for (String[] a : AUTOSTART) {
            try {
                Intent i = new Intent();
                i.setComponent(new ComponentName(a[0], a[1]));
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                c.startActivity(i);   // لو الصفحة مش موجودة بيرمي Exception فنكمّل للي بعدها
                call.resolve();
                return;
            } catch (Exception ignored) { }
        }
        try { // مفيش صفحة معروفة: نفتح صفحة التطبيق في الإعدادات
            Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                    Uri.parse("package:" + c.getPackageName()));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            c.startActivity(i);
            call.resolve();
        } catch (Exception e) {
            call.reject("unavailable");
        }
    }
}
