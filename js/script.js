
/* =========================================================
   SS PRINTING - COMPLETE WEBSITE SCRIPT
   Google Sheets + Google Drive + WhatsApp Integration
========================================================= */


/* -------------------------
   WEBSITE SETTINGS
------------------------- */

const WHATSAPP = "918796446612";

const GOOGLE_SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbwtb6KFl3Kheb9KyUMho1uJhPbThYJCvn3i4nJsgsA0rbrWpRL-7hnVvOPlqpoCBLC7mg/exec";


/* -------------------------
   SERVICES
------------------------- */

const services = [

  {
    id: "visiting",
    icon: "💳",
    title: "Visiting Cards",
    description: "Premium, standard and creative business cards."
  },

  {
    id: "billbook",
    icon: "📒",
    title: "Bill Books & Slip card",
    description: "Invoice books, receipt books and notepads."
  },

  {
    id: "sticker",
    icon: "🏷️",
    title: "Sticker Printing",
    description: "Product labels, bottle stickers and custom stickers."
  },

  {
    id: "banner",
    icon: "🖼️",
    title: "Flex & Banners",
    description: "Shop banners, flex and advertising designs."
  },

  {
    id: "stationery",
    icon: "✉️",
    title: "Letterheads",
    description: "Branded office stationery and envelopes."
  },

  {
    id: "gifts",
    icon: "☕",
    title: "Mug Printing",
    description: "Custom gifts and promotional products."
  },

  {
    id: "tshirt",
    icon: "👕",
    title: "T-Shirt Printing",
    description: "Personalized T-shirts with designs, logos and names."
  },

  {
    id: "photoframe",
    icon: "🖼️",
    title: "Photo Frame",
    description: "Customized photo frames for memories and gifts."
  },

  {
    id: "acrylic",
    icon: "🪟",
    title: "Acrylic Sheet",
    description: "Customized acrylic sheets, name plates and decorative designs."
  },

  {
    id: "other",
    icon: "🎨",
    title: "Other Printing Work",
    description: "Explore more creative printing projects."
  }

];


/* -------------------------
   SAMPLE IMAGES
------------------------- */

const samples = {

  visiting: [
    {
      title: "Business Card Inspiration",
      image: "images/visiting/card-1.jpg"
    }
  ],

  billbook: [
    {
      title: "Custom Printed Bill Books & Tax Invoices",
      image: "images/billbook/billbook1.png"
    },
    {
      title: "Car Rental Custom Duty Slip Pads",
      image: "images/billbook/dutyslip1.png"
    }
  ],

  sticker: [
    {
      title: "Product Sticker & Label Inspiration",
      image: "images/sticker/sticker1.png"
    }
  ],

  banner: [
    {
      title: "Colourful Advertising Inspiration",
      image: "images/banner/banner1.png"
    }
  ],

  stationery: [
    {
      title: "Stationery Inspiration",
      image: "images/letterhead/letterhead1.png"
    }
  ],

  gifts: [
    {
      title: "Creative Product Inspiration",
      image: "images/gifts/gifts-1.jpg"
    },
    {
      title: "Creative Product Inspiration",
      image: "images/gifts/gifts-2.jpg"
    },
    {
      title: "Creative Product Inspiration",
      image: "images/gifts/gifts-3.jpg"
    },
    {
      title: "Creative Product Inspiration",
      image: "images/gifts/gifts-4.jpg"
    }
  ],

  photoframe: [
    {
      title: "Creative Product Inspiration",
      image: "images/photoframe/gifts-1.jpg"
    }
  ],

  acrylic: [
    {
      title: "Acrylic Sheet Product Inspiration",
      image: "images/acyric/gifts-1.jpg"
    }
  ],

  tshirt: [
    {
      title: "Modern & Attractive",
      image: "images/t-shirt/t-shirt1.png"
    }
  ],

  other: [
    {
      title: "Creative Design Inspiration",
      image: "images/other/image.png"
    }
  ]

};


/* -------------------------
   HELPER FUNCTIONS
------------------------- */

function getElement(id) {
  return document.getElementById(id);
}


function whatsappLink(message) {

  return "https://wa.me/" +
    WHATSAPP +
    "?text=" +
    encodeURIComponent(message);

}


/* -------------------------
   SERVICE CARDS
------------------------- */

function renderServices() {

  const serviceGrid = getElement("serviceGrid");

  if (!serviceGrid) return;

  serviceGrid.replaceChildren();

  services.forEach(service => {

    const card = document.createElement("article");
    card.className = "card service-card";

    const icon = document.createElement("div");
    icon.className = "service-icon";
    icon.textContent = service.icon;

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const button = document.createElement("button");

    button.type = "button";
    button.className = "view-btn";
    button.textContent = "View Samples →";

    button.addEventListener("click", () => {
      openGallery(service.id);
    });

    card.append(icon, title, description, button);

    serviceGrid.append(card);

  });

}


/* -------------------------
   SERVICE GALLERY
------------------------- */

function openGallery(id) {

  const service = services.find(item => item.id === id);

  if (!service) return;

  const sectionsToHide = [

    getElement("services"),
    getElement("platforms"),
    getElement("contact"),
    document.querySelector(".cta"),
    document.querySelector(".hero")

  ];

  sectionsToHide.forEach(section => {

    if (section) {
      section.style.display = "none";
    }

  });

  const page = getElement("galleryPage");

  if (!page) return;

  page.style.display = "block";

  const titleElement = getElement("galleryTitle");
  const descriptionElement = getElement("galleryDescription");

  if (titleElement) {
    titleElement.textContent = service.title + " Samples";
  }

  if (descriptionElement) {

    descriptionElement.textContent =
      "Explore the sample designs in " +
      service.title +
      ". Contact us to discuss your own order.";

  }

  const grid = getElement("sampleGrid");

  if (!grid) return;

  grid.replaceChildren();

  const serviceSamples = samples[id] || [];

  if (serviceSamples.length === 0) {

    const message = document.createElement("p");

    message.className = "empty-message";

    message.textContent =
      "Samples will be added soon. Please contact us for details.";

    grid.append(message);

  }

  serviceSamples.forEach(sample => {

    const card = document.createElement("article");
    card.className = "sample-card";

    const image = document.createElement("img");

    image.src = sample.image;
    image.alt = sample.title;
    image.loading = "lazy";

    image.addEventListener("click", () => {
      showPreview(sample.image, sample.title);
    });

    image.onerror = () => {

      image.alt = "Sample image unavailable";
      image.style.display = "none";

    };

    const info = document.createElement("div");
    info.className = "sample-info";

    const sampleTitle = document.createElement("h3");
    sampleTitle.textContent = sample.title;

    const enquiry = document.createElement("a");

    enquiry.className = "view-btn";
    enquiry.textContent = "Enquire About This";
    enquiry.target = "_blank";
    enquiry.rel = "noopener";

    enquiry.href = whatsappLink(
      "Hello SS PRINTING, I am interested in " +
      service.title + " - " + sample.title + "."
    );

    info.append(sampleTitle, enquiry);

    card.append(image, info);

    grid.append(card);

  });

  const mainEnquiry = getElement("galleryEnquiry");

  if (mainEnquiry) {

    mainEnquiry.href = whatsappLink(
      "Hello SS PRINTING, I want to enquire about " +
      service.title + "."
    );

  }

  history.pushState(
    { gallery: id },
    "",
    "#work-" + id
  );

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* -------------------------
   SHOW HOME PAGE
------------------------- */

function showHome() {

  const sectionsToShow = [

    document.querySelector(".hero"),
    getElement("services"),
    getElement("platforms"),
    getElement("contact"),
    document.querySelector(".cta")

  ];

  sectionsToShow.forEach(section => {

    if (section) {
      section.style.display = "";
    }

  });

  const galleryPage = getElement("galleryPage");

  if (galleryPage) {
    galleryPage.style.display = "none";
  }

}


/* -------------------------
   IMAGE PREVIEW
------------------------- */

function showPreview(url, title) {

  const preview = getElement("preview");
  const image = getElement("previewImage");

  if (!preview || !image) return;

  image.src = url;
  image.alt = title;

  preview.style.display = "flex";

}


function closePreview() {

  const preview = getElement("preview");
  const image = getElement("previewImage");

  if (preview) {
    preview.style.display = "none";
  }

  if (image) {
    image.src = "";
  }

}


/* -------------------------
   PRODUCT COUNTER ANIMATION
------------------------- */

function setupSellingCounters() {

  const sellingCounters =
    document.querySelectorAll(".selling-count");

  if (!("IntersectionObserver" in window)) {

    sellingCounters.forEach(counter => {

      const target = Number(counter.dataset.target);

      if (Number.isFinite(target)) {
        counter.textContent = target.toLocaleString("en-IN");
      }

    });

    return;

  }

  const sellingObserver = new IntersectionObserver(

    (entries, observer) => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target)) {

          observer.unobserve(counter);
          return;

        }

        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {

          const elapsed = currentTime - startTime;

          const progress = Math.min(
            elapsed / duration,
            1
          );

          const easedProgress =
            1 - Math.pow(1 - progress, 3);

          const currentValue = Math.floor(
            easedProgress * target
          );

          counter.textContent =
            currentValue.toLocaleString("en-IN");

          if (progress < 1) {

            requestAnimationFrame(updateCounter);

          } else {

            counter.textContent =
              target.toLocaleString("en-IN");

          }

        }

        requestAnimationFrame(updateCounter);

        observer.unobserve(counter);

      });

    },

    {
      threshold: 0.5
    }

  );

  sellingCounters.forEach(counter => {
    sellingObserver.observe(counter);
  });

}


/* =========================================================
   GOOGLE SHEETS + GOOGLE DRIVE INTEGRATION
========================================================= */


/* -------------------------
   CONVERT FILE TO BASE64
------------------------- */

function readFileAsBase64(file) {

  return new Promise((resolve, reject) => {

    const reader = new FileReader();

    reader.onload = () => {

      const result = reader.result;

      resolve(result.split(",")[1]);

    };

    reader.onerror = () => {
      reject(new Error("File reading failed."));
    };

    reader.readAsDataURL(file);

  });

}


/* -------------------------
   CUSTOMIZATION FORM
------------------------- */

function setupCustomizationForm() {

  const form = getElement("customizationForm");

  const productSelect = getElement("customProduct");

  const shirtSizeGroup = getElement("shirtSizeGroup");

  const shirtSize = getElement("shirtSize");

  const fileInput = getElement("customImage");

  if (!form || !productSelect) return;


  /* T-SHIRT SIZE DISPLAY */

  function updateTshirtSize() {

    const isTshirt =
      productSelect.value === "Customised T-Shirt";

    if (shirtSizeGroup) {
      shirtSizeGroup.hidden = !isTshirt;
    }

    if (shirtSize) {

      shirtSize.required = isTshirt;

      if (!isTshirt) {
        shirtSize.value = "";
      }

    }

  }

  productSelect.addEventListener(
    "change",
    updateTshirtSize
  );

  updateTshirtSize();


  /* FORM SUBMISSION */

  form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name =
      getElement("customerName")?.value.trim() || "";

    const phone =
      getElement("customerPhone")?.value.trim() || "";

    const email =
      getElement("customerEmail")?.value.trim() || "";

    const product = productSelect.value;

    const quantity =
      getElement("productQuantity")?.value || "1";

    const color =
      getElement("productColor")?.value.trim() || "";

    const details =
      getElement("customDetails")?.value.trim() || "";

    const selectedSize =
      shirtSize?.value || "";

    const uploadedFile =
      fileInput?.files?.[0] || null;


    /* BASIC VALIDATION */

    if (!name || !phone || !product) {

      alert("Please fill all required fields.");

      return;

    }

    if (!/^\d{10}$/.test(phone)) {

      alert("Please enter a valid 10-digit mobile number.");

      return;

    }


    /* FILE VALIDATION */

    if (uploadedFile) {

      if (uploadedFile.size > 5 * 1024 * 1024) {

        alert("File size must be less than 5 MB.");

        return;

      }

    }


    const submitButton =
      form.querySelector('[type="submit"]');

    const originalButtonText =
      submitButton ? submitButton.textContent : "";

    if (submitButton) {

      submitButton.disabled = true;

      submitButton.textContent = "Submitting...";

    }


    try {

      /* CONVERT UPLOADED FILE */

      let fileData = null;

      if (uploadedFile) {

        fileData = {

          name: uploadedFile.name,

          mimeType:
            uploadedFile.type || "application/octet-stream",

          base64: await readFileAsBase64(uploadedFile)

        };

      }


      /* PREPARE REQUIREMENT */

      const requirement = [

        details,

        color ? "Preferred Colour: " + color : "",

        selectedSize ? "T-Shirt Size: " + selectedSize : ""

      ].filter(Boolean).join("\n");


      /* PREPARE CUSTOMER DATA */

      const payload = {

        name: name,

        phone: phone,

        email: email,

        service: product,

        requirement: requirement,

        quantity: quantity,

        file: fileData

      };


      /* SEND DATA TO GOOGLE SHEETS + DRIVE */

      await fetch(GOOGLE_SCRIPT_URL, {

        method: "POST",

        mode: "no-cors",

        headers: {

          "Content-Type": "text/plain;charset=utf-8"

        },

        body: JSON.stringify(payload)

      });


      /* PREPARE WHATSAPP MESSAGE */

      let message = `Hello SS PRINTING!

I want to place a customization enquiry.

Customer Name: ${name}

Mobile Number: ${phone}

Email: ${email}

Product: ${product}

Quantity: ${quantity}

Preferred Colour: ${color}

T-Shirt Size: ${selectedSize}

Customization Details: ${details}

${uploadedFile
  ? "My design file has been submitted through your website."
  : "No design file attached."}

Please share the price and order details.`;


      /* OPEN WHATSAPP */

      const url = whatsappLink(message);

      alert(
        "Your enquiry has been sent for processing. Please check WhatsApp next. Google Sheets and Drive saving still needs verification."
      );

      window.open(url, "_blank");


      /* RESET FORM */

      form.reset();

      updateTshirtSize();


    } catch (error) {

      console.error(
        "SS PRINTING submission error:",
        error
      );

      alert(
        "Something went wrong. Please try again."
      );

    } finally {

      if (submitButton) {

        submitButton.disabled = false;

        submitButton.textContent = originalButtonText;

      }

    }

  });

}


/* -------------------------
   PAGE INITIALIZATION
------------------------- */

document.addEventListener("DOMContentLoaded", function() {


  /* SERVICE CARDS */

  renderServices();


  /* PRODUCT COUNTERS */

  setupSellingCounters();


  /* CUSTOMIZATION FORM */

  setupCustomizationForm();


  /* FOOTER YEAR */

  const yearElement = getElement("year");

  if (yearElement) {

    yearElement.textContent =
      new Date().getFullYear();

  }


  /* CLOSE PREVIEW WITH ESCAPE */

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closePreview();
    }

  });


  /* PREVIEW IMAGE CLICK */

  const previewImage = getElement("previewImage");

  if (previewImage) {

    previewImage.addEventListener("click", event => {
      event.stopPropagation();
    });

  }


  /* BROWSER BACK / FORWARD */

  window.addEventListener("popstate", event => {

    if (event.state && event.state.gallery) {

      openGallery(event.state.gallery);

    } else {

      showHome();

    }

  });


});


/* =========================================
   SS PRINTING - CONTACT & REQUIREMENT FORMS
   GOOGLE SHEETS + GOOGLE DRIVE
========================================= */

const SS_GOOGLE_URL =
"https://script.google.com/macros/s/AKfycbwtb6KFl3Kheb9KyUMho1uJhPbThYJCvn3i4nJsgsA0rbrWpRL-7hnVvOPlqpoCBLC7mg/exec";


/* FILE CONVERSION */

function ssConvertFile(file) {

  return new Promise((resolve, reject) => {

    const reader = new FileReader();

    reader.onload = () => {
      resolve(reader.result.split(",")[1]);
    };

    reader.onerror = () => {
      reject(new Error("Unable to read file."));
    };

    reader.readAsDataURL(file);

  });

}


/* SEND DATA TO GOOGLE APPS SCRIPT */

async function ssSendToGoogle(payload) {

  await fetch(SS_GOOGLE_URL, {

    method: "POST",

    mode: "no-cors",

    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },

    body: JSON.stringify(payload)

  });

}


/* FILE NAME DISPLAY */

function ssSetupFileName() {

  const fileInput = document.getElementById("ssReqFile");
  const fileName = document.getElementById("ssFileName");

  if (!fileInput || !fileName) return;

  fileInput.addEventListener("change", () => {

    const file = fileInput.files[0];

    fileName.textContent = file
      ? file.name
      : "No file selected";

  });

}


/* T-SHIRT SIZE DISPLAY */

function ssSetupProduct() {

  const product = document.getElementById("ssReqProduct");
  const sizeField = document.getElementById("ssShirtSizeField");
  const sizeInput = document.getElementById("ssReqSize");

  if (!product || !sizeField || !sizeInput) return;

  function updateSize() {

    const isTshirt =
      product.value === "Customized T-Shirt";

    sizeField.hidden = !isTshirt;
    sizeInput.required = isTshirt;

    if (!isTshirt) {
      sizeInput.value = "";
    }

  }

  product.addEventListener("change", updateSize);

  updateSize();

}


/* MOBILE NUMBER VALIDATION */

function ssValidPhone(phone) {

  return /^[0-9]{10}$/.test(phone);

}


/* REQUIREMENT FORM */

function ssSetupRequirementForm() {

  const form = document.getElementById("ssRequirementForm");

  if (!form) return;

  form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name =
      document.getElementById("ssReqName").value.trim();

    const phone =
      document.getElementById("ssReqPhone").value.trim();

    const email =
      document.getElementById("ssReqEmail").value.trim();

    const product =
      document.getElementById("ssReqProduct").value;

    const quantity =
      document.getElementById("ssReqQuantity").value;

    const color =
      document.getElementById("ssReqColor").value.trim();

    const details =
      document.getElementById("ssReqDetails").value.trim();

    const size =
      document.getElementById("ssReqSize").value;

    const fileInput =
      document.getElementById("ssReqFile");

    const file =
      fileInput.files[0] || null;

    const status =
      document.getElementById("ssReqStatus");

    const button =
      form.querySelector('[type="submit"]');

    if (!ssValidPhone(phone)) {

      status.textContent = "Please enter a valid 10-digit mobile number.";
      return;

    }

    if (!quantity || Number(quantity) < 1) {

      status.textContent = "Please enter a valid quantity.";
      return;

    }

    if (file && file.size > 5 * 1024 * 1024) {

      status.textContent = "File must be smaller than 5 MB.";
      return;

    }

    const oldText = button.textContent;

    button.disabled = true;
    button.textContent = "Submitting...";

    status.textContent = "";

    try {

      let fileData = null;

      if (file) {

        fileData = {

          name: file.name,

          mimeType: file.type || "application/octet-stream",

          base64: await ssConvertFile(file)

        };

      }

      const requirement = [

        details,

        color ? "Preferred Colour: " + color : "",

        size ? "T-Shirt Size: " + size : ""

      ].filter(Boolean).join("\n");

      const payload = {

        name: name,

        phone: phone,

        email: email,

        service: product,

        requirement: requirement,

        quantity: quantity,

        file: fileData

      };

      await ssSendToGoogle(payload);

      status.textContent =
        "Submission request sent. Please contact us on WhatsApp if your enquiry is not acknowledged.";

      form.reset();

      document.getElementById("ssFileName").textContent =
        "No file selected";

      document.getElementById("ssShirtSizeField").hidden = true;

    } catch (error) {

      console.error(error);

      status.textContent =
        "Unable to send your request. Please try again or contact us on WhatsApp.";

    } finally {

      button.disabled = false;
      button.textContent = oldText;

    }

  });

}


/* CONTACT FORM */

function ssSetupContactForm() {

  const form = document.getElementById("ssContactForm");

  if (!form) return;

  form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name =
      document.getElementById("ssContactName").value.trim();

    const phone =
      document.getElementById("ssContactPhone").value.trim();

    const email =
      document.getElementById("ssContactEmail").value.trim();

    const subject =
      document.getElementById("ssContactSubject").value;

    const message =
      document.getElementById("ssContactMessage").value.trim();

    const status =
      document.getElementById("ssContactStatus");

    const button =
      form.querySelector('[type="submit"]');

    if (!ssValidPhone(phone)) {

      status.textContent =
        "Please enter a valid 10-digit mobile number.";

      return;

    }

    const oldText = button.textContent;

    button.disabled = true;
    button.textContent = "Sending...";

    status.textContent = "";

    try {

      const payload = {

        name: name,

        phone: phone,

        email: email,

        service: "Contact Us",

        requirement:
          "Subject: " + subject + "\nMessage: " + message,

        quantity: "",

        file: null

      };

      await ssSendToGoogle(payload);

      status.textContent =
        "Your message submission request has been sent. We will contact you shortly.";

      form.reset();

    } catch (error) {

      console.error(error);

      status.textContent =
        "Unable to send message. Please try again.";

    } finally {

      button.disabled = false;
      button.textContent = oldText;

    }

  });

}


/* INITIALIZE BOTH FORMS */

document.addEventListener("DOMContentLoaded", function() {

  ssSetupFileName();

  ssSetupProduct();

  ssSetupRequirementForm();

  ssSetupContactForm();

});

// Disable Right Click
document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
    alert("Disabled on SS PRINTING Website!");
});

// Disable Keyboard Shortcuts
document.addEventListener("keydown", function (e) {

    // Disable Ctrl and Command shortcuts
    if (
        (e.ctrlKey || e.metaKey) &&
        ["c", "u", "s", "a", "v", "x", "p"].includes(e.key.toLowerCase())
    ) {
        e.preventDefault();
        alert("This action is restricted on SS PRINTING Website!");
    }

    // Disable F12 and developer tool shortcuts
    if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey &&
        ["i", "j", "c"].includes(e.key.toLowerCase()))
    ) {
        e.preventDefault();
        alert("Developer Tools are Disabled!");
    }
});