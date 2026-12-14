(() => {
  const $ = (s) => document.querySelector(s),
    page = document.body.dataset.page,
    home = page === "index",
    wa = "https://wa.me/255668313179?text=",
    google = "https://www.google.com/search?q=African+Nomad+Safari+reviews",
    trip = "https://www.tripadvisor.com/Search?q=African%20Nomad%20Safari";
  const places = [
    ["Serengeti National Park", "serengeti-national-park", 34, "Follow big cats across the plains."],
    ["Ngorongoro Crater", "ngorongoro-conservation-area", 8, "Look for grazing herds on the crater floor."],
    ["Tarangire National Park", "tarangire-national-park", 1, "Elephant trails among ancient baobabs."],
    ["Zanzibar Island", "zanzibar", 36, "Stone Town lanes and coral sands."],
    ["Mount Kilimanjaro", "trek", 30, "Trek from rainforest to alpine desert."],
    ["Ruaha National Park", "ruaha", 3, "Quiet tracks along the Great Ruaha River."],
    ["Nyerere National Park", "nyerere", 5, "Watch hippos from the Rufiji River."],
  ];
  const logo =
      '<a href="index.html"><img class="mark" src="field/logo-green.png" alt="Wild African Nomad"></a>',
    link = ([name, path]) => `<a href="${path}.html">${name}</a>`,
    plan = '<button class="gold" data-plan>Plan Your Safari <span>↗</span></button>',
    photo = (i) => `<img loading="lazy" src="field/${i}.webp" alt="">`;
  const links = [
    ["Zanzibar", "zanzibar"],
    ["Kilimanjaro Trekking", "trek"],
    ["About Us", "about"],
    ["Travel Inspiration", "blog"],
    ["Contact", "contact"],
  ]
    .map(link)
    .join("");
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<div id="mast">${logo}<div id="links"><a href="index.html">Home</a><details><summary>Tanzania Safaris</summary><div>${link(["All Tanzania tours", "tours"])}${places.map(link).join("")}</div></details><details><summary>Kenya Safaris</summary><div>${link(["Kenya Safaris", "kenya"])}${link(["Masai Mara", "masai-mara-national-reserve"])}</div></details>${links}</div>${plan}<button id="toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button></div>`,
  );
  const mast = $("#mast"),
    scroll = () => mast.classList.toggle("solid", scrollY > 40 || !home);
  scroll();
  addEventListener("scroll", scroll);
  function menu(open) {
    mast.classList.toggle("expanded", open);
    $("#toggle").setAttribute("aria-expanded", open);
    $("#toggle").textContent = open ? "×" : "☰";
  }
  $("#toggle").onclick = () => menu(!mast.classList.contains("expanded"));
  function dismiss(target) {
    document.querySelectorAll("#links details").forEach((d) => {
      if (!d.contains(target)) d.open = false;
    });
    if (!mast.contains(target)) menu(false);
  }
  document.addEventListener("click", (e) => dismiss(e.target));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") dismiss(null);
  });
  const paths = [
      "itinerary-11-days-safari-trip-tanzania-zanzibar",
      "itinerary-7-days-safari-tanzania",
      "itinerary-9-days-safari-vacation-tanzania-wildebeest-migration",
      "machame",
      "island",
      "south",
    ],
    pics = [32, 34, 19, 30, 36, 1];
  journeys[3][0] = "7 Days Machame Route";
  const cards = (ids) =>
    `<section class="spread" id="safaris"><div class="eyebrow">The collection</div><h2>Signature safari <em>experiences</em></h2><div class="tiles">${ids
      .map((i) => {
        const [n, p, d] = journeys[i];
        return `<article><a href="${paths[i]}.html">${photo(pics[i])}</a><small>From ${p} USD</small><h3>${n}</h3><p>${d}</p>${i < 3 ? `<p class="variant">Related itinerary from ${["$2,173", "$1,599", "$2,760"][i]} · Route and stays may differ</p>` : ""}<div><a href="${paths[i]}.html">View Itinerary →</a> <button data-plan="${n}">Plan This Safari</button></div></article>`;
      })
      .join("")}</div><a class="btn-outline" href="tours.html${page === "trek" ? "?type=trekking" : ""}">${page === "trek" ? "Compare all trekking routes" : "All safari packages"} →</a></section>`;
  const faq = `<section class="spread questions"><div class="eyebrow">Good to know</div><h2>Safari <em>questions</em></h2>${[
    ["When should I travel?", "June to October generally brings dry tracks and wildlife gathering at water. For green landscapes and newborn wildebeest, ask about the southern Serengeti early in the year. Migration dates vary."],
    ["Where will I stay?", "Tell us whether you prefer tented camps, lodges or luxury accommodation. Ask for a night-by-night list and availability for your dates before booking."],
    ["Can I change the route?", "Yes. Share your dates, interests and pace in the planner. A local specialist can adapt the stops and transfers."],
    ["How do I confirm the price?", "Request a written quote for your group size, travel season and accommodation. Check park fees, flights, payment and cancellation terms before confirming."],
  ]
    .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
    .join("")}</section>`;
  const atlas = `<section class="spread"><div class="eyebrow">Where to go</div><h2>Explore our <em>destinations</em></h2><div class="atlas">${places.map(([n, u, i, d]) => `<a href="${u}.html">${photo(i)}<div><h3>${n}</h3>${d}<br><small>Explore destination ↗</small></div></a>`).join("")}</div></section>`;
  const main = $("#discover");
  if (home) {
    const pin = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22Q3 13 3 10a9 9 0 1 1 18 0Q21 13 12 22Z"/><circle cx="12" cy="10" r="3"/></svg>';
    const trust = `<div class="trust-strip reveal"><a href="${trip}"><strong>4.9/5</strong>TripAdvisor</a><a href="${google}"><strong>4.8/5</strong>Google Reviews</a><div><strong>4,500+</strong>Traveller reviews</div><div><strong>Since 2017</strong>Arusha, Tanzania</div></div>`;
    const feature = (i, extra = "") => {
      const [n, p, d] = journeys[i];
      return { n, p, d, href: `${paths[i]}.html`, img: pics[i], extra };
    };
    const f = feature(0);
    const collection = `<section class="spread"><div class="eyebrow reveal">Curated journeys</div><h2 class="reveal">Signature safari <em>experiences</em></h2><p class="lede reveal">Private, tailor-made journeys through Tanzania and Kenya — designed by specialists who live and work in Arusha.</p>
      <div class="collection-hero reveal">
        <a class="media" href="${f.href}"><img loading="lazy" src="field/${f.img}.webp" alt="${f.n}"></a>
        <div class="info"><span class="price-tag">From <b>${f.p}</b> USD · per person</span><h3><a href="${f.href}">${f.n}</a></h3><p>${f.d}</p><div class="meta" style="display:flex;gap:8px;flex-wrap:wrap"><span style="font:500 11.5px/1 Inter;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);border:1px solid var(--sand);border-radius:2em;padding:7px 13px;background:var(--ivory)">${locations[0]}</span></div><a class="text-link" href="${f.href}">View itinerary <span>→</span></a></div>
      </div>
      <div class="collection-row">${[1, 2].map((i) => {
        const j = feature(i);
        return `<article class="safari-card reveal"><a class="media" href="${j.href}"><img loading="lazy" src="field/${j.img}.webp" alt="${j.n}"><span class="price-tag">From <b>${j.p}</b> USD</span></a><div class="body"><div class="meta"><span>${locations[i]}</span></div><h3><a href="${j.href}">${j.n}</a></h3><p>${j.d}</p><a class="text-link" href="${j.href}">View itinerary <span>→</span></a></div></article>`;
      }).join("")}</div>
      <div class="collection-list reveal">${[3, 4, 5].map((i) => {
        const j = feature(i);
        return `<a class="cl-item" href="${j.href}"><img loading="lazy" src="field/${j.img}.webp" alt="${j.n}"><div><h5>${j.n}</h5><small>${locations[i]}</small></div><span class="cl-price">From ${j.p} <b>→</b></span></a>`;
      }).join("")}</div>
      <div class="center-cta reveal"><a class="btn-outline" href="tours.html">View All Safaris <span>→</span></a></div>
    </section>`;
    const mosaic = `<section class="spread"><div class="eyebrow reveal">Where the wild calls</div><h2 class="reveal">Popular <em>destinations</em></h2><p class="lede reveal">From the endless plains of the Serengeti to the coral sands of Zanzibar — every region has its own rhythm.</p>
      <div class="mosaic reveal">
        <a class="tile big" href="serengeti-national-park.html"><img loading="lazy" src="field/34.webp" alt="Serengeti National Park"><div class="label"><small>Tanzania</small><h3>Serengeti National Park</h3></div></a>
        <a class="tile" href="ngorongoro-conservation-area.html"><img loading="lazy" src="field/8.webp" alt="Ngorongoro Crater"><div class="label"><small>Tanzania</small><h3>Ngorongoro Crater</h3></div></a>
        <a class="tile" href="zanzibar.html"><img loading="lazy" src="field/36.webp" alt="Zanzibar"><div class="label"><small>Tanzania</small><h3>Zanzibar</h3></div></a>
        <a class="tile" href="tarangire-national-park.html"><img loading="lazy" src="field/1.webp" alt="Tarangire National Park"><div class="label"><small>Tanzania</small><h3>Tarangire</h3></div></a>
        <a class="tile" href="trek.html"><img loading="lazy" src="field/30.webp" alt="Mount Kilimanjaro"><div class="label"><small>Tanzania</small><h3>Mount Kilimanjaro</h3></div></a>
        <a class="tile wide" href="nyerere.html"><img loading="lazy" src="field/5.webp" alt="Nyerere National Park"><div class="label"><small>Tanzania</small><h3>Nyerere National Park</h3></div></a>
        <a class="tile" href="ruaha.html"><img loading="lazy" src="field/3.webp" alt="Ruaha National Park"><div class="label"><small>Tanzania</small><h3>Ruaha</h3></div></a>
        <a class="tile" href="masai-mara-national-reserve.html"><img loading="lazy" src="field/22.webp" alt="Masai Mara"><div class="label"><small>Kenya</small><h3>Masai Mara</h3></div></a>
      </div>
    </section>`;
    const why = `<section class="spread"><div class="why-grid">
      <div class="why-media reveal"><div class="seal">Since<br>2017</div><figure class="m1"><img loading="lazy" src="images/safari_guides_team.png" alt="Wild African Nomad guides"></figure><figure class="m2"><img loading="lazy" src="images/guide_expert.png" alt="Professional safari guide"></figure></div>
      <div class="reveal"><div class="eyebrow">Why travel with us</div><h2>Local expertise, <em>personal</em> service</h2><ol class="why-list">
        <li><span class="num">01</span><div><h5>Specialists in Arusha</h5><p>Our team plans your journey from the first transfer to the last night in camp — and stays in touch as you travel.</p></div></li>
        <li><span class="num">02</span><div><h5>Private guides & vehicles</h5><p>Your professional guide and dedicated vehicle give you time to linger at a sighting or take a quieter track.</p></div></li>
        <li><span class="num">03</span><div><h5>Handpicked stays</h5><p>We select tented camps, lodges and beach retreats to suit your pace, comfort and budget.</p></div></li>
        <li><span class="num">04</span><div><h5>Ethical by design</h5><p>Fair wages, ethical porter treatment and responsible tourism practices on every departure.</p></div></li>
      </ol><a class="btn-dark" href="about.html">Meet The Team <span>→</span></a></div>
    </div></section>`;
    const story = `<section class="story-band reveal"><img loading="lazy" src="images/serengeti_wildlife.png" alt="Wildlife on the Serengeti plains"><div class="inner"><div class="eyebrow">The safari experience</div><blockquote>From the Serengeti plains to the <em>roof of Africa.</em></blockquote><p>Watch predators on the move at dawn, descend into the world's largest intact volcanic caldera, and end each day under a sky full of stars — every chapter written by the wild.</p><a class="btn-gold" href="destinations.html">Explore Destinations <span>→</span></a></div></section>`;
    const talks = `<section class="spread"><div class="eyebrow">Client testimonial</div><h2>Adventure <em>talks</em></h2>
      <div class="talk-stage reveal"><div class="talk-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote id="talkQuote"></blockquote>
      <div class="talk-who"><div class="av" id="talkAv"></div><div style="text-align:left"><h5 id="talkName"></h5><small id="talkRole"></small></div><a class="src" id="talkSrc" target="_blank" rel="noopener"></a></div>
      <div class="talk-controls"><button id="talkPrev" aria-label="Previous review">←</button><div class="talk-dots" id="talkDots"></div><button id="talkNext" aria-label="Next review">→</button></div></div>
    </section>`;
    const news = `<div class="newsletter-band reveal"><div><div class="eyebrow">Stay inspired</div><h2>Travel notes from <em>the wild</em></h2><p>Occasional safari stories, seasonal wildlife updates and planning advice — straight from our team in Arusha.</p></div><form class="newsletter-lite"><input aria-label="Your name" type="text" maxlength="120" required placeholder="Your name"><input aria-label="Email address" type="email" maxlength="120" required placeholder="Email address"><button class="btn-gold" type="submit">Request signup →</button><p role="status"></p></form></div>`;
    main.innerHTML = trust + collection + mosaic + why + story + talks + news;
    /* hero slider */
    let k = 0;
    const slides = [
      ["images/hero_safari.png", "Serengeti National Park"],
      ["field/26.webp", "Serengeti at sunset"],
      ["images/kilimanjaro_trek.png", "Mount Kilimanjaro"],
      ["images/zanzibar_beach.png", "Zanzibar Island"],
    ];
    document.querySelectorAll(".controls button").forEach(
      (b, i) =>
        (b.onclick = () => {
          k = (k + (i ? 1 : 3)) % slides.length;
          $("#scene").src = slides[k][0];
          $("#scene").alt = slides[k][1];
          $(".controls span").textContent = slides[k][1] + ", Tanzania";
          $(".controls b").textContent = "0" + (k + 1);
          $(".controls i").style.setProperty("--slide", k * 25 + "%");
        }),
    );
    /* testimonials */
    let t = 0;
    const dots = $("#talkDots");
    stories.forEach((_, i) =>
      dots.insertAdjacentHTML("beforeend", `<i role="button" aria-label="Review ${i + 1}"></i>`),
    );
    function tellStory() {
      const [n, date, text, source, role] = stories[t % stories.length];
      $("#talkQuote").textContent = text;
      $("#talkName").textContent = n;
      $("#talkRole").textContent = `${role || "Traveller"} · ${date}`;
      $("#talkAv").textContent = n.trim()[0];
      $("#talkSrc").href = source === "Google" ? google : trip;
      $("#talkSrc").innerHTML = `${source} ↗`;
      dots.querySelectorAll("i").forEach((d, i) =>
        d.classList.toggle("on", i === t % stories.length),
      );
    }
    tellStory();
    $("#talkNext").onclick = () => (t++, tellStory());
    $("#talkPrev").onclick = () => ((t = (t + stories.length - 1) % stories.length), tellStory());
    dots.querySelectorAll("i").forEach((d, i) => (d.onclick = () => ((t = i), tellStory())));
  } else if (page && main) {
    const routes = {
      machame: ["Machame Gate & rainforest", "Shira Plateau", "Lava Tower to Barranco", "Karanga Valley", "Barafu Camp", "Uhuru Peak & descent", "Mweka Gate"],
      south: ["Nyerere · Rufiji boat safari", "Game drives in Nyerere", "Transfer toward Ruaha", "Ruaha · baobabs and river tracks", "Return transfer"],
      island: ["Stone Town · old quarter", "Spice plantations", "Nungwi · beach days", "Departure"],
    };
    const [pic, text] = {
      kenya: [22, "Follow the herds through the Masai Mara with a private guide. Ask us to combine Kenya’s grasslands with Tanzania’s northern circuit."],
      trek: [30, "Choose your path to Uhuru Peak. Compare forest approaches, high camps and time to acclimatize."],
      zanzibar: [36, "Walk the old streets of Stone Town before heading north to the white sands of Nungwi."],
      ruaha: [3, "Follow elephant tracks between baobabs and watch for predators near the Great Ruaha River in the dry season."],
      nyerere: [5, "Explore southern Tanzania by water and road. Look for hippos along the Rufiji and wild dogs on early drives."],
      faq: [28, ""],
    }[page] || [pics[paths.indexOf(page)], journeys[paths.indexOf(page)][2]];
    $(".cover").style.backgroundImage = `linear-gradient(rgba(20,32,26,.35),rgba(18,32,25,.62)),url(${typeof pic === "string" ? pic : `field/${pic}.webp`})`;
    const stops = routes[page];
    main.innerHTML =
      (text
        ? `<section class="spread questions"><p>${text}</p>${stops ? `<h2>Suggested <em>route</em></h2><small>From ${journeys[paths.indexOf(page)][1]} USD · Confirm daily schedule and inclusions with your guide</small>${stops.map((s, i) => `<p>0${i + 1}　${s}</p>`).join("")}` : page === "kenya" ? link(["Explore Masai Mara →", "masai-mara-national-reserve"]) : page === "trek" ? link(["Mountain guide →", "kilimanjaro-mountain"]) : ""}<br>${plan}</section>`
        : "") +
      (page === "kenya" || page === "faq" ? "" : cards({ trek: [3], zanzibar: [4, 0], ruaha: [5], nyerere: [5] }[page] || [0, 1, 2])) +
      faq;
  } else if (!home) {
    const inquiry = $(".inquiry-form-fields");
    if (inquiry) {
      inquiry.outerHTML = plan;
      const points = [
        ["Arusha", 285, 115], ["Tarangire", 215, 190], ["Manyara", 166, 134],
        ["Serengeti", 63, 31], ["Ngorongoro", 128, 87], ["Zanzibar", 405, 272],
        ["Kilimanjaro", 369, 75], ["Moshi", 365, 127], ["Mikumi", 254, 278],
      ];
      const days = [...document.querySelectorAll(".day-title")];
      const stops = days
        .flatMap((day) => points.filter(([name]) => day.textContent.includes(name)))
        .filter((point, i, all) => point !== all[i - 1]);
      if (stops.length > 1) {
        const unique = [...new Set(stops)];
        $(".itinerary-section")?.insertAdjacentHTML(
          "beforebegin",
          `<details class="route"><summary>Route map · ${unique.length} stops</summary><svg viewBox="0 0 480 310" role="img" aria-label="Schematic itinerary route"><path fill="#e9e0d1" d="M480 125L385 236L365 310H480Z"/><polyline fill="none" stroke="#b99555" stroke-width="2" stroke-dasharray="5 4" points="${stops.map(([, x, y]) => `${x},${y}`).join(" ")}"/>${unique.map(([name, x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#6d7667"/><text x="${x}" y="${y - 12}" text-anchor="middle">${name}</text>`).join("")}</svg><p>${stops.map(([n]) => n).join(" → ")} · Not to scale</p></details>`,
        );
      }
      $(".detail-grid")?.parentElement.insertAdjacentHTML("afterend", faq);
    }
    if ($(".blog-grid")) $(".blog-grid").closest(".container")?.insertAdjacentHTML("afterend", atlas);
    if ($(".tours-catalog")) $(".page-banner h1").textContent = "Tanzania safari tours";
  }

  /* ---------- page enhancements (all pages) ---------- */
  /* expandable day-by-day timeline */
  document.querySelectorAll(".itinerary-section .day-item").forEach((item, i) => {
    const title = item.querySelector(".day-title");
    if (!title || item.querySelector(".day-fold")) return;
    const fold = document.createElement("div");
    fold.className = "day-fold";
    while (title.nextSibling) fold.appendChild(title.nextSibling);
    item.appendChild(fold);
    item.classList.toggle("open", i === 0);
    title.setAttribute("role", "button");
    title.setAttribute("tabindex", "0");
    title.setAttribute("aria-expanded", i === 0);
    const toggle = () => {
      const open = item.classList.toggle("open");
      title.setAttribute("aria-expanded", open);
    };
    title.addEventListener("click", toggle);
    title.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  });
  /* compact sticky booking CTA on mobile */
  const sb = $(".sidebar-card");
  if (sb) {
    const price = (sb.querySelector(".price-amount")?.textContent || "").trim().split("/")[0].trim();
    const name = ($(".detail-title")?.textContent || "Safari enquiry").trim();
    document.body.insertAdjacentHTML(
      "beforeend",
      `<div id="mobileBook"><div><small>${name.length > 34 ? name.slice(0, 32) + "…" : name}</small><b>${price}</b></div><button data-plan>Enquire Now</button></div>`,
    );
    document.body.classList.add("has-book-bar");
  }
  /* subtle reveal on scroll */
  document
    .querySelectorAll(".related-itineraries-section,.bottom-highlights-wrap,.spread.questions")
    .forEach((el) => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }

  /* ---------- shared chrome: planning band + footer + planner ---------- */
  document.body.insertAdjacentHTML(
    "beforeend",
    `<section class="plan-band"><div class="eyebrow">Custom safari planning</div><h2>Your African adventure <em>starts here.</em></h2><p>Every great journey begins with a dream. Let us turn yours into an unforgettable African safari.</p><div class="actions"><button class="btn-gold" data-plan>Start Planning Your Safari ↗</button><a class="btn-outline" href="${wa}Hello%20Wild%20African%20Nomad" target="_blank" rel="noopener">WhatsApp Us</a></div></section><div id="end"><div>${logo}<p>Private safaris from Arusha, Tanzania.</p><a href="tel:+255668313179">066 831 3179</a><a href="${wa}Hello">WhatsApp Us ↗</a><a href="https://www.instagram.com/africannomadsafari/">Instagram ↗</a></div><div><h3>Explore</h3>${links}${link(["FAQ", "faq"])}</div><div><h3>Journeys</h3>${journeys.map(([n], i) => link([n, paths[i]])).join("")}</div><div><h3>Newsletter</h3><form hidden class="newsletter-lite" id="signup"><input aria-label="Newsletter email" type="email" maxlength="120" required placeholder="Email address"><button>Request signup →</button><p role="status"></p></form><a href="${wa}Please%20subscribe%20me%20to%20your%20newsletter">Request signup via WhatsApp ↗</a><details><summary>Privacy</summary>Sending a request stores your details for our team to respond. Opening WhatsApp shares your draft with WhatsApp under its privacy policy.</details><details><summary>Booking terms</summary>Enquiries are not bookings. Request written payment and cancellation terms before paying.</details></div><div class="footer-legal"><span>© Wild African Nomad Safari · Arusha, Tanzania</span><span>Private safaris · Kilimanjaro treks · Zanzibar escapes</span></div></div><dialog id="planner" aria-labelledby="pTitle"><button aria-label="Close" id="shut">×</button><small></small><h2 id="pTitle"></h2><form></form></dialog>`,
  );
  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="float-actions"><a class="float-btn float-wa" href="${wa}Hello%20Wild%20African%20Nomad" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.83 11.83 0 0 0 12.08 0C5.55 0 .24 5.31.24 11.84c0 2.09.55 4.13 1.6 5.93L.14 24l6.38-1.67a11.82 11.82 0 0 0 5.56 1.41h.01c6.53 0 11.84-5.31 11.84-11.84 0-3.17-1.23-6.14-3.41-8.42ZM12.09 21.7h-.01a9.84 9.84 0 0 1-5.02-1.37l-.36-.21-3.79.99 1.01-3.69-.23-.38a9.84 9.84 0 0 1-1.51-5.2C2.18 6.41 6.62 1.97 12.08 1.97c2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.44 9.81-9.9 9.81Zm5.4-7.36c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.89-.79-1.5-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg></a><a class="float-btn float-tel" href="tel:+255668313179" aria-label="Call Wild African Nomad Safari" title="Call us"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg></a></div>`);
  const box = $("#planner"),
    form = $("#planner form"),
    steps = ["Your journey", "Travel style", "Contact details", "Confirm your enquiry"],
    fields = [
      ["Preferred experience", "Travel dates", "Travelers"],
      ["Budget range (USD)", "Accommodation", "Additional requirements"],
      ["Full name", "Email", "Phone", "Country of residence"],
    ];
  form.innerHTML =
    fields
      .map(
        (group) =>
          `<fieldset>${group.map((f) => `<label>${f}<input name="${f}" maxlength="120" type="${{ Email: "email", Phone: "tel", Travelers: "number" }[f] || "text"}" ${f === "Travelers" ? 'min="1" max="9999" value="2"' : ""} ${f === "Additional requirements" ? "" : "required"}></label>`).join("")}</fieldset>`,
      )
      .join("") +
    '<pre></pre><p role="status"></p><button id="direct" type="button" hidden>Send enquiry</button><button type="button" id="back">← Back</button> <button class="gold">Continue →</button><a class="gold" target="_blank" rel="noopener">Open WhatsApp ↗</a>';
  let step = 0,
    online = false;
  function show(i) {
    $("#direct").hidden = !online || i !== 3;
    $("#planner [role=status]").textContent = "";
    step = i;
    $("#planner small").textContent = `Step ${i + 1} of 4`;
    $("#pTitle").textContent = steps[i];
    Array.from(form.querySelectorAll("fieldset")).forEach((f, j) => (f.disabled = f.hidden = j !== i));
    $("#back").hidden = !i;
    form.querySelector("button.gold").hidden = i === 3;
    form.querySelector("a").hidden = form.querySelector("pre").hidden = i !== 3;
    if (i === 3) {
      const msg = Array.from(form.querySelectorAll("input"), (x) => x.name + ": " + x.value).join("\n");
      form.querySelector("pre").textContent = msg + "\n\nNothing sent yet. If using WhatsApp, press Send there to finish.";
      form.querySelector("a").href = wa + encodeURIComponent(msg);
    }
    box.scrollTop = 0;
    form.querySelector("fieldset:not([hidden]) input")?.focus();
  }
  $("#back").onclick = () => show(step - 1);
  form.onsubmit = (e) => { e.preventDefault(); show(Math.min(3, step + 1)); };
  $("#shut").onclick = () => box.close();
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-plan]");
    if (!b) return;
    menu(false);
    form.querySelector("input").value =
      b.dataset.plan ||
      $(".detail-title,.cover h1,.destination-hero h1")?.textContent ||
      new URLSearchParams(location.search).get("itinerary") ||
      "Private safari";
    box.showModal();
    show(0);
  });
  if (typeof fetch === "function")
  fetch("/api/requests/status")
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data?.available) return;
      online = true;
      document.querySelectorAll("form.newsletter-lite").forEach((f) => (f.hidden = false));
      $("#direct").hidden = step !== 3;
    })
    .catch(() => {});
  async function send(kind, fields) {
    const response = await fetch("/api/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, fields }),
    });
    if (response.status === 400) throw new Error("Check your entries and email address.");
    if (!response.ok || !(await response.json()).saved) throw new Error();
  }
  document.querySelectorAll("form.newsletter-lite").forEach((nl) => {
    nl.onsubmit = async (e) => {
      e.preventDefault();
      const status = nl.querySelector("[role=status]"),
        button = nl.querySelector("button");
      button.disabled = true;
      try {
        const email = nl.querySelector("input[type=email]").value;
        await send("newsletter", { Email: email });
        status.textContent = "Signup request received.";
        nl.reset();
      } catch (error) {
        status.textContent = error.message || "Could not confirm signup. Please use WhatsApp.";
      } finally {
        button.disabled = false;
      }
    };
  });
  const direct = $("#direct");
  direct.onclick = async () => {
    direct.disabled = true;
    $("#back").disabled = true;
    const status = $("#planner [role=status]");
    status.textContent = "Sending…";
    try {
      await send("enquiry", Object.fromEntries([...form.querySelectorAll("input")].map((x) => [x.name, x.value])));
      $("#pTitle").textContent = "Enquiry received";
      status.textContent = "Thank you. Our team will contact you to plan your journey. This is not a confirmed booking.";
      direct.hidden = $("#back").hidden = form.querySelector("pre").hidden = form.querySelector("a").hidden = true;
      form.reset();
      step = 0;
    } catch (error) {
      status.textContent = error.message || "Could not confirm receipt. Please use WhatsApp.";
    } finally {
      direct.disabled = $("#back").disabled = false;
    }
  };
})();
