/* أيقونات SVG خطية — دوال مساعدة لبناء أيقونات متناسقة */
(function () {
  'use strict';

  var PATHS = {
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
    brain: '<path d="M12 4.6a3 3 0 0 0-5.4-1.1A3 3 0 0 0 4 9a3.2 3.2 0 0 0 .6 5.4A3.4 3.4 0 0 0 9 19.6c1.2 0 2.3-.5 3-1.4"/><path d="M12 4.6a3 3 0 0 1 5.4-1.1A3 3 0 0 1 20 9a3.2 3.2 0 0 1-.6 5.4A3.4 3.4 0 0 1 15 19.6c-1.2 0-2.3-.5-3-1.4"/><path d="M12 4.6v13.6"/><path d="M7.5 9.5h2M14.5 9.5h2M8 14.5h2M14 14.5h2"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v6.2l-5.2 8.9A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.9L14 9.2V3"/><path d="M7.5 15h9"/>',
    bone: '<path d="M17 10c.7-.7 1.7 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .8.7 1.8 0 2.5l-7 7c-.7.7-1.7 0-2.5 0a2.5 2.5 0 0 0 0 5c.3 0 .5.2.5.5a2.5 2.5 0 1 0 5 0c0-.8-.7-1.8 0-2.5z"/>',
    lungs: '<path d="M12 3v9"/><path d="M9 8.5C6.3 8 4 10.2 4 13.2V17a2.2 2.2 0 0 0 2.2 2.2c1.5 0 2.8-1.1 2.8-2.8z"/><path d="M15 8.5c2.7-.5 5 1.7 5 4.7V17a2.2 2.2 0 0 1-2.2 2.2c-1.5 0-2.8-1.1-2.8-2.8z"/>',
    stomach: '<path d="M9 3v4.5A5.5 5.5 0 0 0 14.5 13h.7a4.3 4.3 0 0 1 0 8.6h-.9A6.3 6.3 0 0 1 8 15.3V13"/><path d="M9 3h4"/>',
    droplet: '<path d="M12 2.8s6.5 7 6.5 11.2a6.5 6.5 0 0 1-13 0C5.5 9.8 12 2.8 12 2.8z"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    shield: '<path d="M12 3l8 3v5.5c0 4.8-3.3 7.9-8 9.5-4.7-1.6-8-4.7-8-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
    ear: '<path d="M6 9a6 6 0 1 1 12 0c0 2.5-1.5 4-3 5.2-1.2 1-1.8 1.9-1.8 3.3A2.5 2.5 0 0 1 8 18"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.3-.8 2-1.6 2.7"/>',
    cause: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4.5M12 16h.01"/>',
    symptom: '<path d="M3 12h4l2.5-7 5 14 2.5-7h4"/>',
    diagnosis: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/><path d="M8.5 11h5M11 8.5v5"/>',
    bio: '<path d="M9 3h6"/><path d="M10 3v6.2l-5.2 8.9A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.9L14 9.2V3"/><circle cx="10.5" cy="16.5" r="1"/><circle cx="14" cy="18" r=".8"/>',
    modern: '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M9 12h6"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-5.5 15-12 15-1 0-2 0-3-1z"/><path d="M5 19c3-5 7-9 11-11"/>',
    prevention: '<path d="M12 3l8 3v5.5c0 4.8-3.3 7.9-8 9.5-4.7-1.6-8-4.7-8-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
    advice: '<path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/><path d="M10 19h4M10.5 21.5h3"/>',
    warning: '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.5h.01"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    starFill: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor"/>',
    print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="9" rx="2"/><path d="M6 15h12v6H6z"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.2 10.8l6.6-3.6M8.2 13.2l6.6 3.6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    male: '<circle cx="10" cy="14" r="5"/><path d="M14 10l6-6M14 4h6v6"/>',
    female: '<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>',
    both: '<circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4"/>',
    cube: '<path d="M12 2.5l8.5 4.7v9.6L12 21.5l-8.5-4.7V7.2z"/><path d="M12 21.5V12"/><path d="M3.5 7.2L12 12l8.5-4.8"/>',
    rotate: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.5h-4.5"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    download: '<path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 21h16"/>',
    android: '<rect x="6" y="9" width="12" height="11" rx="2.5"/><path d="M8.5 9a3.5 3.5 0 0 1 7 0"/><path d="M8 5.5l1.3 1.6M16 5.5l-1.3 1.6"/><circle cx="10" cy="13" r=".6"/><circle cx="14" cy="13" r=".6"/><path d="M3 13v3M21 13v3"/>'
  };

  window.icon = function (name, size) {
    var p = PATHS[name] || PATHS.info;
    var s = size || 24;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  };
})();
