package de.dino.silvesterspiele;
import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.util.*;

/** Holt neue Spieldateien. version.txt: erste Zeile Stand, danach je Zeile "sha1 pfad". */
public class Updater {
  public interface Source { InputStream open(String path) throws IOException; }

  public static byte[] read(InputStream in) throws IOException {
    try {
      ByteArrayOutputStream out = new ByteArrayOutputStream();
      byte[] b = new byte[16384];
      for (int n; (n = in.read(b)) > 0; ) out.write(b, 0, n);
      return out.toByteArray();
    } finally { in.close(); }
  }
  public static int version(String list) {
    try { return Integer.parseInt(list.split("\n")[0].trim()); } catch (Exception e) { return 0; }
  }
  private static Map<String, String> files(String list) {
    Map<String, String> m = new LinkedHashMap<String, String>();
    String[] l = list.split("\n");
    for (int i = 1; i < l.length; i++) {
      int s = l[i].indexOf(' ');
      if (s > 0) m.put(l[i].substring(s + 1).trim(), l[i].substring(0, s));
    }
    return m;
  }
  private static String sha(byte[] data) throws Exception {
    StringBuilder s = new StringBuilder();
    for (byte b : MessageDigest.getInstance("SHA-1").digest(data)) s.append(String.format("%02x", b & 255));
    return s.toString();
  }
  private static byte[] load(String url) throws IOException {
    URLConnection c = new URL(url).openConnection();
    c.setConnectTimeout(10000);
    c.setReadTimeout(20000);
    c.setUseCaches(false);
    return read(c.getInputStream());
  }
  public static void delete(File f) {
    File[] l = f.listFiles();
    if (l != null) for (File x : l) delete(x);
    f.delete();
  }
  private static void write(File f, byte[] data) throws IOException {
    f.getParentFile().mkdirs();
    OutputStream o = new FileOutputStream(f);
    try { o.write(data); } finally { o.close(); }
  }
  /** Baut den neuen Stand in tmp auf. Gibt den neuen Stand zurueck oder 0, wenn alles aktuell ist. */
  public static int update(String base, String currentList, Source current, File tmp) throws Exception {
    byte[] raw = load(base + "version.txt");
    String list = new String(raw, "UTF-8");
    int v = version(list);
    if (v <= version(currentList)) return 0;
    delete(tmp);
    Map<String, String> old = files(currentList);
    for (Map.Entry<String, String> e : files(list).entrySet()) {
      String p = e.getKey();
      if (p.contains("..") || p.startsWith("/")) throw new IOException("Pfad");
      byte[] data = null;
      if (e.getValue().equals(old.get(p))) {
        try { data = read(current.open(p)); } catch (IOException x) { data = null; }
      }
      if (data == null || !sha(data).equals(e.getValue()))
        data = load(base + URLEncoder.encode(p, "UTF-8").replace("+", "%20").replace("%2F", "/"));
      if (!sha(data).equals(e.getValue())) throw new IOException("Datei unvollstaendig: " + p);
      write(new File(tmp, p), data);
    }
    write(new File(tmp, "version.txt"), raw);
    return v;
  }
}
