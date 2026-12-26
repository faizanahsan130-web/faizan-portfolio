/* Approved v3: glowing-ring hero, floating glass cards, layered parallax, 3D tilt */
(function () {
  function init() {
    var hero = document.querySelector("#home") || document.querySelector(".hero");
    if (hero) {
      hero.className = "v3-hero";
      hero.innerHTML =
        '<div class="v3-inner">' +
        '<p class="v3-eyebrow">Faizan Ahsan \u00b7 AI Automation &amp; AI Agents</p>' +
        '<h1 class="v3-title">AI That Works While You Sleep</h1>' +
        '<p class="v3-sub">I build AI agents and automations that capture leads, answer customers and run your CRM workflows around the clock \u2014 so your business never misses an opportunity.</p>' +
        '<div class="v3-stage" id="v3Stage">' +
        '<div class="v3-float v3-f1" data-depth="26">Voice AI<small>Calls &amp; booking</small></div>' +
        '<div class="v3-float v3-f2" data-depth="-20">WhatsApp Agent<small>Instant replies</small></div>' +
        '<div class="v3-float v3-f3" data-depth="18">n8n Automation<small>CRM workflows</small></div>' +
        '<div class="v3-float v3-f4" data-depth="-28">18+ Projects<small>On GitHub</small></div>' +
        '<div class="v3-ring"><img src="assets/faizan-portrait.jpg" alt="Faizan Ahsan"></div>' +
        '</div>' +
        '<div class="v3-cta"><a class="v3-btn" href="#projects">View Projects</a>' +
        '<a class="v3-btn ghost" href="assets/faizan-ahsan-cv.pdf" download>Download CV</a>' +
        '<a class="v3-btn ghost" href="mailto:ahsanfaizan170@gmail.com">ahsanfaizan170@gmail.com</a></div>' +
        '</div>';
      var stage = document.getElementById("v3Stage");
      hero.addEventListener("mousemove", function (e) {
        var x = (e.clientX / window.innerWidth - 0.5), y = (e.clientY / window.innerHeight - 0.5);
        stage.style.transform = "rotateY(" + x * 14 + "deg) rotateX(" + (-y * 10) + "deg)";
        hero.querySelectorAll(".v3-float").forEach(function (el) {
          var d = parseFloat(el.getAttribute("data-depth")) || 0;
          el.style.translate = (x * d) + "px " + (y * d) + "px";
        });
      });
      window.addEventListener("scroll", function () {
        var s = Math.min(window.scrollY, 700);
        stage.style.translate = "0 " + (s * 0.12) + "px";
      }, { passive: true });
    }
    document.querySelectorAll("section:not(.v3-hero) > *").forEach(function (el) { el.classList.add("v3-reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) en.target.classList.add("v3-in"); });
    }, { threshold: 0.08 });
    document.querySelectorAll(".v3-reveal").forEach(function (el) { io.observe(el); });
    document.querySelectorAll(".project-card,.service-card,.skill-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(900px) rotateY(" + x * 12 + "deg) rotateX(" + (-y * 12) + "deg) translateY(-6px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
    document.querySelectorAll('a[data-social="whatsapp"]').forEach(function (a) { a.remove(); });     document.querySelectorAll('[data-filter]').forEach(function (btn) {       if (btn.getAttribute('data-filter') === 'all') btn.innerHTML = 'All projects <span>18</span>';       btn.addEventListener('click', function () {         var f = btn.getAttribute('data-filter');         document.querySelectorAll('.project-card').forEach(function (c) {           c.style.display = (f === 'all' || c.getAttribute('data-category') === f) ? '' : 'none';         });       });     });     document.querySelectorAll('p').forEach(function (p) {       if (p.textContent.indexOf('Add your latest PDF CV') > -1) p.textContent = 'Download my CV for a full summary of my AI automation and agent development experience.';     });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
