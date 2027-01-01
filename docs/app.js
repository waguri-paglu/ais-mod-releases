(() => {
  const REPO = "waguri-paglu/ais-mod-releases";
  const API_URL = `https://api.github.com/repos/${REPO}/releases/latest`;
  const FALLBACK_PAGE = `https://github.com/${REPO}/releases/latest`;

  const formatBytes = (bytes) => {
    if (!bytes || bytes <= 0) return "";
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  const extractSha = (assetDigest, body) => {
    if (typeof assetDigest === "string") {
      const clean = assetDigest.trim().replace(/^sha256:/i, "");
      if (/^[a-fA-F0-9]{64}$/.test(clean)) return clean.toLowerCase();
    }
    if (typeof body === "string") {
      const m = body.match(/sha-?256[^a-fA-F0-9]{0,20}([a-fA-F0-9]{64})/i);
      if (m) return m[1].toLowerCase();
    }
    return "";
  };

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  const bindCopy = () => {
    const btn = document.getElementById("copy-sha");
    const shaEl = document.getElementById("sha-value");
    if (!btn || !shaEl) return;
    btn.addEventListener("click", async () => {
      const val = shaEl.textContent.trim();
      if (!val || val.includes("Check releases")) return;
      try {
        await navigator.clipboard.writeText(val);
        btn.textContent = "Copied";
        setTimeout(() => { btn.textContent = "Copy"; }, 1800);
      } catch {
        btn.textContent = "Select";
      }
    });
  };

  const loadLatestRelease = async () => {
    try {
      const res = await fetch(API_URL, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rel = await res.json();
      if (!rel || rel.draft) return;

      const apk = Array.isArray(rel.assets)
        ? rel.assets.find((a) => a && typeof a.name === "string" && a.name.toLowerCase().endsWith(".apk"))
        : null;

      const tag = rel.tag_name || "Latest";
      const dateStr = (rel.published_at || "").slice(0, 10);
      const sizeStr = apk ? formatBytes(apk.size) : "";
      const sha = extractSha(apk && apk.digest, rel.body);
      const dlUrl = (apk && apk.browser_download_url) || rel.html_url || FALLBACK_PAGE;

      setText("latest-pill", `Latest: ${tag}`);
      setText("release-title", rel.name || `AIS Mod ${tag}`);
      setText("release-meta", [tag, sizeStr, dateStr].filter(Boolean).join(" • "));
      setText("apk-name", apk ? apk.name : "Latest APK");
      setText("release-notes", (rel.body || "See full changelog on GitHub Releases.").trim());

      const primary = document.getElementById("download-primary");
      const cardBtn = document.getElementById("download-card");
      if (primary) primary.href = dlUrl;
      if (cardBtn) cardBtn.href = dlUrl;

      const shaWrap = document.getElementById("sha-box");
      if (sha) {
        setText("sha-value", sha);
        if (shaWrap) shaWrap.style.display = "flex";
      }
    } catch {
      // Keep pre-rendered fallback release details intact if GitHub API is rate-limited.
    }
  };

  bindCopy();
  loadLatestRelease();
})();
