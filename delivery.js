(() => {
  const day = 86400000;
  const sastOffset = 2 * 3600000;
  const format = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Johannesburg", weekday: "short", day: "numeric", month: "long"
  });
  let timer;
  function refresh() {
    const now = Date.now();
    const tomorrow = format.format(now + day);
    document.querySelectorAll("[data-next-day]").forEach(element => {
      element.textContent = tomorrow;
    });
    clearTimeout(timer);
    timer = setTimeout(refresh, day - ((now + sastOffset) % day));
  }
  refresh();
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });
})();
