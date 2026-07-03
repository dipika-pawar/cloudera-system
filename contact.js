const topNav = document.getElementById("topNav");
const scrollToggle = document.getElementById("scrollToggle");
const sideMenu = document.getElementById("sideMenu");
const closeMenu = document.getElementById("closeMenu");

// 1. Scroll Detection
window.addEventListener("scroll", () => {
  if (window.innerWidth > 1024) {
    if (window.scrollY > 80) {
      topNav.classList.add("hidden");
      scrollToggle.classList.add("visible");
    } else {
      topNav.classList.remove("hidden");
      scrollToggle.classList.remove("visible");
      sideMenu.classList.remove("open");
    }
  }
});

// 2. Open Sidebar
scrollToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  sideMenu.classList.add("open");
});

// 3. Close Sidebar
closeMenu.addEventListener("click", () => {
  sideMenu.classList.remove("open");
});

// 4. Close on outside click
document.addEventListener("click", (e) => {
  if (!sideMenu.contains(e.target) && !scrollToggle.contains(e.target)) {
    sideMenu.classList.remove("open");
  }
});

lucide.createIcons();

// Intersection Observer for Scroll Animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 },
);

document
  .querySelectorAll(".fade-up, .slide-left")
  .forEach((el) => observer.observe(el));

//==========================
// contact form
//===========================

document
  .getElementById("contactForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    // १. सबमिट बटण तात्पुरते डिसेबल करा (जेणेकरून युजर वारंवार क्लिक करणार नाही)
    const submitBtn = this.querySelector(".cloudera-btn");
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = "<span>Sending...</span>";
    submitBtn.disabled = true;

    // २. फॉर्ममधून डेटा गोळा करणे
    // खात्री करा की HTML मध्ये 'name' ॲट्रिब्युट आणि हे नाव मॅच होत आहे
    const formData = {
      full_name: this.full_name.value,
      email: this.email.value,
      phone_number: this.phone_number.value,
      subject: this.subject.value,
      message: this.message.value,
    };

    console.log("Sending Data:", formData); // टेस्टिंगसाठी

    try {
      // ३. बॅकएंडला डेटा पाठवणे
      // महत्त्वाचे: URL शेवटी '/submit' असणे अनिवार्य आहे
      const response = await fetch("http://localhost:5000/api/enquiry/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // ४. सर्व्हरकडून आलेला रिस्पॉन्स वाचणे
      const data = await response.json();

      if (response.ok && data.success) {
        // यश आले तर!
        alert("Success: " + data.message);
        this.reset(); // फॉर्म रिकामा करा
      } else {
        // सर्व्हरने एरर पाठवली तर
        alert("Error: " + (data.message || "काहीतरी चूक झाली आहे."));
      }
    } catch (error) {
      // नेटवर्क किंवा सर्व्हर बंद असेल तर
      console.error("Fetch Error:", error);
      alert(
        "सर्व्हरशी संपर्क होऊ शकला नाही. कृपया बॅकएंड सुरू असल्याची खात्री करा.",
      );
    } finally {
      // ५. बटण पुन्हा मूळ स्थितीत आणा
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
    }
  });

// =======================
// footer
// =======================

// Footer links var click kelyas smooth scroll effect (optional)
document.querySelectorAll(".footer-links a").forEach((link) => {
  link.addEventListener("click", function (e) {
    console.log("Navigating to: " + this.innerText);
    // Tumhi yethhe analytics kiwa transition logic l़avu shakta
  });
});

// Reveal Animation (Footer scroll kelyavar halke yeil)
window.addEventListener("scroll", () => {
  const footer = document.querySelector(".main-footer");
  const scrollPosition = window.scrollY + window.innerHeight;

  if (scrollPosition > footer.offsetTop) {
    footer.style.opacity = "1";
    footer.style.transition = "opacity 1s ease-in";
  }
});
