(() => {
  const $ = (s) => document.querySelector(s),
    page = document.body.dataset.page,
    home = page === "index",
    wa = "https://wa.me/255668313179?text=",
    google = "https://www.google.com/search?q=African+Nomad+Safari+reviews",
    trip = "https://www.tripadvisor.com/Search?q=African%20Nomad%20Safari";
  const places = [
    [
      "Serengeti National Park",
      "serengeti-national-park",
      34,
      "Follow big cats across the plains.",
    ],
    [
      "Ngorongoro Crater",
      "ngorongoro-conservation-area",
      8,
      "Look for grazing herds on the crater floor.",
    ],
    [
      "Tarangire National Park",
      "tarangire-national-park",
      1,
      "Elephant trails among ancient baobabs.",
    ],
    ["Zanzibar Island", "zanzibar", 36, "Stone Town lanes and coral sands."],
    ["Mount Kilimanjaro", "trek", 30, "Trek from rainforest to alpine desert."],
    [
      "Ruaha National Park",
      "ruaha",
      3,
      "Quiet tracks along the Great Ruaha River.",
    ],
    [
      "Nyerere National Park",
      "nyerere",
      5,
      "Watch hippos from the Rufiji River.",
    ],
  ];
  const logo =
      '<a href="index.html"><img class="mark" src="field/logo.png" alt="Wild African Nomad"></a>',
    link = ([name, path]) => `<a href="${path}.html">${name}</a>`,
    plan =
      '<button class="gold" data-plan>Plan Your Safari <span>↗</span></button>',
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
    `<section class="spread" id="safaris"><div class="kicker">The collection</div><h2>Signature safari experiences</h2><div class="tiles">${ids
      .map((i) => {
        const [n, p, d] = journeys[i];
        return `<article><a href="${paths[i]}.html">${photo(pics[i])}</a><small>From ${p} USD</small><h3>${n}</h3><p>${d}</p>${i < 3 ? `<p class="variant">Related itinerary from ${["$2,173", "$1,599", "$2,760"][i]} · Route and stays may differ</p>` : ""}<div><a href="${paths[i]}.html">View Itinerary →</a> <button data-plan="${n}">Plan This Safari</button></div></article>`;
      })
      .join(
        "",
      )}</div><a class="gold" href="tours.html${page === "trek" ? "?type=trekking" : ""}">${page === "trek" ? "Compare all trekking routes" : "All safari packages"} →</a></section>`;
  const faq = `<section class="spread questions"><h2>Safari questions</h2>${[
    [
      "When should I travel?",
      "June to October generally brings dry tracks and wildlife gathering at water. For green landscapes and newborn wildebeest, ask about the southern Serengeti early in the year. Migration dates vary.",
    ],
    [
      "Where will I stay?",
      "Tell us whether you prefer tented camps, lodges or luxury accommodation. Ask for a night-by-night list and availability for your dates before booking.",
    ],
    [
      "Can I change the route?",
      "Yes. Share your dates, interests and pace in the planner. A local specialist can adapt the stops and transfers.",
    ],
    [
      "How do I confirm the price?",
      "Request a written quote for your group size, travel season and accommodation. Check park fees, flights, payment and cancellation terms before confirming.",
    ],
  ]
    .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
    .join("")}</section>`;
  const atlas = `<section class="spread"><div class="kicker">Where to go</div><h2>Explore our destinations</h2><div class="atlas">${places.map(([n, u, i, d]) => `<a href="${u}.html">${photo(i)}<div><h3>${n}</h3>${d}<br><small>Explore destination ↗</small></div></a>`).join("")}</div></section>`;
  const main = $("#discover");
  if (home) {
    main.innerHTML = `<div class="proof"><a href="${trip}"><strong>4.9/5</strong>TripAdvisor</a><a href="${google}"><strong>4.8/5</strong>Google Reviews</a><div><strong>4,500+</strong>Traveler reviews</div><div><strong>Since 2017</strong>Based in Arusha, Tanzania</div></div>${atlas}${cards([0, 1, 2, 3, 4, 5])}<section class="pair">${photo(23)}<div><div class="kicker">Our difference</div><h2>Why travel with Wild African Nomad?</h2><p>Our specialists in Arusha plan your journey from the first transfer to the last night in camp. We select stays to suit your pace and stay in touch as you travel.</p><p>On a private safari, your professional guide and dedicated vehicle give you time to linger at a sighting or take a quieter track.</p><a href="about.html">Meet the team →</a></div></section><section class="spread"><div class="kicker">Field notes</div><h2>The safari experience</h2><div class="tiles">${[
      [28, "First light on a game drive"],
      [22, "In the path of the herds"],
      [36, "A slow afternoon on Zanzibar"],
    ]
      .map(([i, c]) => `<div>${photo(i)}${c}</div>`)
      .join(
        "",
      )}</div></section><section class="pair">${photo(32)}<div><div class="kicker">Guest stories</div><div id="quote" aria-live="polite"></div><button id="nextStory">Next review →</button></div></section>`;
    let j = 0;
    ($("#nextStory").onclick = () => {
      const [n, date, text, source] = stories[j++ % stories.length];
      $("#quote").innerHTML =
        `<h3>${n}</h3>★★★★★ · ${date} · <a href="${source === "Google" ? google : trip}">${source}</a><p>“${text}”</p>`;
    })();
    let k = 0;
    const slides = [
      [26, "Serengeti National Park"],
      [29, "Savannah sunset"],
      [30, "Mount Kilimanjaro"],
      [36, "Zanzibar Island"],
    ];
    document.querySelectorAll(".controls button").forEach(
      (b, i) =>
        (b.onclick = () => {
          k = (k + (i ? 1 : 3)) % 4;
          $("#scene").src = `field/${slides[k][0]}.webp`;
          $("#scene").alt = slides[k][1];
          $(".controls span").textContent = slides[k][1] + ", Tanzania";
          $(".controls b").textContent = "0" + (k + 1);
          $(".controls i").style.setProperty("--slide", k * 25 + "%");
        }),
    );
  } else if (page) {
    const routes = {
      machame: [
        "Machame Gate & rainforest",
        "Shira Plateau",
        "Lava Tower to Barranco",
        "Karanga Valley",
        "Barafu Camp",
        "Uhuru Peak & descent",
        "Mweka Gate",
      ],
      south: [
        "Nyerere · Rufiji boat safari",
        "Game drives in Nyerere",
        "Transfer toward Ruaha",
        "Ruaha · baobabs and river tracks",
        "Return transfer",
      ],
      island: [
        "Stone Town · old quarter",
        "Spice plantations",
        "Nungwi · beach days",
        "Departure",
      ],
    };
    const [pic, text] = {
      kenya: [
        22,
        "Follow the herds through the Masai Mara with a private guide. Ask us to combine Kenya’s grasslands with Tanzania’s northern circuit.",
      ],
      trek: [
        30,
        "Choose your path to Uhuru Peak. Compare forest approaches, high camps and time to acclimatize.",
      ],
      zanzibar: [
        36,
        "Walk the old streets of Stone Town before heading north to the white sands of Nungwi.",
      ],
      ruaha: [
        3,
        "Follow elephant tracks between baobabs and watch for predators near the Great Ruaha River in the dry season.",
      ],
      nyerere: [
        5,
        "Explore southern Tanzania by water and road. Look for hippos along the Rufiji and wild dogs on early drives.",
      ],
      faq: [28, ""],
    }[page] || [pics[paths.indexOf(page)], journeys[paths.indexOf(page)][2]];
    $(".cover").style.backgroundImage =
      `linear-gradient(#0002,#0009),url(field/${pic}.webp)`;
    const stops = routes[page];
    main.innerHTML =
      (text
        ? `<section class="spread questions"><p>${text}</p>${stops ? `<h2>Suggested route</h2><small>From ${journeys[paths.indexOf(page)][1]} USD · Confirm daily schedule and inclusions with your guide</small>${stops.map((s, i) => `<p>0${i + 1}　${s}</p>`).join("")}` : page === "kenya" ? link(["Explore Masai Mara →", "masai-mara-national-reserve"]) : page === "trek" ? link(["Mountain guide →", "kilimanjaro-mountain"]) : ""}<br>${plan}</section>`
        : "") +
      (page === "kenya" || page === "faq"
        ? ""
        : cards(
            { trek: [3], zanzibar: [4, 0], ruaha: [5], nyerere: [5] }[page] || [
              0, 1, 2,
            ],
          )) +
      faq;
  } else {
    const inquiry = $(".inquiry-form-fields");
    if (inquiry) {
      inquiry.outerHTML = plan;
      const points = [
        ["Arusha", 285, 115],
        ["Tarangire", 215, 190],
        ["Manyara", 166, 134],
        ["Serengeti", 63, 31],
        ["Ngorongoro", 128, 87],
        ["Zanzibar", 405, 272],
        ["Kilimanjaro", 369, 75],
        ["Moshi", 365, 127],
        ["Mikumi", 254, 278],
      ];
      const days = [...document.querySelectorAll(".day-title")];
      const stops = days
        .flatMap((day) =>
          points.filter(([name]) => day.textContent.includes(name)),
        )
        .filter((point, i, all) => point !== all[i - 1]);
      if (stops.length > 1) {
        const unique = [...new Set(stops)];
        $(".itinerary-section")?.insertAdjacentHTML(
          "beforebegin",
          `<details class="route"><summary>Route map · ${unique.length} stops</summary><svg viewBox="0 0 480 310" role="img" aria-label="Schematic itinerary route"><path fill="#d4e5df" d="M480 125L385 236L365 310H480Z"/><polyline fill="none" stroke="#a06d27" stroke-width="2" stroke-dasharray="5 4" points="${stops.map(([, x, y]) => `${x},${y}`).join(" ")}"/>${unique.map(([name, x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#183d32"/><text x="${x}" y="${y - 12}" text-anchor="middle">${name}</text>`).join("")}</svg><p>${stops.map(([n]) => n).join(" → ")} · Not to scale</p></details>`,
        );
      }
      $(".detail-grid")?.parentElement.insertAdjacentHTML("afterend", faq);
    }

    if ($(".blog-grid"))
      $(".blog-grid")
        .closest(".container")
        ?.insertAdjacentHTML("afterend", atlas);
    if ($(".tours-catalog"))
      $(".page-banner h1").textContent = "Tanzania safari tours";
  }
  document.body.insertAdjacentHTML(
    "beforeend",
    `<section class="invitation"><h2>Your African Adventure Starts Here.</h2><p>Every great journey begins with a dream. Let us turn yours into an unforgettable African safari.</p><button class="gold" data-plan>Start Planning Your Safari ↗</button></section><div id="end"><div>${logo}<p>Private safaris from Arusha, Tanzania.</p><a href="tel:+255668313179">+255 668 313 179</a><a href="${wa}Hello">WhatsApp Us ↗</a><a href="https://www.instagram.com/africannomadsafari/">Instagram ↗</a></div><div><h3>Explore</h3>${links}${link(["FAQ", "faq"])}</div><div><h3>Journeys</h3>${journeys.map(([n], i) => link([n, paths[i]])).join("")}</div><div><h3>Newsletter</h3><form hidden id="signup"><input aria-label="Newsletter email" type="email" maxlength="120" required placeholder="Email address"><button>Request signup →</button><p role="status"></p></form><a href="${wa}Please%20subscribe%20me%20to%20your%20newsletter">Request signup via WhatsApp ↗</a><details><summary>Privacy</summary>Sending a request stores your details for our team to respond. Opening WhatsApp shares your draft with WhatsApp under its privacy policy.</details><details><summary>Booking terms</summary>Enquiries are not bookings. Request written payment and cancellation terms before paying.</details></div></div><dialog id="planner" aria-labelledby="pTitle"><button aria-label="Close" id="shut">×</button><small></small><h2 id="pTitle"></h2><form></form></dialog>`,
  );
  const box = $("#planner"),
    form = $("#planner form"),
    steps = [
      "Your journey",
      "Travel style",
      "Contact details",
      "Confirm your enquiry",
    ],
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
    Array.from(form.querySelectorAll("fieldset")).forEach(
      (f, j) => (f.disabled = f.hidden = j !== i),
    );
    $("#back").hidden = !i;
    form.querySelector("button.gold").hidden = i === 3;
    form.querySelector("a").hidden = form.querySelector("pre").hidden = i !== 3;
    if (i === 3) {
      const msg = Array.from(
        form.querySelectorAll("input"),
        (x) => x.name + ": " + x.value,
      ).join("\n");
      form.querySelector("pre").textContent =
        msg +
        "\n\nNothing sent yet. If using WhatsApp, press Send there to finish.";
      form.querySelector("a").href = wa + encodeURIComponent(msg);
    }
    box.scrollTop = 0;
    form.querySelector("fieldset:not([hidden]) input")?.focus();
  }
  $("#back").onclick = () => show(step - 1);
  form.onsubmit = (e) => {
    e.preventDefault();
    show(Math.min(3, step + 1));
  };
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
  const signup = $("#signup"),
    direct = $("#direct");
  fetch("/api/requests/status")
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data?.available) return;
      online = true;
      signup.hidden = false;
      direct.hidden = step !== 3;
    })
    .catch(() => {});
  async function send(kind, fields) {
    const response = await fetch("/api/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, fields }),
    });
    if (response.status === 400)
      throw new Error("Check your entries and email address.");
    if (!response.ok || !(await response.json()).saved) throw new Error();
  }
  signup.onsubmit = async (e) => {
    e.preventDefault();
    const status = $("#signup p"),
      button = $("#signup button");
    button.disabled = true;
    try {
      await send("newsletter", { Email: $("#signup input").value });
      status.textContent = "Signup request received.";
      signup.reset();
    } catch (error) {
      status.textContent =
        error.message || "Could not confirm signup. Please use WhatsApp.";
    } finally {
      button.disabled = false;
    }
  };
  direct.onclick = async () => {
    direct.disabled = true;
    $("#back").disabled = true;
    const status = $("#planner [role=status]");
    status.textContent = "Sending…";
    try {
      await send(
        "enquiry",
        Object.fromEntries(
          [...form.querySelectorAll("input")].map((x) => [x.name, x.value]),
        ),
      );
      $("#pTitle").textContent = "Enquiry received";
      status.textContent =
        "Thank you. Our team will contact you to plan your journey. This is not a confirmed booking.";
      direct.hidden =
        $("#back").hidden =
        form.querySelector("pre").hidden =
        form.querySelector("a").hidden =
          true;
      form.reset();
      step = 0;
    } catch (error) {
      status.textContent =
        error.message || "Could not confirm receipt. Please use WhatsApp.";
    } finally {
      direct.disabled = $("#back").disabled = false;
    }
  };
})();
