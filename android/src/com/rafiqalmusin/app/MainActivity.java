package com.rafiqalmusin.app;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Window;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
  private static final String START_URL = "file:///android_asset/www/index.html";
  private WebView web;

  public class NativeBridge {
    @JavascriptInterface
    public boolean isApp() {
      return true;
    }

    @JavascriptInterface
    public String version() {
      return "2.3.0";
    }
  }

  private void openExternal(String url) {
    try {
      startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
    } catch (Exception ignored) {
    }
  }

  @Override
  protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);

    Window window = getWindow();
    window.setStatusBarColor(Color.parseColor("#0c7c6b"));
    window.setNavigationBarColor(Color.parseColor("#0c7c6b"));

    web = new WebView(this);
    web.setBackgroundColor(Color.parseColor("#f3f6f4"));

    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setDatabaseEnabled(true);
    s.setAllowFileAccess(true);
    s.setAllowContentAccess(true);
    if (Build.VERSION.SDK_INT < 30) {
      s.setAllowFileAccessFromFileURLs(true);
      s.setAllowUniversalAccessFromFileURLs(true);
    }
    s.setLoadWithOverviewMode(true);
    s.setUseWideViewPort(true);
    s.setSupportZoom(false);
    s.setBuiltInZoomControls(false);
    s.setDisplayZoomControls(false);
    s.setMediaPlaybackRequiresUserGesture(false);

    web.addJavascriptInterface(new NativeBridge(), "RafiqNative");
    web.setWebChromeClient(new WebChromeClient());

    web.setWebViewClient(new WebViewClient() {
      @Override
      public boolean shouldOverrideUrlLoading(WebView view, String url) {
        if (url == null) return false;
        if (url.startsWith("file:///android_asset/www/")) return false;
        if (url.startsWith("http://") || url.startsWith("https://")) {
          openExternal(url);
          return true;
        }
        return true;
      }

      @Override
      public void onPageFinished(WebView view, String url) {
        if (url != null && url.endsWith("index.html")) {
          view.evaluateJavascript(
              "(function(){var m=document.querySelector('meta[name=\"theme-color\"]');if(m){m.setAttribute('content','#0c7c6b');}})()",
              null);
        }
      }
    });

    web.setDownloadListener(new DownloadListener() {
      @Override
      public void onDownloadStart(String url, String userAgent, String contentDisposition,
          String mimetype, long contentLength) {
        openExternal(url);
      }
    });

    setContentView(web);
    web.loadUrl(START_URL);
  }

  @Override
  public void onBackPressed() {
    if (web != null && web.canGoBack()) {
      web.goBack();
    } else {
      super.onBackPressed();
    }
  }

  @Override
  protected void onDestroy() {
    if (web != null) {
      web.destroy();
      web = null;
    }
    super.onDestroy();
  }
}
