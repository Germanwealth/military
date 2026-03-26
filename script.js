const personnelRecords = [
  {
    id: "NGA-44821",
    fullName: "Capt. Michael Adebayo",
    rank: "Captain",
    unit: "1st Mechanized Division",
    serviceId: "NA-21458",
    status: "Active Deployment",
    image: createPlaceholderImage("Capt. Michael Adebayo", "1st Mechanized Division")
  },
  {
    id: "NGA-44822",
    fullName: "Maj. Hassan Suleiman",
    rank: "Major",
    unit: "3rd Armored Brigade",
    serviceId: "NA-19842",
    status: "Forward Operations",
    image: createPlaceholderImage("Maj. Hassan Suleiman", "3rd Armored Brigade")
  },
  {
    id: "NGA-44823",
    fullName: "Lt. Chukwuemeka Obi",
    rank: "Lieutenant",
    unit: "Signals Command",
    serviceId: "NA-24671",
    status: "Communications Support",
    image: createPlaceholderImage("Lt. Chukwuemeka Obi", "Signals Command")
  },
  {
    id: "NGA-44824",
    fullName: "WO Grace Okon",
    rank: "Warrant Officer",
    unit: "Medical Response Corps",
    serviceId: "NA-17309",
    status: "Field Medical Rotation",
    image: createPlaceholderImage("WO Grace Okon", "Medical Response Corps")
  },
  {
    id: "NGA-44825",
    fullName: "Sgt. Ibrahim Musa",
    rank: "Sergeant",
    unit: "Logistics Support Command",
    serviceId: "NA-26790",
    status: "Operational Support",
    image: createPlaceholderImage("Sgt. Ibrahim Musa", "Logistics Support Command")
  },
  {
    id: "NGA-44826",
    fullName: "Col. Amina Yusuf",
    rank: "Colonel",
    unit: "Defence Headquarters Liaison",
    serviceId: "NA-11876",
    status: "Strategic Command Duty",
    image: createPlaceholderImage("Col. Amina Yusuf", "Defence Headquarters")
  }
];

const trackingRecords = {
  "MVP-2026-1048": { status: "Pending Review", note: "Application has been received and is awaiting initial administrative review." },
  "MVP-2026-2091": { status: "Under Verification", note: "Applicant details and supporting information are being checked in this demo flow." },
  "MVP-2026-3347": { status: "Approved", note: "The leave request has passed review and the applicant has been marked as successful." },
  "MVP-2026-4475": { status: "Rejected", note: "The demo application did not meet the current verification criteria." }
};

const state = {
  selectedPersonnel: null,
  currentStep: 1,
  paymentMethod: "Card",
  generatedReference: ""
};

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const searchInput = document.getElementById("personnelSearch");
const searchBtn = document.getElementById("searchBtn");
const searchResults = document.getElementById("searchResults");
const searchLoading = document.getElementById("searchLoading");
const personnelModal = document.getElementById("personnelModal");
const personnelModalContent = document.getElementById("personnelModalContent");
const successModal = document.getElementById("successModal");
const successModalContent = document.getElementById("successModalContent");
const selectedPersonnelCard = document.getElementById("selectedPersonnelCard");
const applicationForm = document.getElementById("applicationForm");
const formSteps = [...document.querySelectorAll(".form-step")];
const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");
const prevStepBtn = document.getElementById("prevStep");
const nextStepBtn = document.getElementById("nextStep");
const submitApplicationBtn = document.getElementById("submitApplication");
const fileInput = document.getElementById("supportingDoc");
const fileName = document.getElementById("fileName");
const paymentOptions = [...document.querySelectorAll(".payment-option")];
const paymentBtn = document.getElementById("paymentBtn");
const paymentStatusBox = document.getElementById("paymentStatusBox");
const trackingInput = document.getElementById("trackingInput");
const trackBtn = document.getElementById("trackBtn");
const trackingLoading = document.getElementById("trackingLoading");
const trackingResult = document.getElementById("trackingResult");
const faqButtons = [...document.querySelectorAll(".faq-question")];
const contactBtn = document.getElementById("contactBtn");

initialize();

function initialize() {
  bindNavigation();
  bindSearch();
  bindModalClose();
  bindFormFlow();
  bindPayment();
  bindTracking();
  bindFaq();
  bindContactDemo();
  renderPersonnelResults(personnelRecords);
  updateFormStep();
  setupRevealAnimations();
}

function bindNavigation() {
  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });
}

function bindSearch() {
  searchBtn.addEventListener("click", handleSearch);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSearch();
    }
  });
}

function handleSearch() {
  const query = searchInput.value.trim().toLowerCase();
  searchLoading.hidden = false;
  searchResults.innerHTML = "";

  window.setTimeout(() => {
    const matches = personnelRecords.filter((record) =>
      record.fullName.toLowerCase().includes(query)
    );

    searchLoading.hidden = true;
    renderPersonnelResults(query ? matches : personnelRecords);
  }, 700);
}

function renderPersonnelResults(records) {
  if (!records.length) {
    searchResults.innerHTML = `
      <div class="status-card">
        <strong>No matching personnel found</strong>
        <p>Try another name or clear the search to view all demo personnel records.</p>
      </div>
    `;
    return;
  }

  searchResults.innerHTML = records.map((record) => `
    <article class="personnel-card">
      <img class="personnel-thumb" src="${record.image}" alt="${record.fullName} placeholder portrait">
      <div class="personnel-body">
        <span class="badge-subtle">${record.rank}</span>
        <h3>${record.fullName}</h3>
        <div class="personnel-meta"><span>Unit</span><strong>${record.unit}</strong></div>
        <div class="personnel-meta"><span>Service ID</span><strong>${record.serviceId}</strong></div>
        <div class="personnel-meta"><span>Status</span><strong>${record.status}</strong></div>
        <button class="btn btn-primary btn-block" type="button" data-personnel-id="${record.id}">
          View and Confirm
        </button>
      </div>
    </article>
  `).join("");

  document.querySelectorAll("[data-personnel-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const record = personnelRecords.find((item) => item.id === button.dataset.personnelId);
      if (record) openPersonnelModal(record);
    });
  });
}

function openPersonnelModal(record) {
  personnelModalContent.innerHTML = `
    <div class="modal-profile">
      <img src="${record.image}" alt="${record.fullName} placeholder portrait">
      <div>
        <span class="badge-subtle">Personnel Confirmation</span>
        <h2 id="personnelModalTitle">${record.fullName}</h2>
        <div class="modal-meta"><span>Rank</span><strong>${record.rank}</strong></div>
        <div class="modal-meta"><span>Service ID</span><strong>${record.serviceId}</strong></div>
        <div class="modal-meta"><span>Unit</span><strong>${record.unit}</strong></div>
        <div class="modal-meta"><span>Deployment Status</span><strong>${record.status}</strong></div>
        <p>
          This profile is part of the front-end demo dataset only. Confirming this record will only
          update the prototype interface and will not contact any external system.
        </p>
        <button class="btn btn-primary" type="button" id="confirmPersonnelBtn">Confirm and Continue</button>
      </div>
    </div>
  `;

  openModal(personnelModal);

  document.getElementById("confirmPersonnelBtn").addEventListener("click", () => {
    state.selectedPersonnel = record;
    selectedPersonnelCard.innerHTML = `
      <span class="badge-subtle">Selected Personnel</span>
      <h3>${record.fullName}</h3>
      <div class="selected-personnel-meta"><span>Rank</span><strong>${record.rank}</strong></div>
      <div class="selected-personnel-meta"><span>Service ID</span><strong>${record.serviceId}</strong></div>
      <div class="selected-personnel-meta"><span>Unit</span><strong>${record.unit}</strong></div>
      <div class="selected-personnel-meta"><span>Status</span><strong>${record.status}</strong></div>
    `;
    closeModal(personnelModal);
    document.getElementById("application")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function bindModalClose() {
  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-close-modal]")) {
      closeModal(personnelModal);
      closeModal(successModal);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal(personnelModal);
      closeModal(successModal);
    }
  });
}

function openModal(modal) {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal.is-open")) {
    document.body.style.overflow = "";
  }
}

function bindFormFlow() {
  prevStepBtn.addEventListener("click", () => {
    if (state.currentStep > 1) {
      state.currentStep -= 1;
      updateFormStep();
    }
  });

  nextStepBtn.addEventListener("click", () => {
    if (validateCurrentStep()) {
      state.currentStep += 1;
      updateFormStep();
    }
  });

  applicationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateCurrentStep()) return;

    state.generatedReference = generateReference();

    // Backend/API integration would submit the application payload here later.
    successModalContent.innerHTML = `
      <div class="success-state">
        <div class="success-mark">✓</div>
        <span class="badge-subtle">Demo Submission Complete</span>
        <h2 id="successModalTitle">Application simulated successfully</h2>
        <p>
          Your demo reference number is <strong>${state.generatedReference}</strong>.
          No data has been transmitted to a live backend.
        </p>
        <a href="#payment" class="btn btn-primary" data-close-modal>Continue to Payment Simulation</a>
      </div>
    `;
    openModal(successModal);
    applicationForm.reset();
    fileName.textContent = "No file selected";
    clearFieldErrors();
    state.currentStep = 1;
    updateFormStep();
  });

  fileInput.addEventListener("change", () => {
    fileName.textContent = fileInput.files?.[0]?.name || "No file selected";
  });
}

function updateFormStep() {
  formSteps.forEach((step) => {
    step.classList.toggle("active", Number(step.dataset.step) === state.currentStep);
  });

  progressLabel.textContent = `Step ${state.currentStep} of 3`;
  progressFill.style.width = `${(state.currentStep / 3) * 100}%`;
  prevStepBtn.hidden = state.currentStep === 1;
  nextStepBtn.hidden = state.currentStep === 3;
  submitApplicationBtn.hidden = state.currentStep !== 3;
}

function validateCurrentStep() {
  clearFieldErrors();
  if (!state.selectedPersonnel) {
    selectedPersonnelCard.innerHTML = `
      <span class="badge-subtle">Selected Personnel</span>
      <h3>Personnel confirmation required</h3>
      <p>Select a personnel record from the search section before continuing with the request form.</p>
    `;
    document.getElementById("search")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return false;
  }

  const currentFields = formSteps
    .find((step) => Number(step.dataset.step) === state.currentStep)
    .querySelectorAll("[required]");

  let isValid = true;

  currentFields.forEach((field) => {
    const wrapper = field.closest(".field");
    const errorText = wrapper?.querySelector(".error-text");
    let message = "";

    if (!field.value.trim()) {
      message = "This field is required.";
    } else if (field.type === "email" && !/^\S+@\S+\.\S+$/.test(field.value.trim())) {
      message = "Enter a valid email address.";
    }

    if (message && wrapper && errorText) {
      wrapper.classList.add("error");
      errorText.textContent = message;
      isValid = false;
    }
  });

  return isValid;
}

function clearFieldErrors() {
  document.querySelectorAll(".field.error").forEach((field) => field.classList.remove("error"));
  document.querySelectorAll(".error-text").forEach((node) => {
    node.textContent = "";
  });
}

function bindPayment() {
  paymentOptions.forEach((option) => {
    option.addEventListener("click", () => {
      paymentOptions.forEach((button) => button.classList.remove("active"));
      option.classList.add("active");
      state.paymentMethod = option.dataset.method;
      paymentStatusBox.innerHTML = `
        <strong>${state.paymentMethod} Selected</strong>
        <p>This remains a front-end payment simulation with no external processing.</p>
      `;
    });
  });

  paymentBtn.addEventListener("click", () => {
    paymentStatusBox.innerHTML = `
      <strong>Processing Demo Payment...</strong>
      <p>Please wait while the front-end simulation completes.</p>
    `;

    window.setTimeout(() => {
      paymentStatusBox.innerHTML = `
        <strong>Payment Simulation Successful</strong>
        <p>${state.paymentMethod} demo completed. No charge was made and no gateway was contacted.</p>
      `;
      successModalContent.innerHTML = `
        <div class="success-state">
          <div class="success-mark">✓</div>
          <span class="badge-subtle">Simulation Complete</span>
          <h2 id="successModalTitle">Dummy payment successful</h2>
          <p>The payment stage was completed visually for presentation purposes only.</p>
        </div>
      `;
      openModal(successModal);
    }, 900);
  });
}

function bindTracking() {
  trackBtn.addEventListener("click", handleTrackingLookup);
  trackingInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleTrackingLookup();
    }
  });
}

function handleTrackingLookup() {
  const reference = trackingInput.value.trim().toUpperCase();
  trackingLoading.hidden = false;
  trackingResult.className = "status-card";
  trackingResult.innerHTML = "<strong>Searching</strong><p>Looking up your demo reference record.</p>";

  window.setTimeout(() => {
    const record = trackingRecords[reference];
    trackingLoading.hidden = true;

    if (!record) {
      trackingResult.innerHTML = `
        <strong>Reference not found</strong>
        <p>No demo tracking record matches that number. Try MVP-2026-1048 or MVP-2026-3347.</p>
      `;
      return;
    }

    const statusClass = getStatusClass(record.status);
    trackingResult.classList.add(statusClass);
    trackingResult.innerHTML = `
      <strong>${record.status}</strong>
      <p>${record.note}</p>
      <p><strong>Reference:</strong> ${reference}</p>
    `;
  }, 850);
}

function getStatusClass(status) {
  if (status === "Pending Review") return "pending";
  if (status === "Under Verification") return "verification";
  if (status === "Approved") return "approved";
  if (status === "Rejected") return "rejected";
  return "";
}

function bindFaq() {
  faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      item.classList.toggle("active");
    });
  });
}

function bindContactDemo() {
  contactBtn.addEventListener("click", () => {
    successModalContent.innerHTML = `
      <div class="success-state">
        <div class="success-mark">✓</div>
        <span class="badge-subtle">Contact Simulation</span>
        <h2 id="successModalTitle">Demo message captured</h2>
        <p>This contact form is front-end only and does not send mail or create a ticket.</p>
      </div>
    `;
    openModal(successModal);
  });
}

function generateReference() {
  const randomNumber = Math.floor(1000 + Math.random() * 9000);
  return `MVP-2026-${randomNumber}`;
}

function setupRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealElements.forEach((element) => observer.observe(element));
}

function createPlaceholderImage(name, unit) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 440">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#132943"/>
          <stop offset="100%" stop-color="#07111f"/>
        </linearGradient>
      </defs>
      <rect width="640" height="440" fill="url(#g)"/>
      <rect x="40" y="36" width="560" height="368" rx="28" fill="none" stroke="rgba(212,176,106,0.35)" stroke-width="2"/>
      <text x="52" y="116" fill="#d4b06a" font-size="26" font-family="Arial, sans-serif">Demo Personnel Image</text>
      <text x="52" y="190" fill="#ffffff" font-size="34" font-weight="700" font-family="Arial, sans-serif">${escapeSvg(name)}</text>
      <text x="52" y="236" fill="#d8e0ea" font-size="22" font-family="Arial, sans-serif">${escapeSvg(unit)}</text>
      <text x="52" y="330" fill="#8b9aad" font-size="18" font-family="Arial, sans-serif">Replace with a licensed or public-domain image later.</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function escapeSvg(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
