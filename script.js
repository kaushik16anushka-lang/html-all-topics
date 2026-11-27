// Page load hone ke baad hi code chalao
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Canvas drawing ---------- */
  const canvas = document.getElementById("myCanvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#1f6f5c";
    ctx.fillRect(10, 10, 100, 40);
    ctx.fillStyle = "#ffe58a";
    ctx.beginPath();
    ctx.arc(90, 30, 15, 0, Math.PI * 2);
    ctx.fill();
  }

  /* ---------- 2. Template element ka use ---------- */
  const tpl = document.getElementById("tpl");
  const embedSection = document.getElementById("embed");
  if (tpl && embedSection) {
    embedSection.appendChild(tpl.content.cloneNode(true));
  }

  /* ---------- 3. Active navigation link (scroll par highlight) ---------- */
  const navLinks = document.querySelectorAll("nav a");
  const sections = document.querySelectorAll("main > section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === "#" + entry.target.id;
            link.style.background = active ? "#ffffff" : "";
            link.style.color = active ? "#164f42" : "";
          });
        }
      });
    },
    { threshold: 0.4 }
  );
  sections.forEach((section) => observer.observe(section));

  /* ---------- 4. Form handling ---------- */
  const form = document.querySelector("form");
  const output = document.querySelector("output");
  const range = document.getElementById("rng");

  // Range slider ki live value dikhao
  if (range && output) {
    range.addEventListener("input", () => {
      output.textContent = "Range value: " + range.value;
    });
  }

  // Form submit (page reload roko aur data dikhao)
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const data = new FormData(form);
      const name = data.get("name") || "friend";
      const hobbies = data.getAll("hobby").join(", ") || "none";

      if (output) {
        output.textContent =
          "Thanks, " + name + "! Country: " + data.get("country") +
          ", Hobbies: " + hobbies;
      }
      console.log(Object.fromEntries(data.entries()));
    });

    // Reset par output saaf karo
    form.addEventListener("reset", () => {
      if (output) output.textContent = "Output element";
    });
  }

  /* ---------- 5. Password dikhane / chhupane ka button ---------- */
  const pw = document.getElementById("pw");
  if (pw) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.textContent = "Show";
    toggle.style.marginLeft = ".5rem";
    pw.insertAdjacentElement("afterend", toggle);

    toggle.addEventListener("click", () => {
      const hidden = pw.type === "password";
      pw.type = hidden ? "text" : "password";
      toggle.textContent = hidden ? "Hide" : "Show";
    });
  }

  /* ---------- 6. "Plain button" ka click ---------- */
  const plainButton = document.querySelector('button[type="button"]');
  if (plainButton) {
    plainButton.addEventListener("click", () => {
      alert("Plain button clicked at " + new Date().toLocaleTimeString());
    });
  }

  /* ---------- 7. Dialog ko close karne ka button ---------- */
  const dialog = document.querySelector("dialog");
  if (dialog) {
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "Close dialog";
    dialog.appendChild(closeBtn);
    closeBtn.addEventListener("click", () => dialog.close());

    // Dialog dobara kholne ke liye button
    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.textContent = "Open dialog";
    dialog.insertAdjacentElement("afterend", openBtn);
    openBtn.addEventListener("click", () => dialog.show());
  }

  /* ---------- 8. Details/summary ka event ---------- */
  const details = document.querySelector("details");
  if (details) {
    details.addEventListener("toggle", () => {
      console.log("Details is now " + (details.open ? "open" : "closed"));
    });
  }

  /* ---------- 9. Editable div ka live character count ---------- */
  const editable = document.getElementById("unique");
  if (editable) {
    const counter = document.createElement("small");
    editable.insertAdjacentElement("afterend", counter);
    const update = () => {
      counter.textContent = "Characters: " + editable.textContent.trim().length;
    };
    editable.addEventListener("input", update);
    update();
  }

  /* ---------- 10. Back to top button ---------- */
  const topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.textContent = "Top";
  Object.assign(topBtn.style, {
    position: "fixed",
    right: "1rem",
    bottom: "1rem",
    display: "none",
    zIndex: "10"
  });
  document.body.appendChild(topBtn);

  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 400 ? "block" : "none";
  });
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 11. Footer mein current year ---------- */
  const footerText = document.querySelector("body > footer p");
  if (footerText) {
    footerText.innerHTML =
      "&copy; " + new Date().getFullYear() + " HTML Reference. Built with HTML5.";
  }

  console.log("Page loaded and script is running");
});

  

