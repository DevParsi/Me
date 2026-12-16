(function () {
  'use strict';

  var defaults = {"en":{"title":"Arshia Mohebi — DevParsi","name":"Arshia Mohebi","subtitle":"𝐃𝐞𝐯𝐏𝐚𝐫𝐬𝐢 · building things in the open","byline":"Arshia Mohebi","role1":"Developer","role2":"Designer","role3":"Open source enthusiast","navHome":"Home","navAbout":"About","navProjects":"Projects","navBlog":"Blog","navContact":"Contact","navResume":"Resume","github":"GitHub","telegram":"Telegram","instagram":"Instagram","about":"About me","aboutP1":"I am a developer who cares about clean code, accessibility, and shipping things that work.","aboutP2":"I enjoy working in the open, learning from communities, and building tools that help others move faster.","projects":"Projects","p1title":"Pelak","p1desc":"An animated link-in-bio page on Cloudflare Workers. Live social stats, a terminal, a globe, a guestbook, and donations. One config file, Persian and English.","p2title":"RooRast","p2desc":"The platform behind this site. Small web services, KV storage, and Ubuntu servers.","p3title":"Telegram bots","p3desc":"Bots built with the Telegram Bot API. Simple tools that do one job well.","p4title":"Single-page sites","p4desc":"Small one-page sites built with HTML, CSS, and a little JavaScript. Fast, accessible, and easy to host.","p5title":"WordPress sites","p5desc":"Personal sites built with WordPress and a theme I wrote. Now on servers I run on Ubuntu.","p6title":"Go backend tools","p6desc":"Small backend tools and command-line programs in Go. Run on Ubuntu servers and expose APIs where needed.","p1tags":"Cloudflare Workers · JavaScript","p2tags":"Cloudflare Workers · Go","p3tags":"Telegram · JavaScript","p4tags":"HTML · CSS · JavaScript","p5tags":"WordPress · HTML · CSS","p6tags":"Go · APIs","blog":"Blog","blogIntro":"Notes on code, design, and learning in the open.","post1title":"Running Go on an Ubuntu server","post1date":"2026-01-15","post1excerpt":"How I set up a Go service on an Ubuntu server: build, run, and keep it alive.","post2title":"Pelak: a link-in-bio page on Cloudflare Workers","post2date":"2026-02-20","post2excerpt":"What Pelak does: animated link cards, live social stats, a terminal, a globe, a guestbook, and donations, with one config file.","post3title":"Telegram bots and one-page sites","post3date":"2026-03-10","post3excerpt":"Early work: bots with the Telegram Bot API and small one-page sites with HTML, CSS, and JavaScript.","approach":"Approach","approachP":"Start with the user. Keep it simple and accessible. Ship, measure, improve.","skills":"Skills","frontend":"Frontend","frontendList":"HTML · CSS · JavaScript · React · TypeScript · Accessibility","backend":"Backend","backendList":"Node.js · APIs · databases · cloud platforms","contact":"Get in touch","contactP":"Have a project in mind, or just want to say hi? Reach out.","telegramLink":"Telegram","instagramLink":"Instagram","githubLink":"GitHub profile","resume":"Resume","resumeSummaryTitle":"Summary","resumeSummary":"Go developer and frontend designer. Works in the open on Ubuntu servers and Cloudflare Workers. Cares about clean code, accessibility, and shipping things that work.","resumeExperienceTitle":"Experience","exp1":"Go developer — backend tools and services on Ubuntu (2024–present)","exp2":"Designer — UI and accessibility (2022–2024)","resumeEducationTitle":"Education","edu1":"B.Sc. in Computer Science","resumeSkillsTitle":"Skills","resumeSkills":"Go · HTML · CSS · JavaScript · Linux/Ubuntu · Cloudflare Workers","resumeDownload":"Download PDF","heroTitle":"Arshia <em>Mohebi<svg viewBox=\"0 0 200 100\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><ellipse cx=\"100\" cy=\"50\" rx=\"96\" ry=\"44\"/></svg></em>","closing":"As I grow, the best work is the one that <i>decides the least</i>.","cite":"@article{mohebi2026portfolio,\n  title  = {Arshia Mohebi: Portfolio},\n  author = {Arshia Mohebi},\n  year   = {2026}\n}","copy":"Copy citation"},"fa":{"title":"عرشیا محبی — DevParsi","name":"عرشیا محبی","subtitle":"𝐃𝐞𝐯𝐏𝐚𝐫𝐬𝐢 · ساختن چیزها به صورت باز","byline":"عرشیا محبی","role1":"توسعه‌دهنده","role2":"طراح","role3":"علاقه‌مند به متن‌باز","navHome":"خانه","navAbout":"درباره","navProjects":"پروژه‌ها","navBlog":"وبلاگ","navContact":"تماس","navResume":"رزومه","github":"گیت‌هاب","telegram":"تلگرام","instagram":"اینستاگرام","about":"درباره من","aboutP1":"من توسعه‌دهنده‌ای هستم که به کد تمیز، دسترسی‌پذیری و ارسال کارهایی که واقعاً کار می‌کنند اهمیت می‌دهم.","aboutP2":"کار در فضای باز، یادگیری از جوامع و ساخت ابزارهایی که به دیگران کمک می‌کند سریع‌تر حرکت کنند را دوست دارم.","projects":"پروژه‌ها","p1title":"Pelak","p1desc":"صفحه لینک اینستاگرام متحرک روی Cloudflare Workers. آمار لحظه‌ای رسانه‌های اجتماعی، ترمینال، گلوب، مهمان‌پذیری و کمک‌های مالی. یک فایل تنظیم، فارسی و انگلیسی.","p2title":"RooRast","p2desc":"پلتفرم پایهٔ این سایت. سرویس‌های وب کوچک، ذخیره KV و سرورهای Ubuntu.","p3title":"ربات‌های تلگرام","p3desc":"ربات‌های ساخته‌شده با API تلگرام. ابزارهای ساده که یک کار را خوب انجام می‌دهند.","p4title":"سایت‌های یک‌صفحه","p4desc":"سایت‌های کوچک یک‌صفحه با HTML، CSS و کمی JavaScript. سریع، دسترسی‌پذیر و آسان برای استقرار.","p5title":"سایت‌های WordPress","p5desc":"سایت‌های شخصی با WordPress و یک تم که خودم نوشتم. اکنون روی سروری که اجرا می‌کنم روی Ubuntu.","p6title":"ابزارهای بک‌اند در Go","p6desc":"ابزارهای کوچک بک‌اند و برنامه‌های خط فرمان به زبان Go. روی سرورهای Ubuntu اجرا می‌شوند و APIها را فراهم می‌کنند.","p1tags":"Cloudflare Workers · JavaScript","p2tags":"Cloudflare Workers · Go","p3tags":"Telegram · JavaScript","p4tags":"HTML · CSS · JavaScript","p5tags":"WordPress · HTML · CSS","p6tags":"Go · APIs","blog":"وبلاگ","blogIntro":"یادداشت‌هایی درباره کد، طراحی و یادگیری در فضای باز.","post1title":"اجرای Go روی سرور Ubuntu","post1date":"۱۴۰۵-۰۱-۱۵","post1excerpt":"چگونه یک سرویس Go روی سرور Ubuntu راه‌اندازی کردم: بیلد، اجرا و نگه‌داشت.","post2title":"Pelak: صفحه لینک اینستاگرام روی Cloudflare Workers","post2date":"۱۴۰۵-۰۲-۲۰","post2excerpt":"Pelak چه کاری انجام می‌دهد: کارت‌های لینک متحرک، آمار لحظه‌ای رسانه‌های اجتماعی، ترمینال، گلوب، مهمان‌پذیری و کمک‌های مالی، با یک فایل تنظیم.","post3title":"ربات‌های تلگرام و سایت‌های یک‌صفحه","post3date":"۱۴۰۵-۰۳-۱۰","post3excerpt":"کارهای اولیه: ربات‌های Telegram Bot API و سایت‌های کوچک یک‌صفحه با HTML، CSS و JavaScript.","approach":"رویکرد","approachP":"از کاربر شروع کن. ساده و دسترسی‌پذیر نگه دار. ارسال کن، بسنج، بهبود بده.","skills":"مهارت‌ها","frontend":"فرانت‌اند","frontendList":"HTML · CSS · JavaScript · React · TypeScript · دسترسی‌پذیری","backend":"بک‌اند","backendList":"Node.js · APIها · پایگاه داده · پلتفرم‌های ابری","contact":"تماس بگیرید","contactP":"پروژه‌ای در ذهن دارید یا فقط می‌خواهید سلام کنید؟ با من در تماس باشید.","telegramLink":"تلگرام","instagramLink":"اینستاگرام","githubLink":"پروفایل گیت‌هاب","resume":"رزومه","resumeSummaryTitle":"خلاصه","resumeSummary":"توسعه‌دهنده Go و طراح فرانت. در فضای باز روی سرورهای Ubuntu و Cloudflare Workers کار می‌کنم. به کد تمیز، دسترسی‌پذیری و ارسال کارهایی که واقعاً کار می‌کنند اهمیت می‌دهم.","resumeExperienceTitle":"تجربه","exp1":"توسعه‌دهنده Go — ابزارهای بک‌اند و سرویس‌ها روی Ubuntu (۲۰۲۴–اکنون)","exp2":"طراح — UI و دسترسی‌پذیری (۲۰۲۲–۲۰۲۴)","resumeEducationTitle":"تحصیلات","edu1":"کارشناسی علوم کامپیوتر","resumeSkillsTitle":"مهارت‌ها","resumeSkills":"Go · HTML · CSS · JavaScript · Linux/Ubuntu · Cloudflare Workers","resumeDownload":"دانلود PDF","heroTitle":"عرشیا <em>محبی<svg viewBox=\"0 0 200 100\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><ellipse cx=\"100\" cy=\"50\" rx=\"96\" ry=\"44\"/></svg></em>","closing":"با رشد من، بهترین کارها آنهایی هستند که <i>کمترین تصمیم</i> را می‌گیرند.","cite":"@article{mohebi2026portfolio,\n  title  = {عرشیا محبی: پورتفولیو},\n  author = {عرشیا محبی},\n  year   = {2026}\n}","copy":"کپی ارجاع"}};
  var translations = JSON.parse(JSON.stringify(defaults));

  function mergeContent(content) {
    if (!content || typeof content !== 'object') return;
    ['en', 'fa'].forEach(function (lang) {
      if (content[lang] && typeof content[lang] === 'object') {
        Object.keys(content[lang]).forEach(function (key) {
          if (key !== 'footer') translations[lang][key] = content[lang][key];
        });
      }
    });
  }

  async function loadRemoteContent() {
    try {
      var r = await fetch('/api/content');
      if (r.ok) {
        var d = await r.json();
        if (d && d.content) { mergeContent(d.content); return; }
      }
    } catch (e) {}
    try {
      var r2 = await fetch('/content.default.json');
      if (r2.ok) { mergeContent(await r2.json()); }
    } catch (e) {}
  }

  function applyLang(lang) {
    var dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'fa') ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (dict[key] != null) el.innerHTML = dict[key];
    });

    if (dict.title) document.title = dict.title;

    var btn = document.getElementById('lang-btn');
    if (btn) btn.textContent = (lang === 'fa') ? 'EN' : 'FA';

    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  function toggleLang() {
    var current = document.documentElement.lang || 'en';
    applyLang(current === 'fa' ? 'en' : 'fa');
  }

  function copyCite() {
    var pre = document.querySelector('.cite pre');
    if (pre && navigator.clipboard) navigator.clipboard.writeText(pre.textContent);
  }
  window.copyCite = copyCite;

  document.addEventListener('DOMContentLoaded', async function () {
    await loadRemoteContent();
    var saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    applyLang(saved === 'fa' ? 'fa' : 'en');
    var btn = document.getElementById('lang-btn');
    if (btn) btn.addEventListener('click', toggleLang);
  });
})();
