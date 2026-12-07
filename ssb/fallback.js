// Shown only when iOS did NOT hand the link to SideStoreBridge
// (app not installed, or universal links got switched off for this site).
(function () {
  var params = new URLSearchParams(location.search);
  var target = params.get("url") || "";
  var kind = location.pathname.indexOf("/ssb/source") === 0 ? "source" : "install";
  var scheme = "sidestore://" + kind + "?url=" + encodeURIComponent(target);

  document.getElementById("target").textContent = target || "(no url given)";
  document.getElementById("open").href = scheme;
  document.getElementById("direct").href = target || "#";
})();
