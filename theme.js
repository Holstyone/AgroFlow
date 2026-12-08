(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const icons = {
    dark: 'M12 3c.39 0 .77.03 1.14.08a8 8 0 0 0 7.78 7.78c.05.37.08.75.08 1.14a9 9 0 1 1-9-9Z',
    light: 'M6.76 4.84 4.96 3.05 3.55 4.46l1.79 1.79 1.42-1.41ZM1 13h3v-2H1v2Zm10-9h2V1h-2v3Zm9.45.46-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79ZM17.24 19.16l1.8 1.79 1.41-1.41-1.79-1.79-1.42 1.41ZM20 11v2h3v-2h-3Zm-8-5a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm-1 17h2v-3h-2v3Zm-7.45-3.46 1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8Z'
  };
  const scopes = {
    site: { key: 'agroflow.site-theme', attribute: 'siteTheme', label: 'strony' },
    app: { key: 'agroflow.app-theme', attribute: 'appTheme', label: 'podglądu aplikacji' }
  };

  function savedTheme(key) {
    try {
      const value = localStorage.getItem(key);
      if (value === 'dark' || value === 'light') return value;
    } catch {
      // Storage may be disabled or unavailable when the page is opened as a local file.
    }
    return null;
  }

  function applyTheme(scope, theme) {
    const config = scopes[scope];
    root.dataset[config.attribute] = theme;
    if (scope === 'site') {
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101713' : '#f7f8f4');
    }
    const button = document.querySelector('[data-theme-toggle="' + scope + '"]');
    if (!button) return;
    const next = theme === 'dark' ? 'light' : 'dark';
    const label = next === 'light' ? 'Jasny motyw' : 'Ciemny motyw';
    button.setAttribute('aria-label', 'Włącz ' + label.toLowerCase() + ' ' + config.label);
    button.title = button.getAttribute('aria-label');
    button.innerHTML = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="' +
      icons[next] + '"/></svg>' + (scope === 'site' ? '<span>' + label + '</span>' : '');
  }

  const preferences = Object.fromEntries(Object.entries(scopes).map(([scope, config]) => [scope, savedTheme(config.key)]));
  function refreshThemes() {
    Object.keys(scopes).forEach(scope => applyTheme(scope, preferences[scope] || (systemTheme.matches ? 'dark' : 'light')));
  }

  refreshThemes();
  document.addEventListener('DOMContentLoaded', refreshThemes);
  systemTheme.addEventListener('change', refreshThemes);
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-theme-toggle]');
    if (!button) return;
    const scope = button.dataset.themeToggle;
    const config = scopes[scope];
    const theme = root.dataset[config.attribute] === 'dark' ? 'light' : 'dark';
    preferences[scope] = theme;
    applyTheme(scope, theme);
    try {
      localStorage.setItem(config.key, theme);
    } catch {
      // The choice still applies while the page is open.
    }
  });
})();
