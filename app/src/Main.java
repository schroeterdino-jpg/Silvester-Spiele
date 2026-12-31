package de.dino.silvesterspiele;
import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.speech.RecognizerIntent;
import java.util.ArrayList;
import org.json.JSONArray;
import android.webkit.*;
import java.io.*;
public class Main extends Activity {
  private static final String BASE = "https://raw.githubusercontent.com/schroeterdino-jpg/silvester-spiele/main/web/";
  private volatile boolean busy;
  private WebView w;
  private ValueCallback<Uri[]> pick;
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(128);
    w = new WebView(this);
    w.getSettings().setJavaScriptEnabled(true);
    w.getSettings().setTextZoom(100);
    w.getSettings().setDomStorageEnabled(true);
    w.getSettings().setMediaPlaybackRequiresUserGesture(false);
    w.getSettings().setAllowFileAccess(true);
    w.setWebViewClient(new WebViewClient());
    w.addJavascriptInterface(new Bridge(), "Upd");
    w.setWebChromeClient(new WebChromeClient() {
      public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (pick != null) pick.onReceiveValue(null);
        pick = cb;
        try { startActivityForResult(p.createIntent(), 1); }
        catch (Exception e) { pick = null; return false; }
        return true;
      }
    });
    w.setBackgroundColor(0xFF160B3D);
    w.loadUrl(home());
    setContentView(w);
  }
  private File dir() { return new File(getFilesDir(), "web"); }
  private String text(InputStream in) throws IOException { return new String(Updater.read(in), "UTF-8"); }
  /** Heruntergeladener Stand gilt nur, wenn er neuer ist als der in der App. */
  private boolean downloaded() {
    try {
      return Updater.version(text(new FileInputStream(new File(dir(), "version.txt"))))
          > Updater.version(text(getAssets().open("version.txt")));
    } catch (IOException e) { return false; }
  }
  private String home() {
    return downloaded() ? "file://" + new File(dir(), "index.html").getAbsolutePath() : "file:///android_asset/index.html";
  }
  private Updater.Source source() {
    final boolean d = downloaded();
    return new Updater.Source() {
      public InputStream open(String p) throws IOException {
        return d ? new FileInputStream(new File(dir(), p)) : getAssets().open(p);
      }
    };
  }
  private void status(final String msg) {
    runOnUiThread(new Runnable() {
      public void run() { w.evaluateJavascript("window.upd&&upd('" + msg + "')", null); }
    });
  }
  private class Bridge {
    @JavascriptInterface public int version() {
      try { return Updater.version(text(source().open("version.txt"))); } catch (IOException e) { return 0; }
    }
    @JavascriptInterface public void listen(final String prompt) {
      runOnUiThread(new Runnable() {
        public void run() {
          Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
          i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
          i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "de-DE");
          i.putExtra(RecognizerIntent.EXTRA_PROMPT, prompt);
          i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
          try { startActivityForResult(i, 2); }
          catch (Exception e) {
            android.widget.Toast.makeText(Main.this, "Keine Spracheingabe auf diesem Handy", android.widget.Toast.LENGTH_LONG).show();
          }
        }
      });
    }
    @JavascriptInterface public void check() {
      if (busy) return;
      busy = true;
      new Thread() {
        public void run() {
          try {
            Updater.Source s = source();
            File tmp = new File(getFilesDir(), "tmp");
            int v = Updater.update(BASE, text(s.open("version.txt")), s, tmp);
            if (v == 0) status("Alles aktuell");
            else {
              Updater.delete(dir());
              if (!tmp.renameTo(dir())) throw new IOException("Speichern");
              runOnUiThread(new Runnable() { public void run() { w.loadUrl(home()); } });
            }
          } catch (Exception e) {
            status("Update ging nicht. Ist Internet an?");
          }
          busy = false;
        }
      }.start();
    }
  }
  protected void onActivityResult(int req, int res, Intent d) {
    if (req == 2) {
      ArrayList<String> l = d == null ? null : d.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
      if (res == RESULT_OK && l != null)
        w.evaluateJavascript("window.heard&&heard(" + new JSONArray(l).toString() + ")", null);
      return;
    }
    if (req != 1 || pick == null) return;
    Uri[] r = WebChromeClient.FileChooserParams.parseResult(res, d);
    if (res == RESULT_OK && d != null && d.getClipData() != null) {
      ClipData c = d.getClipData();
      r = new Uri[c.getItemCount()];
      for (int i = 0; i < r.length; i++) r[i] = c.getItemAt(i).getUri();
    }
    pick.onReceiveValue(r);
    pick = null;
  }
  public void onWindowFocusChanged(boolean f) {
    super.onWindowFocusChanged(f);
    if (f) getWindow().getDecorView().setSystemUiVisibility(5894);
  }
  public void onBackPressed() {
    w.evaluateJavascript("typeof back=='function'&&back()", new ValueCallback<String>() {
      public void onReceiveValue(String r) {
        if ("true".equals(r)) return;
        if (home().equals(w.getUrl())) finish(); else w.loadUrl(home());
      }
    });
  }
  protected void onPause() { super.onPause(); w.onPause(); }
  protected void onResume() { super.onResume(); w.onResume(); }
  protected void onDestroy() { w.destroy(); super.onDestroy(); }
}
