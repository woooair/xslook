// ====================
// Cookie Consent (FIXED CLICK ISSUE)
// ====================
function addStyle(css) {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
}

addStyle(`
.cookie-bar{position:fixed;bottom:0;left:0;right:0;background:#2c3e50;color:#fff;padding:15px 25px;z-index:99999;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:15px;font-family:Arial,sans-serif;font-size:14px;line-height:1.5}
.cookie-bar p{margin:0;flex:1}
.cookie-bar a{color:#fff;text-decoration:underline;font-weight:500}
.cookie-actions{display:flex;gap:10px}
.cookie-btn{background:#e74c3c;color:#fff;border:0;padding:8px 18px;border-radius:4px;cursor:pointer;font-weight:600}
.cookie-btn.deny{background:#7f8c8d}
@media(max-width:768px){.cookie-bar{flex-direction:column;text-align:center;padding:20px}}
`);

function renderCookieBar() {
    const div = document.createElement('div');
    div.className = 'cookie-bar';
    div.id = 'cookieBar';
    div.innerHTML = `
        <p>
            This website uses cookies to improve your experience and display personalized ads (Google AdSense). 
            By continuing, you agree to our 
            <a href="/cookie-policy.html" target="_blank" rel="noopener">Cookie Policy</a> and 
            <a href="/privacy-policy.html" target="_blank" rel="noopener">Privacy Policy</a>.
        </p>
        <div class="cookie-actions">
            <button class="cookie-btn deny" id="declineBtn">Decline</button>
            <button class="cookie-btn accept" id="acceptBtn">Accept</button>
        </div>
    `;
    document.body.appendChild(div);
}

function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
    document.getElementById('cookieBar').style.display = 'none';
    loadAdSense();
}

function declineCookies() {
    localStorage.setItem('cookiesAccepted', 'false');
    document.getElementById('cookieBar').style.display = 'none';
}

function loadAdSense() {
    try {
        (adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {}
}

window.addEventListener('DOMContentLoaded', function() {
    renderCookieBar();

    document.getElementById('acceptBtn').addEventListener('click', acceptCookies);
    document.getElementById('declineBtn').addEventListener('click', declineCookies);

    let c = localStorage.getItem('cookiesAccepted');
    if (c === 'true') {
        document.getElementById('cookieBar').style.display = 'none';
        loadAdSense();
    }
    if (c === 'false') {
        document.getElementById('cookieBar').style.display = 'none';
    }
});