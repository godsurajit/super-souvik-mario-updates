(async function () {
  const verBadge = document.getElementById("versionBadge");
  const dlBtn = document.getElementById("downloadBtn");
  const notesEl = document.getElementById("releaseNotes");
  try {
    const res = await fetch("manifest.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const m = await res.json();
    verBadge.textContent = `v${m.versionName} (code ${m.versionCode})`;
    document.getElementById("pkgName").textContent = m.packageName;
    document.getElementById("channelName").textContent = m.channel;
    document.getElementById("pubDate").textContent = m.publishedAt || "—";
    document.getElementById("fileSize").textContent = m.fileSizeBytes
      ? `${(m.fileSizeBytes / (1024 * 1024)).toFixed(2)} MB`
      : "—";
    document.getElementById("sha256").textContent = m.sha256 || "—";
    dlBtn.href = m.apkUrl || "#";
    notesEl.innerHTML = "";
    (m.releaseNotes || []).forEach((n) => {
      const li = document.createElement("li");
      li.textContent = n;
      notesEl.appendChild(li);
    });
  } catch (err) {
    verBadge.textContent = "Manifest unavailable";
    notesEl.innerHTML = "<li>Publish a release using tools/update-publisher/publish-update.ps1.</li>";
  }
})();
