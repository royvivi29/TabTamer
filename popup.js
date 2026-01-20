document.addEventListener("DOMContentLoaded", () => {
  const tabCountEl = document.getElementById("tabCount");
  const tabLimitEl = document.getElementById("tabLimit");
  const warningEl = document.getElementById("warning");
  const domainListEl = document.getElementById("domainList");

  chrome.storage.sync.get(["tabLimit"], ({ tabLimit }) => {
    if (tabLimit) tabLimitEl.value = tabLimit;
  });

  tabLimitEl.addEventListener("change", () => {
    const value = Number(tabLimitEl.value);
    if (value > 0) chrome.storage.sync.set({ tabLimit: value });
  });

  chrome.tabs.query({}, (tabs) => {
    const count = tabs.length;
    tabCountEl.textContent = `You have ${count} tabs open`;

    chrome.storage.sync.get(["tabLimit"], ({ tabLimit }) => {
      warningEl.textContent =
        tabLimit && count > tabLimit
          ? "Too many tabs. Calm down."
          : "";
    });

    renderDomains(tabs);
  });

  function renderDomains(tabs) {
    const domainMap = {};
    domainListEl.innerHTML = "";

    tabs.forEach((tab) => {
      try {
        const domain = new URL(tab.url).hostname;
        domainMap[domain] ??= [];
        domainMap[domain].push(tab.id);
      } catch {}
    });

    Object.entries(domainMap).forEach(([domain, ids]) => {
      const row = document.createElement("div");
      row.className = "domain-row";

      const text = document.createElement("span");
      text.textContent = `${domain} (${ids.length})`;

      const btn = document.createElement("button");
      btn.textContent = "Close";
      btn.onclick = () => chrome.tabs.remove(ids);

      row.append(text, btn);
      domainListEl.appendChild(row);
    });
  }
});
