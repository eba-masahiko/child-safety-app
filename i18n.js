// simple i18n loader for this prototype
window.i18n = {
  data: {},
  lang: 'ja',
  async load(lang){
    try {
      const res = await fetch('/locales/' + lang + '.json');
      this.data = await res.json();
      this.lang = lang;
      if(window.renderApp) window.renderApp();
    } catch(e){
      console.error('i18n load failed', e);
    }
  },
  t(key){
    return this.data[key] || key;
  }
};
// load default
(async ()=>{ await window.i18n.load('ja'); })();
