(function () {
  var D = DATA, $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ul = function (a) { return "<ul class='list'>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; };
  var chips = function (a) { return "<ul class='chips'>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; };

  $("#h-name").textContent = D.name; $("#h-head").textContent = D.headline; $("#h-intro").textContent = D.intro; $("#h-loc").textContent = D.location;
  ["#h-cv", "#cv-dl", "#cv-view"].forEach(function (s) { $(s).href = D.cv; });
  $("#avail").textContent = D.availability; $("#cloc").textContent = "Based in " + D.location + ".";
  $("#cmail").href = "mailto:" + D.email; $("#cmail").textContent = D.email;
  var links = [["Home", "home"], ["About", "about"], ["Education", "education"], ["Skills", "skills"], ["Projects", "projects"], ["Experience", "experience"], ["Resume", "resume"], ["Contact", "contact"]];
  $("#links").innerHTML = links.map(function (l) { return "<li><a href='#" + l[1] + "'>" + l[0] + "</a></li>"; }).join("");
  var prof = [["GitHub", D.github], ["LinkedIn", D.linkedin], ["Email", "mailto:" + D.email]].filter(function (p) { return p[1]; });
  $("#plinks").innerHTML = prof.map(function (p) { return "<a class='btn' href='" + p[1] + "' target='_blank' rel='noopener'>" + p[0] + "</a>"; }).join("");
  $("#flinks").innerHTML = prof.map(function (p) { return "<li><a href='" + p[1] + "' target='_blank' rel='noopener'>" + p[0] + "</a></li>"; }).join("");
  $("#copy").textContent = "© " + new Date().getFullYear() + " " + D.name + ". Built with HTML, CSS and JavaScript.";

  var C = D.caseStudy, E = D.education;
  var R = {
    about: "<div class='two'><div>" + D.about.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div><div><h3>Strengths</h3>" + chips(D.strengths) + "<h3>Interests</h3>" + chips(D.interests) + "</div></div>",
    objective: "<p class='big'>" + esc(D.objective) + "</p>",
    education: "<article class='card'><h3>" + esc(E.degree) + "</h3><p>" + esc(E.school) + ", " + esc(E.dates) + "</p>" + ul(E.highlights) + "</article>",
    skills: "<div class='sk'>" + D.skills.map(function (g) { return "<div class='card'><h3>" + esc(g.group) + "</h3>" + g.items.map(function (i) { return "<div class='bar'><span>" + esc(i[0]) + "</span><em>" + esc(i[1]) + "</em><i style='--w:" + i[2] + "%'></i></div>"; }).join("") + "</div>"; }).join("") + "</div>",
    case: "<article class='card'><h3>" + esc(C.title) + "</h3><p><strong>My role:</strong> " + esc(C.role) + "</p><h4>Process</h4><ol class='list'>" + C.process.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol><h4>Implementation choices</h4><p>" + esc(C.choices) + "</p><h4>Challenges</h4>" + ul(C.challenges) + "<h4>Outcome</h4><p>" + esc(C.outcome) + "</p><h4>Code: tail movement</h4><pre><code>" + esc(C.code) + "</code></pre></article>",
    experience: "<p>Academic experience from university projects.</p><div class='tl'>" + D.experience.map(function (x) { return "<article class='card'><h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></article>"; }).join("") + "</div>",
    certs: ul(D.certs.map(function (c) { return c.name + " (" + c.note + ")"; })),
    achievements: "<p class='big'>" + esc(D.achievements) + "</p>",
    spec: chips(D.spec), leader: ul(D.leader), process: ul(D.process),
    soft: "<div class='two'><div><h3>Languages</h3>" + ul(D.languages.map(function (l) { return l[0] + ": " + l[1]; })) + "</div><div><h3>Soft skills</h3>" + chips(D.soft) + "</div></div>"
  };
  document.querySelectorAll("[data-m]").forEach(function (el) { el.innerHTML = R[el.dataset.m]; });

  var cats = ["All"]; D.projects.forEach(function (p) { p.cats.forEach(function (c) { if (cats.indexOf(c) < 0) cats.push(c); }); });
  function drawProjects(f) {
    $("#pgrid").innerHTML = D.projects.filter(function (p) { return f === "All" || p.cats.indexOf(f) >= 0; }).map(function (p) {
      var img = p.image ? "<img src='" + esc(p.image) + "' alt='Screenshot of " + esc(p.name) + "' loading='lazy'>" : "";
      var lk = (p.github ? "<a href='" + p.github + "' target='_blank' rel='noopener'>Source code</a>" : "") + (p.live ? "<a href='" + p.live + "' target='_blank' rel='noopener'>Live demo</a>" : "");
      return "<article class='card proj'>" + img + "<h3>" + esc(p.name) + "</h3><p><strong>My role:</strong> " + esc(p.role) + "</p><p><strong>Problem:</strong> " + esc(p.problem) + "</p><p><strong>Solution:</strong> " + esc(p.solution) + "</p>" + chips(p.stack) + (lk ? "<p class='plinks'>" + lk + "</p>" : "") + "</article>";
    }).join("");
  }
  $("#filters").innerHTML = cats.map(function (c, i) { return "<button aria-pressed='" + (i === 0) + "'>" + c + "</button>"; }).join("");
  $("#filters").addEventListener("click", function (e) { if (e.target.tagName !== "BUTTON") return; document.querySelectorAll("#filters button").forEach(function (b) { b.setAttribute("aria-pressed", b === e.target); }); drawProjects(e.target.textContent); });
  drawProjects("All");

  $("#theme").onclick = function () { var t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = t; try { localStorage.setItem("theme", t); } catch (e) {} draw(0); };
  $("#menu").onclick = function () { var o = $("#links").classList.toggle("open"); this.setAttribute("aria-expanded", o); };
  $("#links").onclick = function () { $("#links").classList.remove("open"); $("#menu").setAttribute("aria-expanded", false); };
  $("#top").onclick = function () { scrollTo({ top: 0, behavior: "smooth" }); };
  $("#cform").addEventListener("submit", function (e) {
    e.preventDefault(); var n = $("#cn").value.trim(), m = $("#ce").value.trim(), t = $("#cm").value.trim();
    if (!n || !/^\S+@\S+\.\S+$/.test(m) || !t) { $("#cstat").textContent = "Enter your name, a valid email and a message."; return; }
    location.href = "mailto:" + D.email + "?subject=" + encodeURIComponent("Portfolio message from " + n) + "&body=" + encodeURIComponent(t + "\n\nFrom: " + n + " (" + m + ")");
    $("#cstat").textContent = "Your email app should open. If it does not, write to " + D.email + ".";
  });

  if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) document.querySelectorAll("#links a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id); }); }); }, { rootMargin: "-45% 0px -50% 0px" }); links.forEach(function (l) { io.observe(document.getElementById(l[1])); }); }

  var cv = $("#stars"), cx = cv.getContext("2d"), st = [], still = matchMedia("(prefers-reduced-motion: reduce)").matches, raf = 0;
  function size() { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; st = []; for (var i = 0; i < Math.min(140, cv.width / 8); i++) st.push({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.4 + .3, p: Math.random() * 6 }); draw(0); }
  function draw(t) { cx.clearRect(0, 0, cv.width, cv.height); cx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--star"); st.forEach(function (s) { cx.globalAlpha = still ? .7 : .35 + .5 * Math.abs(Math.sin(t / 1800 + s.p)); cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill(); }); if (!still) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } }
  size(); addEventListener("resize", size);
})();
