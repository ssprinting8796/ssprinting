
/* ==========================================
   SS PRINTING - COMPLETE WEBSITE JAVASCRIPT
========================================== */

/* GOOGLE APPS SCRIPT URL */
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwh4xlyoDPbtAGiF-ifVUpskYGSopxMpaZm5T4hdrjMAY0TVppzSa2v-BXz_a5cyrxN/exec";

/* WHATSAPP NUMBER */
const WHATSAPP = "918796446612";

/* SERVICES */
const services = [
  {id:"visiting",icon:"💳",title:"Visiting Cards",description:"Premium and creative business cards."},
  {id:"billbook",icon:"📒",title:"Bill Books & Slip Cards",description:"Invoice books, receipt books and notepads."},
  {id:"sticker",icon:"🏷️",title:"Sticker Printing",description:"Product labels and custom stickers."},
  {id:"banner",icon:"🖼️",title:"Flex & Banners",description:"Shop banners and advertising designs."},
  {id:"stationery",icon:"✉️",title:"Letterheads",description:"Branded office stationery."},
  {id:"gifts",icon:"☕",title:"Mug Printing",description:"Customized gifts and promotional products."},
  {id:"tshirt",icon:"👕",title:"T-Shirt Printing",description:"Personalized T-shirts and logos."},
  {id:"photoframe",icon:"🖼️",title:"Photo Frames",description:"Customized photo frames."},
  {id:"acrylic",icon:"🪟",title:"Acrylic Sheets",description:"Acrylic name plates and designs."},
  {id:"other",icon:"🎨",title:"Other Printing Work",description:"Explore our other printing services."}
];

/* SAMPLE IMAGES
   Keep your existing image filenames and folders.
*/
const samples = {
  visiting:[
    {title:"Business Card Inspiration",image:"images/visiting/card-1.jpg"}
  ],
  billbook:[
    {title:"Custom Printed Bill Books",image:"images/billbook/billbook1.png"},
    {title:"Custom Duty Slip Pads",image:"images/billbook/dutyslip1.png"}
  ],
  sticker:[
    {title:"Product Sticker & Label",image:"images/sticker/sticker1.png"}
  ],
  banner:[
    {title:"Advertising Banner",image:"images/banner/banner1.png"}
  ],
  stationery:[
    {title:"Letterhead Design",image:"images/letterhead/letterhead1.png"}
  ],
  gifts:[
    {title:"Customized Gift 1",image:"images/gifts/gifts-1.jpg"},
    {title:"Customized Gift 2",image:"images/gifts/gifts-2.jpg"},
    {title:"Customized Gift 3",image:"images/gifts/gifts-3.jpg"},
    {title:"Customized Gift 4",image:"images/gifts/gifts-4.jpg"}
  ],
  photoframe:[
    {title:"Photo Frame Design",image:"images/photoframe/gifts-1.jpg"}
  ],
  acrylic:[
    {title:"Acrylic Sheet Design",image:"images/acyric/gifts-1.jpg"}
  ],
  tshirt:[
    {title:"T-Shirt Design",image:"images/t-shirt/t-shirt1.png"}
  ],
  other:[
    {title:"Creative Printing Design",image:"images/other/image.png"}
  ]
};

/* HELPERS */
const $ = id => document.getElementById(id);

function whatsappLink(message){
  return "https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(message);
}

/* RENDER SERVICES */
function renderServices(){
  const grid=$("serviceGrid");
  if(!grid)return;

  grid.replaceChildren();

  services.forEach(service=>{
    const card=document.createElement("article");
    card.className="card service-card";

    const icon=document.createElement("div");
    icon.className="service-icon";
    icon.textContent=service.icon;

    const title=document.createElement("h3");
    title.textContent=service.title;

    const desc=document.createElement("p");
    desc.textContent=service.description;

    const button=document.createElement("button");
    button.type="button";
    button.className="view-btn";
    button.textContent="View Samples →";
    button.addEventListener("click",()=>openGallery(service.id));

    card.append(icon,title,desc,button);
    grid.append(card);
  });
}

/* OPEN GALLERY */
function openGallery(id){
  const service=services.find(item=>item.id===id);
  if(!service)return;

  [
    "home","services","selling-products","customization",
    "ss-enquiry","platforms","contact"
  ].forEach(id=>{
    const element=$(id);
    if(element)element.style.display="none";
  });

  const cta=document.querySelector(".cta");
  if(cta)cta.style.display="none";

  const page=$("galleryPage");
  page.style.display="block";

  $("galleryTitle").textContent=service.title+" Samples";
  $("galleryDescription").textContent=
    "Explore our "+service.title+" designs. Contact us for your own order.";

  const grid=$("sampleGrid");
  grid.replaceChildren();

  const list=samples[id]||[];

  if(!list.length){
    const msg=document.createElement("p");
    msg.className="empty-message";
    msg.textContent="Samples will be added soon. Please contact us for details.";
    grid.append(msg);
  }

  list.forEach(sample=>{
    const card=document.createElement("article");
    card.className="sample-card";

    const img=document.createElement("img");
    img.src=sample.image;
    img.alt=sample.title;
    img.loading="lazy";

    img.onerror=()=>{
      img.alt="Sample image unavailable";
      img.style.display="none";
    };

    img.addEventListener("click",()=>showPreview(sample.image,sample.title));

    const info=document.createElement("div");
    info.className="sample-info";

    const title=document.createElement("h3");
    title.textContent=sample.title;

    const link=document.createElement("a");
    link.className="view-btn";
    link.textContent="Enquire About This";
    link.href=whatsappLink("Hello SS PRINTING, I am interested in "+service.title+" - "+sample.title+".");
    link.target="_blank";
    link.rel="noopener";

    info.append(title,link);
    card.append(img,info);
    grid.append(card);
  });

  $("galleryEnquiry").href=whatsappLink(
    "Hello SS PRINTING, I want to enquire about "+service.title+"."
  );

  history.pushState({gallery:id},"","#work-"+id);
  window.scrollTo({top:0,behavior:"smooth"});
}

/* SHOW HOME */
function showHome(){
  [
    "home","services","selling-products","customization",
    "ss-enquiry","platforms","contact"
  ].forEach(id=>{
    const element=$(id);
    if(element)element.style.display="";
  });

  const cta=document.querySelector(".cta");
  if(cta)cta.style.display="";

  if($("galleryPage"))$("galleryPage").style.display="none";
}

/* IMAGE PREVIEW */
function showPreview(url,title){
  $("previewImage").src=url;
  $("previewImage").alt=title;
  $("preview").style.display="flex";
}

function closePreview(){
  $("preview").style.display="none";
  $("previewImage").src="";
}

/* PRODUCT COUNTERS */
function setupCounters(){
  const counters=document.querySelectorAll(".selling-count");

  if(!("IntersectionObserver" in window)){
    counters.forEach(el=>el.textContent=Number(el.dataset.target).toLocaleString("en-IN"));
    return;
  }

  const observer=new IntersectionObserver((entries,obs)=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;

      const el=entry.target;
      const target=Number(el.dataset.target);
      const start=performance.now();
      const duration=1800;

      function update(now){
        const progress=Math.min((now-start)/duration,1);
        const eased=1-Math.pow(1-progress,3);
        el.textContent=Math.floor(target*eased).toLocaleString("en-IN");

        if(progress<1)requestAnimationFrame(update);
        else el.textContent=target.toLocaleString("en-IN");
      }

      requestAnimationFrame(update);
      obs.unobserve(el);
    });
  },{threshold:.4});

  counters.forEach(el=>observer.observe(el));
}

/* FILE TO BASE64 */
function readFile(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result.split(",")[1]);
    reader.onerror=()=>reject(new Error("File reading failed."));
    reader.readAsDataURL(file);
  });
}

/* SEND DATA TO GOOGLE SHEETS */
async function sendToGoogle(payload){
  if(!GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/macros/s/")){
    throw new Error("Please add your Google Apps Script URL in script.js");
  }

  await fetch(GOOGLE_SCRIPT_URL,{
    method:"POST",
    mode:"no-cors",
    headers:{"Content-Type":"text/plain;charset=utf-8"},
    body:JSON.stringify(payload)
  });

  /* no-cors response is opaque: successful sheet saving
     cannot be confirmed by the browser. Verify in your Sheet. */
}

/* COMMON FORM SUBMISSION */
async function handleForm(form,options){
  form.addEventListener("submit",async event=>{
    event.preventDefault();

    const button=form.querySelector('[type="submit"]');
    const status=$(options.status);

    const name=$(options.name).value.trim();
    const phone=$(options.phone).value.trim();
    const email=options.email?$(options.email).value.trim():"";

    if(!/^[0-9]{10}$/.test(phone)){
      status.textContent="Please enter a valid 10-digit mobile number.";
      return;
    }

    const file=options.file?$(options.file).files[0]:null;

    if(file && file.size>5*1024*1024){
      status.textContent="File size must be less than 5 MB.";
      return;
    }

    const oldText=button.textContent;
    const waWindow = options.openWhatsApp
  ? window.open("about:blank", "_blank")
  : null;
    button.disabled=true;
    button.textContent="Submitting...";
    status.textContent="";

    try{
      let fileData=null;

      if(file){
        fileData={
          name:file.name,
          mimeType:file.type||"application/octet-stream",
          base64:await readFile(file)
        };
      }

      const extra=options.getExtra?options.getExtra():{};

      const payload={
        name,
        phone,
        email,
        service:options.service(),
        requirement:options.requirement(),
        quantity:options.quantity?options.quantity():"",
        file:fileData,
        source:options.source
      };

      await sendToGoogle(payload);

      status.textContent=
        "Enquiry submission request sent. Please contact us on WhatsApp if you do not receive an acknowledgement.";

      if(options.openWhatsApp){
        if (waWindow && !waWindow.closed) {
  waWindow.location.href =
    whatsappLink(options.whatsappMessage(payload,extra));
}
      }

      form.reset();

      if(options.afterReset)options.afterReset();

    }
catch(error){
  console.error("SS PRINTING:",error);

  if (waWindow && !waWindow.closed) {
    waWindow.close();
  }

  status.textContent=error.message||"Unable to submit. Please try again.";

}finally{
  button.disabled=false;
  button.textContent=oldText;
}

  });
}

/* T-SHIRT SIZE: CUSTOMIZATION */
function setupCustomization(){
  const product=$("customProduct");
  const group=$("shirtSizeGroup");
  const size=$("shirtSize");

  function update(){
    const active=product.value==="Customised T-Shirt";
    group.hidden=!active;
    size.required=active;
    if(!active)size.value="";
  }

  product.addEventListener("change",update);
  update();

  handleForm($("customizationForm"),{
    status:"customStatus",
    name:"customerName",
    phone:"customerPhone",
    email:"customerEmail",
    file:"customImage",
    source:"Customization Order",
    service:()=>product.value,
    quantity:()=>$("productQuantity").value,
    requirement:()=>[
      $("customDetails").value.trim(),
      "Preferred Colour: "+$("productColor").value,
      "T-Shirt Size: "+size.value
    ].filter(Boolean).join("\n"),
    getExtra:()=>({}),
    openWhatsApp:true,
    whatsappMessage:(p)=>`Hello SS PRINTING!

Customization Enquiry

Name: ${p.name}
Mobile: ${p.phone}
Email: ${p.email}
Product: ${p.service}
Quantity: ${p.quantity}

Details:
${p.requirement}

Please share the price and order details.`
  });
}

/* REQUIREMENT FORM */
function setupRequirement(){
  const product=$("ssReqProduct");
  const sizeGroup=$("ssShirtSizeField");
  const size=$("ssReqSize");

  function update(){
    const active=product.value==="Customized T-Shirt";
    sizeGroup.hidden=!active;
    size.required=active;
    if(!active)size.value="";
  }

  product.addEventListener("change",update);
  update();

  $("ssReqFile").addEventListener("change",()=>{
    const file=$("ssReqFile").files[0];
    $("ssFileName").textContent=file?file.name:"No file selected. Maximum 5 MB.";
  });

  handleForm($("ssRequirementForm"),{
    status:"ssReqStatus",
    name:"ssReqName",
    phone:"ssReqPhone",
    email:"ssReqEmail",
    file:"ssReqFile",
    source:"Printing Requirement",
    service:()=>product.value,
    quantity:()=>$("ssReqQuantity").value,
    requirement:()=>[
      $("ssReqDetails").value.trim(),
      "Preferred Colour: "+$("ssReqColor").value,
      "T-Shirt Size: "+size.value
    ].filter(Boolean).join("\n"),
    afterReset:()=>{
      update();
      $("ssFileName").textContent="No file selected. Maximum 5 MB.";
    },
    openWhatsApp:true,
    whatsappMessage:p=>`Hello SS PRINTING!

Printing Requirement

Name: ${p.name}
Mobile: ${p.phone}
Email: ${p.email}
Product: ${p.service}
Quantity: ${p.quantity}

Details:
${p.requirement}

Please share your quotation.`
  });
}

/* CONTACT FORM */
function setupContact(){
  handleForm($("ssContactForm"),{
    status:"ssContactStatus",
    name:"ssContactName",
    phone:"ssContactPhone",
    email:"ssContactEmail",
    source:"Contact Form",
    service:()=>"Contact Us",
    requirement:()=>"Subject: "+$("ssContactSubject").value+
      "\nMessage: "+$("ssContactMessage").value.trim(),
    quantity:()=>"N/A",
    openWhatsApp:true,
    whatsappMessage:p=>`Hello SS PRINTING!

Contact Enquiry

Name: ${p.name}
Mobile: ${p.phone}
Email: ${p.email}

${p.requirement}

Please contact me.`
  });
}

/* INITIALIZATION */
document.addEventListener("DOMContentLoaded",()=>{
  renderServices();
  setupCounters();
  setupCustomization();
  setupRequirement();
  setupContact();

  $("year").textContent=new Date().getFullYear();

  $("previewClose").addEventListener("click",event=>{
    event.stopPropagation();
    closePreview();
  });

  $("previewImage").addEventListener("click",event=>event.stopPropagation());

  document.addEventListener("keydown",event=>{
    if(event.key==="Escape")closePreview();
  });

  window.addEventListener("popstate",event=>{
    if(event.state && event.state.gallery){
      openGallery(event.state.gallery);
    }else{
      showHome();
    }
  });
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