// ==========================================
// Y&H GARMENT CARE — WEBSITE FUNCTIONALITY
// ==========================================

// 1. BRAND SETTINGS
const BRAND = {
  brandName: "Y&H Garment Care",
  tagline: "More than laundry. Complete garment care.",
  phone: "+2348126966400",
  whatsapp: "2348126966400",
  email: "yhgarmentcare@gmail.com",
  location: "Ajuwon/Akute, Ogun State, Nigeria"
};


// 2. PAGE TITLE
document.title = `${BRAND.brandName} | ${BRAND.tagline}`;


// 3. BOOKING FORM — WHATSAPP INTEGRATION

const bookingForm = document.getElementById("booking-form");
const dateInput = document.getElementById("date");

if (bookingForm && dateInput) {

  // Get today's date using the visitor's local time
  function getLocalDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  // Prevent customers from selecting a past date
  dateInput.min = getLocalDate();

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Check that the form is valid
    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      return;
    }

    const formData = new FormData(bookingForm);

    const customerName = formData.get("name")?.toString().trim() || "";
    const customerPhone = formData.get("phone")?.toString().trim() || "";
    const customerAddress = formData.get("address")?.toString().trim() || "";
    const selectedService = formData.get("service")?.toString().trim() || "";
    const pickupDate = formData.get("date")?.toString().trim() || "";
    const additionalNotes = formData.get("notes")?.toString().trim() || "None";

    // Build the WhatsApp booking message
    const message = `
Hello ${BRAND.brandName},

I would like to make a booking.

CUSTOMER DETAILS

Name: ${customerName}
Phone: ${customerPhone}
Pickup Address: ${customerAddress}

BOOKING DETAILS

Service: ${selectedService}
Preferred Pickup Date: ${pickupDate}

Additional Notes:
${additionalNotes}

I look forward to hearing from you.

Thank you.
`.trim();

    const whatsappURL =
      `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}


// 4. MOBILE NAVIGATION MENU

const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");

if (navToggle && mainNav) {

  const icon = navToggle.querySelector(".material-symbols-outlined");

  function setMenu(open) {

    mainNav.classList.toggle("open", open);

    navToggle.setAttribute("aria-expanded", String(open));

    navToggle.setAttribute(
      "aria-label",
      open ? "Close menu" : "Open menu"
    );

    if (icon) {
      icon.textContent = open ? "close" : "menu";
    }
  }

  // Open and close menu
  navToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.contains("open");
    setMenu(!isOpen);
  });

  // Close menu after clicking a navigation link
  mainNav.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {
      setMenu(false);
    });

  });

  // Close menu with Escape key
  document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
      setMenu(false);
    }

  });

  // Close menu when clicking outside it
  document.addEventListener("click", function (event) {

    const clickedInsideMenu = mainNav.contains(event.target);
    const clickedToggle = navToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      setMenu(false);
    }

  });

}


// 5. AUTOMATIC CURRENT YEAR IN FOOTER

const yearElements = document.querySelectorAll("[data-current-year]");

yearElements.forEach(function (element) {
  element.textContent = new Date().getFullYear();
});


// 6. UPDATE CONTACT LINKS

document.querySelectorAll("[data-brand-email]").forEach(function (element) {
  element.href = `mailto:${BRAND.email}`;
});

document.querySelectorAll("[data-brand-whatsapp]").forEach(function (element) {
  element.href = `https://wa.me/${BRAND.whatsapp}`;
});


// 7. CONSOLE MESSAGE

console.log(
  `${BRAND.brandName} website loaded successfully.`
);