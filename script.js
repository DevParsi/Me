(function () {
  'use strict';

  var translations = {
    en: {
      title: 'Arshia Mohebi — DevParsi',
      name: 'Arshia Mohebi',
      subtitle: '𝐃𝐞𝐯𝐏𝐚𝐫𝐬𝐢 · building things in the open',
      byline: 'Arshia Mohebi',
      role1: 'Developer',
      role2: 'Designer',
      role3: 'Open source enthusiast',
      navHome: 'Home',
      navAbout: 'About',
      navProjects: 'Projects',
      navBlog: 'Blog',
      navContact: 'Contact',
      navResume: 'Resume',
      github: 'GitHub',
      telegram: 'Telegram',
      instagram: 'Instagram',
      about: 'About me',
      aboutP1: 'I am a developer who cares about clean code, accessibility, and shipping things that work.',
      aboutP2: 'I enjoy working in the open, learning from communities, and building tools that help others move faster.',
      projects: 'Projects',
      p1title: 'Project One',
      p1desc: 'A short description of the project. What it does and why it matters.',
      p2title: 'Project Two',
      p2desc: 'A short description of the project. What it does and why it matters.',
      p3title: 'Project Three',
      p3desc: 'A short description of the project. What it does and why it matters.',
      p4title: 'Project Four',
      p4desc: 'A short description of the project. What it does and why it matters.',
      p5title: 'Project Five',
      p5desc: 'A short description of the project. What it does and why it matters.',
      p6title: 'Project Six',
      p6desc: 'A short description of the project. What it does and why it matters.',
      p1tags: 'JavaScript · React',
      p2tags: 'Node.js · API',
      p3tags: 'CSS · Accessibility',
      p4tags: 'TypeScript · Tooling',
      p5tags: 'Open source',
      p6tags: 'Design · UI',
      blog: 'Blog',
      blogIntro: 'Notes on code, design, and learning in the open.',
      post1title: 'First post',
      post1date: '2026-01-01',
      post1excerpt: 'A short excerpt of the first post.',
      post2title: 'Second post',
      post2date: '2026-02-01',
      post2excerpt: 'A short excerpt of the second post.',
      post3title: 'Third post',
      post3date: '2026-03-01',
      post3excerpt: 'A short excerpt of the third post.',
      approach: 'Approach',
      approachP: 'Start with the user. Keep it simple and accessible. Ship, measure, improve.',
      skills: 'Skills',
      frontend: 'Frontend',
      frontendList: 'HTML · CSS · JavaScript · React · TypeScript · Accessibility',
      backend: 'Backend',
      backendList: 'Node.js · APIs · databases · cloud platforms',
      contact: 'Get in touch',
      contactP: 'Have a project in mind, or just want to say hi? Reach out.',
      telegramLink: 'Telegram',
      instagramLink: 'Instagram',
      githubLink: 'GitHub profile',
      resume: 'Resume',
      resumeSummaryTitle: 'Summary',
      resumeSummary: 'Developer and designer who cares about clean code, accessibility, and shipping things that work.',
      resumeExperienceTitle: 'Experience',
      exp1: 'Developer — building things in the open (2024–present)',
      exp2: 'Designer — UI and accessibility (2022–2024)',
      resumeEducationTitle: 'Education',
      edu1: 'B.Sc. in Computer Science',
      resumeSkillsTitle: 'Skills',
      resumeSkills: 'HTML · CSS · JavaScript · React · TypeScript · Node.js · Accessibility',
      resumeDownload: 'Download PDF',
      heroTitle: 'Arshia <em>Mohebi<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="100" cy="50" rx="96" ry="44"/></svg></em>',
      closing: 'As I grow, the best work is the one that <i>decides the least</i>.',
      cite: '@article{mohebi2026portfolio,\n  title  = {Arshia Mohebi: Portfolio},\n  author = {Arshia Mohebi},\n  year   = {2026}\n}',
      copy: 'Copy citation',
      footer: '𝐉𝐮𝐬𝐭 𝐃𝐞𝐯𝐏𝐚𝐫𝐬𝐢 & 𝐂𝐨𝐟𝐟𝐞𝐞'
    },
    fa: {
      title: 'آرشیا محبی — DevParsi',
      name: 'آرشیا محبی',
      subtitle: '𝐃𝐞𝐯𝐏𝐚𝐫𝐬𝐢 · ساختن چیزها به صورت باز',
      byline: 'آرشیا محبی',
      role1: 'توسعه‌دهنده',
      role2: 'طراح',
      role3: 'علاقه‌مند به متن‌باز',
      navHome: 'خانه',
      navAbout: 'درباره',
      navProjects: 'پروژه‌ها',
      navBlog: 'وبلاگ',
      navContact: 'تماس',
      navResume: 'رزومه',
      github: 'گیت‌هاب',
      telegram: 'تلگرام',
      instagram: 'اینستاگرام',
      about: 'درباره من',
      aboutP1: 'من توسعه‌دهنده‌ای هستم که به کد تمیز، دسترسی‌پذیری و ارسال کارهایی که واقعاً کار می‌کنند اهمیت می‌دهم.',
      aboutP2: 'کار در فضای باز، یادگیری از جوامع و ساخت ابزارهایی که به دیگران کمک می‌کند سریع‌تر حرکت کنند را دوست دارم.',
      projects: 'پروژه‌ها',
      p1title: 'پروژه یک',
      p1desc: 'توضیح کوتاهی از پروژه. چه کاری انجام می‌دهد و چرا مهم است.',
      p2title: 'پروژه دو',
      p2desc: 'توضیح کوتاهی از پروژه. چه کاری انجام می‌دهد و چرا مهم است.',
      p3title: 'پروژه سه',
      p3desc: 'توضیح کوتاهی از پروژه. چه کاری انجام می‌دهد و چرا مهم است.',
      p4title: 'پروژه چهار',
      p4desc: 'توضیح کوتاهی از پروژه. چه کاری انجام می‌دهد و چرا مهم است.',
      p5title: 'پروژه پنج',
      p5desc: 'توضیح کوتاهی از پروژه. چه کاری انجام می‌دهد و چرا مهم است.',
      p6title: 'پروژه شش',
      p6desc: 'توضیح کوتاهی از پروژه. چه کاری انجام می‌دهد و چرا مهم است.',
      p1tags: 'JavaScript · React',
      p2tags: 'Node.js · API',
      p3tags: 'CSS · دسترسی‌پذیری',
      p4tags: 'TypeScript · ابزارسازی',
      p5tags: 'متن‌باز',
      p6tags: 'طراحی · UI',
      blog: 'وبلاگ',
      blogIntro: 'یادداشت‌هایی درباره کد، طراحی و یادگیری در فضای باز.',
      post1title: 'اولین نوشته',
      post1date: '۲۰۲۶-۰۱-۰۱',
      post1excerpt: 'خلاصه کوتاهی از اولین نوشته.',
      post2title: 'دومین نوشته',
      post2date: '۲۰۲۶-۰۲-۰۱',
      post2excerpt: 'خلاصه کوتاهی از دومین نوشته.',
      post3title: 'سومین نوشته',
      post3date: '۲۰۲۶-۰۳-۰۱',
      post3excerpt: 'خلاصه کوتاهی از سومین نوشته.',
      approach: 'رویکرد',
      approachP: 'از کاربر شروع کن. ساده و دسترسی‌پذیر نگه دار. ارسال کن، بسنج، بهبود بده.',
      skills: 'مهارت‌ها',
      frontend: 'فرانت‌اند',
      frontendList: 'HTML · CSS · JavaScript · React · TypeScript · دسترسی‌پذیری',
      backend: 'بک‌اند',
      backendList: 'Node.js · APIها · پایگاه داده · پلتفرم‌های ابری',
      contact: 'تماس بگیرید',
      contactP: 'پروژه‌ای در ذهن دارید یا فقط می‌خواهید سلام کنید؟ با من در تماس باشید.',
      telegramLink: 'تلگرام',
      instagramLink: 'اینستاگرام',
      githubLink: 'پروفایل گیت‌هاب',
      resume: 'رزومه',
      resumeSummaryTitle: 'خلاصه',
      resumeSummary: 'توسعه‌دهنده و طراحی که به کد تمیز، دسترسی‌پذیری و ارسال کارهایی که واقعاً کار می‌کنند اهمیت می‌دهد.',
      resumeExperienceTitle: 'تجربه',
      exp1: 'توسعه‌دهنده — ساختن چیزها به صورت باز (۲۰۲۴–اکنون)',
      exp2: 'طراح — UI و دسترسی‌پذیری (۲۰۲۲–۲۰۲۴)',
      resumeEducationTitle: 'تحصیلات',
      edu1: 'کارشناسی علوم کامپیوتر',
      resumeSkillsTitle: 'مهارت‌ها',
      resumeSkills: 'HTML · CSS · JavaScript · React · TypeScript · Node.js · دسترسی‌پذیری',
      resumeDownload: 'دانلود PDF',
      heroTitle: 'آرشیا <em>محبی<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="100" cy="50" rx="96" ry="44"/></svg></em>',
      closing: 'با رشد من، بهترین کارها آنهایی هستند که <i>کمترین تصمیم</i> را می‌گیرند.',
      cite: '@article{mohebi2026portfolio,\n  title  = {آرشیا محبی: پورتفولیو},\n  author = {آرشیا محبی},\n  year   = {2026}\n}',
      copy: 'کپی ارجاع',
      footer: '𝐉𝐮𝐬𝐭 𝐃𝐞𝐯𝐏𝐚𝐫𝐬𝐢 & 𝐂𝐨𝐟𝐟𝐞𝐞'
    }
  };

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

  document.addEventListener('DOMContentLoaded', function () {
    var saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    applyLang(saved === 'fa' ? 'fa' : 'en');
    var btn = document.getElementById('lang-btn');
    if (btn) btn.addEventListener('click', toggleLang);
  });
})();
