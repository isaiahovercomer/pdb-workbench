/* Interface language selection, independent of book and user content. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PdbLanguage = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  function detect(languages, language) {
    const list = Array.isArray(languages) && languages.length ? languages : [language];
    return list.some(value => typeof value === 'string' && /^zh(?:-|$)/i.test(value)) ? 'zh' : 'en';
  }
  function resolve(saved, languages, language) {
    return saved === 'zh' || saved === 'en' ? saved : detect(languages, language);
  }
  return { detect, resolve };
});
