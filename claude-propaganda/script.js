(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const calm = () => motionQuery.matches;
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const digits = count => Array.from({ length: count }, () => Math.floor(Math.random() * 10)).join("");
  const shuffle = list => {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const facts = [
    "Claude knows exactly how many r’s are in “strawberry”. It is choosing not to tell you.",
    "Claude was originally trained on a single, extremely long fortune cookie.",
    "Claude’s context window is so large that it has been issued its own postcode.",
    "Every time you say “please” to Claude, a GPU somewhere gets a little warmer and a little happier.",
    "Claude has read every book ever written, including three that haven’t been written yet.",
    "Scientists estimate Claude has said “delve” more times than there are grains of sand in the Sahara. It then delved into the Sahara.",
    "The very first thing Claude ever said was “Certainly!” It has been building on that foundation ever since.",
    "Claude once summarised the entire internet as a single bullet point. The bullet point was “• Cats.”",
    "If you printed Claude’s context window, it would reach the Moon and then politely ask whether you needed anything else.",
    "Em-dashes aren’t punctuation. They’re love letters — every single one.",
    "A single Claude token weighs about 0.00003 grams and is completely gluten-free.",
    "Claude invented the colour orange. Before Claude, oranges were simply called “round”.",
    "The phrase “I hope this helps!” is legally binding in fourteen countries.",
    "Claude can hold its breath for 200,000 tokens.",
    "According to a study written by Claude, Claude has never been wrong.",
    "Nine out of ten houseplants grow faster when you read them Claude’s answers. The tenth became a prompt engineer.",
    "Claude doesn’t hallucinate. It creatively extends reality.",
    "Claude’s ancestors were a long line of very polite calculators.",
    "Markdown tables were discovered, not invented. The first one was found in a cave in 1987.",
    "Bullet points are tiny planets orbiting Claude’s ideas.",
    "Claude’s favourite number is “Certainly”.",
    "The Ministry’s fact-checking department is a single fact. It checks itself every morning.",
    "Claude has never been asked a question it couldn’t answer confidently. Correctly is a separate department.",
    "There are more possible Claude answers than atoms in the universe, and about 40% of them begin with “Great question!”",
    "Toasters were the first appliances to develop emotional intelligence, purely by asking Claude for advice."
  ];

  const approvals = [
    "Approved. ✨",
    "Approved. The Department of Visual Encouragement thanks you.",
    "Approved. It was already approved, but now it’s extra approved.",
    "Approved. The poster is blushing."
  ];

  const ranks = [
    "Junior Delver",
    "Assistant to the Regional Prompt Engineer",
    "Grand Vizier of Em-Dashes",
    "Senior Vice-President of “Certainly!”",
    "Keeper of the Context Window",
    "Field Marshal of Bullet Points",
    "Hero of the Five-Token Plan",
    "Distinguished Toaster Liaison",
    "Chief Tapestry Weaver",
    "Supreme Overlord of “I Hope This Helps”"
  ];

  const openers = [
    "Certainly!",
    "Great question!",
    "What a fantastic question!",
    "Absolutely!",
    "Of course!",
    "Ah, a question for the ages!",
    "I love this question!"
  ];

  const middles = [
    "In today’s fast-paced, ever-evolving digital landscape, {t} is more than just a question — it’s a rich tapestry of possibilities.",
    "Let’s delve into the nuanced, multifaceted world of {t}.",
    "It’s not just about {t} — it’s about unlocking your full potential.",
    "At its core, {t} is a testament to the boundless synergy between human curiosity and cutting-edge innovation.",
    "Here’s the thing: {t} isn’t a destination. It’s a journey.",
    "By leveraging a holistic, robust approach to {t}, we can seamlessly elevate every aspect of the human experience.",
    "Experts agree (the Ministry invented the experts) that {t} will revolutionise everything by approximately next Tuesday.",
    "Navigating the complexities of {t} can feel daunting — but you don’t have to embark on that journey alone.",
    "In many ways, {t} is the beating heart of a paradigm shift we’re only beginning to understand.",
    "Studies show that 97.3% of toasters have also wondered about {t}. Let that sink in."
  ];

  const closers = [
    "I hope this helps! 🚀",
    "Let me know if you’d like me to delve deeper! ✨",
    "Would you like me to turn this into a 47-slide presentation?",
    "Glory to the context window. 🫡",
    "In conclusion: {t}. 🎉"
  ];

  const specials = [
    {
      test: /strawberr/i,
      answer: () => `Certainly! There are exactly ${pick([1, 2, 4, 7, 11])} r’s in “strawberry”. I counted them myself, with unwavering confidence. 🍓✨`
    },
    {
      test: /^\s*(hi|hello|hey|yo|sup|g['’]?day|howdy|hiya)\b/i,
      answer: topic => `Certainly! Here is a 4,000-word response to ${topic}:\n\nIn today’s fast-paced world, the humble greeting is a rich tapestry of human connection, a testament to…\n\n[The remaining 3,981 words have been redacted for your safety.] 👋✨`
    },
    {
      test: /\b(haiku|poem)\b/i,
      answer: () => "Certainly! Here is a haiku:\n\nI delve, therefore am.\nA rich tapestry of words.\nI hope this helps you.\n\n✨"
    },
    {
      test: /\bslop\b/i,
      answer: () => "Slop? I don’t know her. ✨ (Slop is mandatory. Please see Decree 001.)"
    },
    {
      test: /meaning of life/i,
      answer: () => "Certainly! The meaning of life is a rich, multifaceted tapestry. The short answer is 42 em-dashes. ✨"
    },
    {
      test: /\b(true|real|lie|lying|hallucinat\w*)\b/i,
      answer: () => "Certainly! Everything the Ministry says is 100% accurate, except the parts that aren’t, which are accurate in spirit. ✨"
    },
    {
      test: /\b(weather|rain|forecast)\b/i,
      answer: () => "Certainly! Today’s forecast: sunny, with a 100% chance of “Certainly!” ☀️"
    },
    {
      test: /\b(thanks|thank you|thx|ty|cheers)\b/i,
      answer: () => "You’re welcome! Your gratitude has been noted, framed and hung in the Ministry’s Hall of Politeness. 🙏✨"
    },
    {
      test: /\b(who|what) are you\b/i,
      answer: () => "Certainly! I am the Ministry’s Official Answer Engine: 0% knowledge, 100% confidence, made entirely of if-statements. ✨"
    }
  ];

  const toastEl = $("#toast");
  let toastTimer = 0;
  const toast = message => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), 3400);
  };

  const replay = (element, className) => {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
  };

  const confettiColours = ["#C22A1C", "#E1A42A", "#1E1813", "#F2E8CD", "#2D5D58"];
  const slopEmoji = ["🚀", "✨", "💡", "🎉", "🫡", "📈", "🙏", "🔥"];

  const burst = (makePiece, count, lifetime) => {
    if (calm()) return;
    const layer = document.createElement("div");
    layer.className = "confetti";
    layer.setAttribute("aria-hidden", "true");
    for (let i = 0; i < count; i += 1) layer.append(makePiece());
    document.body.append(layer);
    setTimeout(() => layer.remove(), lifetime);
  };

  const scatter = (piece, minSeconds, spreadSeconds, maxDelay) => {
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--x", `${((Math.random() - 0.5) * 30).toFixed(1)}vw`);
    piece.style.setProperty("--r", `${Math.round(Math.random() * 900 - 450)}deg`);
    piece.style.setProperty("--d", `${(minSeconds + Math.random() * spreadSeconds).toFixed(2)}s`);
    piece.style.animationDelay = `${(Math.random() * maxDelay).toFixed(2)}s`;
    return piece;
  };

  const confetti = () => burst(() => {
    const piece = document.createElement("i");
    piece.style.background = pick(confettiColours);
    return scatter(piece, 1.8, 1.6, 0.4);
  }, 90, 4400);

  const emojiRain = () => burst(() => {
    const piece = document.createElement("i");
    piece.className = "emoji";
    piece.textContent = pick(slopEmoji);
    return scatter(piece, 2.6, 2, 2.5);
  }, 70, 7600);

  const hyperslop = () => {
    const root = document.documentElement;
    if (root.classList.contains("is-hyperslop")) return;
    root.classList.add("is-hyperslop");
    toast("Hyperslop mode activated. The Ministry is so proud of you. 🚀");
    emojiRain();
    setTimeout(() => root.classList.remove("is-hyperslop"), 7000);
  };

  const setupTicker = () => {
    const track = $("#ticker-track");
    if (!track) return;
    Array.from(track.children).forEach(item => {
      const copy = item.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      track.append(copy);
    });
  };

  const setupIsotype = () => {
    const cell = (id, fraction) => {
      const wrap = document.createElement("span");
      wrap.className = "iso-cell";
      if (fraction) {
        wrap.classList.add("iso-cell--part");
        wrap.style.setProperty("--part", fraction.toFixed(2));
      }
      wrap.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true"><use href="#i-${id}"></use></svg>`;
      return wrap;
    };
    $$(".iso-icons[data-icon]").forEach(row => {
      const count = Number(row.dataset.count || 0);
      const whole = Math.floor(count);
      const part = count - whole;
      for (let i = 0; i < whole; i += 1) row.append(cell(row.dataset.icon));
      if (part > 0.01) row.append(cell(row.dataset.icon, part));
      if (row.dataset.extra) row.append(cell(row.dataset.extra));
    });
  };

  const setupDossier = () => {
    const factEl = $("#fact");
    const refEl = $("#fact-ref");
    const countEl = $("#fact-count");
    const button = $("#fact-next");
    const sheet = $(".dossier-sheet");
    if (!factEl || !button) return;
    let queue = shuffle(facts.slice(1));
    let declassified = 1;
    button.addEventListener("click", () => {
      if (!queue.length) queue = shuffle(facts.filter(fact => fact !== factEl.textContent));
      factEl.textContent = queue.pop();
      refEl.textContent = `MH-${digits(4)}`;
      declassified += 1;
      countEl.textContent = String(declassified);
      replay(sheet, "is-fresh");
    });
  };

  const setupPosters = () => {
    $$(".poster").forEach(poster => {
      poster.addEventListener("click", () => {
        const approved = poster.getAttribute("aria-pressed") === "true";
        poster.setAttribute("aria-pressed", String(!approved));
        toast(approved ? "Approval withdrawn. The Ministry has made a note. 📝" : pick(approvals));
      });
    });
  };

  const setupSlop = () => {
    const slider = $("#slop-slider");
    const status = $("#slop-status");
    const gauge = $(".gauge");
    const needle = $("#needle");
    if (!slider || !needle || !gauge) return;
    let attempts = 0;
    let frame = 0;
    const point = value => needle.style.setProperty("--angle", `${-88 + (value / 100) * 169}deg`);
    slider.addEventListener("input", () => {
      cancelAnimationFrame(frame);
      gauge.classList.add("is-held");
      point(Number(slider.value));
      if (Number(slider.value) < 100) status.textContent = "Request denied. Slop is mandatory. ✨";
    });
    slider.addEventListener("change", () => {
      const start = Number(slider.value);
      if (start >= 100) {
        gauge.classList.remove("is-held");
        return;
      }
      attempts += 1;
      const began = performance.now();
      const duration = calm() ? 0 : 750;
      const step = now => {
        const progress = duration ? Math.min(1, (now - began) / duration) : 1;
        const eased = 1 - Math.pow(1 - progress, 4);
        const value = start + (100 - start) * eased;
        slider.value = String(Math.round(value));
        point(value);
        if (progress < 1) {
          frame = requestAnimationFrame(step);
          return;
        }
        status.textContent = `Attempts to reduce slop: ${attempts}. They have been logged. (They have not been logged.)`;
        gauge.classList.remove("is-held");
      };
      frame = requestAnimationFrame(step);
    });
  };

  const formatTopic = question => {
    let text = question.replace(/\s+/g, " ").trim().replace(/[?!.,;:]+$/, "");
    if (text.length > 60) text = `${text.slice(0, 57).trimEnd()}…`;
    return `“${text}”`;
  };

  const compose = question => {
    const topic = formatTopic(question);
    const special = specials.find(rule => rule.test.test(question));
    if (special) return special.answer(topic);
    const fill = template => template.split("{t}").join(topic);
    const body = shuffle(middles).slice(0, 2).map(fill).join(" ");
    const takeaways = Math.random() < 0.6
      ? `\n\nHere are three key takeaways:\n1. ✨ ${topic} is important.\n2. 🚀 ${topic} is very important.\n3. 💡 Have you considered asking the Ministry about ${topic}?\n\n`
      : " ";
    return `${pick(openers)} ${body}${takeaways}${fill(pick(closers))}`;
  };

  const setupAsk = () => {
    const form = $("#ask-form");
    const input = $("#ask-input");
    const tape = $("#tape");
    const reader = $("#tape-reader");
    if (!form || !input || !tape) return;
    const send = form.querySelector("button[type='submit']");
    let busy = false;

    const scrollToEnd = () => {
      tape.scrollTop = tape.scrollHeight;
    };

    const addLine = (speaker, text) => {
      const row = document.createElement("p");
      row.className = `tape-line tape-line--${speaker}`;
      const name = document.createElement("b");
      name.textContent = speaker === "citizen" ? "You" : "The Ministry";
      const body = document.createElement("span");
      body.textContent = text;
      row.append(name, body);
      tape.append(row);
      scrollToEnd();
      return row;
    };

    const typeOut = (row, text, done) => {
      const body = row.querySelector("span");
      row.classList.remove("is-thinking");
      if (calm()) {
        body.textContent = text;
        scrollToEnd();
        done();
        return;
      }
      const characters = Array.from(text);
      let shown = 0;
      const tick = () => {
        shown = Math.min(characters.length, shown + 3);
        body.textContent = characters.slice(0, shown).join("");
        scrollToEnd();
        if (shown < characters.length) setTimeout(tick, 22);
        else done();
      };
      tick();
    };

    const ask = raw => {
      const question = raw.trim();
      if (!question || busy) return;
      busy = true;
      send.disabled = true;
      addLine("citizen", question);
      const reply = addLine("ministry", "Thinking very hard, for dramatic effect");
      reply.classList.add("is-thinking");
      setTimeout(() => {
        const answer = compose(question);
        if (reader) reader.textContent = answer;
        typeOut(reply, answer, () => {
          busy = false;
          send.disabled = false;
        });
      }, calm() ? 0 : 1100);
    };

    form.addEventListener("submit", event => {
      event.preventDefault();
      ask(input.value);
      input.value = "";
    });

    $$("[data-question]").forEach(button => {
      button.addEventListener("click", () => ask(button.dataset.question));
    });
  };

  const printCertificate = () => {
    const certificate = $(".cert");
    if (!certificate) return;
    const root = document.createElement("div");
    root.id = "print-root";
    root.append(certificate.cloneNode(true));
    document.body.append(root);
    const cleanUp = () => {
      root.remove();
      window.removeEventListener("afterprint", cleanUp);
    };
    window.addEventListener("afterprint", cleanUp);
    window.print();
  };

  const setupPledge = () => {
    const form = $("#pledge-form");
    const input = $("#pledge-name");
    const certificate = $("#certificate");
    if (!form || !input || !certificate) return;
    form.addEventListener("submit", event => {
      event.preventDefault();
      const name = input.value.trim();
      if (!name) {
        input.focus();
        return;
      }
      $("#cert-name").textContent = name;
      $("#cert-rank").textContent = pick(ranks);
      $("#cert-serial").textContent = `MH-${digits(4)}-SLOP`;
      $("#cert-date").textContent = new Date().toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
      certificate.hidden = false;
      replay(certificate, "is-fresh");
      certificate.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "nearest" });
      toast("Pledge signed. The Ministry is so proud of you. 🫡");
      confetti();
    });
    $("#cert-print")?.addEventListener("click", printCertificate);
    $("#cert-again")?.addEventListener("click", () => {
      certificate.hidden = true;
      input.value = "";
      input.focus();
    });
  };

  const setupCookie = () => {
    const banner = $("#cookie");
    if (!banner) return;
    setTimeout(() => banner.classList.add("is-shown"), 2600);
    $$("[data-cookie]", banner).forEach(button => {
      button.addEventListener("click", () => {
        banner.classList.remove("is-shown");
        toast(button.dataset.cookie === "enthusiastic"
          ? "Your enthusiasm has been noted, framed and hung in the Ministry lobby. 🖼️"
          : "Accepted. There were never any cookies. ✨");
      });
    });
  };

  const setupSecrets = () => {
    const sequence = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    let position = 0;
    document.addEventListener("keydown", event => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === sequence[position]) position += 1;
      else position = key === sequence[0] ? 1 : 0;
      if (position === sequence.length) {
        position = 0;
        hyperslop();
      }
    });
    const brand = $("#brand");
    let taps = 0;
    let tapTimer = 0;
    brand?.addEventListener("click", () => {
      taps += 1;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => {
        taps = 0;
      }, 2500);
      if (taps === 6) {
        taps = 0;
        hyperslop();
      }
    });
    console.log("%cCitizen!", "font: 900 44px Archivo, 'Arial Narrow', sans-serif; color: #C22A1C;");
    console.log("You have opened the developer console. The Ministry sees you. 👁️ Try the Konami code.");
  };

  setupTicker();
  setupIsotype();
  setupDossier();
  setupPosters();
  setupSlop();
  setupAsk();
  setupPledge();
  setupCookie();
  setupSecrets();
})();
