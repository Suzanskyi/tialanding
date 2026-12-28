/* TIA Candles personalisation loader.
   Horoshop body-scripts field contains one line:
   <script src="https://cdn.jsdelivr.net/gh/Suzanskyi/tialanding@main/scirpts/bodyscritps/personalEngrave.js?v=2"></script>
   This loader fetches the current personalEngrave source from GitHub with
   cache bypass, so updates pushed to main appear on the site immediately
   without editing the Horoshop field again. */
(function () {
    var mount = document.currentScript;
    var url = 'https://raw.githubusercontent.com/Suzanskyi/tialanding/main/scirpts/bodyscritps/personalEngrave?t=' + Date.now();
    fetch(url, { cache: 'no-store' })
        .then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.text();
        })
        .then(function (src) {
            var m = src.match(/<script>\n([\s\S]*)\n<\/script>/);
            var html = m ? src.slice(0, m.index) : src;
            html = html.replace(/^\s*<!--[\s\S]*?-->/, '').trim();
            if (mount && mount.parentNode) {
                mount.insertAdjacentHTML('afterend', html);
            } else if (document.body) {
                document.body.insertAdjacentHTML('afterbegin', html);
            }
            if (m) {
                var s = document.createElement('script');
                s.textContent = m[1];
                document.body.appendChild(s);
            }
        })
        .catch(function (e) {
            if (window.console) console.warn('TIA personalisation failed to load:', e);
        });
})();
