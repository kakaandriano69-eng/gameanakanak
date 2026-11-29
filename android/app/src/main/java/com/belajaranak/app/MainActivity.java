package com.belajaranak.app;

import android.os.Bundle;
import android.webkit.WebSettings;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebSettings settings = this.bridge.getWebView().getSettings();
            // Izinkan Web Audio API & suara hewan langsung berjalan di Android WebView
            settings.setMediaPlaybackRequiresUserGesture(false);
        }
    }
}
