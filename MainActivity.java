package com.redroosters.driver;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(RRBatteryPlugin.class);   // لازم قبل super.onCreate
        super.onCreate(savedInstanceState);
    }
}
