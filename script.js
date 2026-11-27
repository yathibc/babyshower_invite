const EVENT = {
  title: "Baby Shower of Varsha Yatheendra",
  startLocal: "20270110T100000",
  endLocal: "20270110T140000",
  date: "2027-01-10T10:00:00+05:30",
  location: "Rashi Venue, ITI Employees Layout, Annapurneshwari Nagar, Bengaluru, Karnataka 560091",
  maps: "https://maps.app.goo.gl/WkD1gAFfT6GfDmdF9",
  description: "Join us for the Baby Shower of Varsha Yatheendra. The celebration begins at 10:00 AM onwards.\n\nVenue: Rashi Venue, ITI Employees Layout, Annapurneshwari Nagar, Bengaluru, Karnataka 560091.\nDirections: https://maps.app.goo.gl/WkD1gAFfT6GfDmdF9"
};
const target = new Date(EVENT.date).getTime();
const $ = id => document.getElementById(id);

function updateCountdown(){
  const diff = target - Date.now();
  if(diff <= 0){
    ["days","hours","minutes","seconds"].forEach(id => $(id).textContent = "00");
    const label = document.querySelector(".countdown-label");
    if(label) label.textContent = "The celebration day is here!";
    return;
  }
  const values = [
    Math.floor(diff / 86400000),
    Math.floor((diff % 86400000) / 3600000),
    Math.floor((diff % 3600000) / 60000),
    Math.floor((diff % 60000) / 1000)
  ];
  ["days","hours","minutes","seconds"].forEach((id,i) => $(id).textContent = String(values[i]).padStart(2,"0"));
}
updateCountdown();
setInterval(updateCountdown,1000);

function showToast(message){
  const toast = $("toast");
  if(!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"),2800);
}

// Scroll reveal with a graceful fallback for browsers without IntersectionObserver.
const revealItems = document.querySelectorAll(".reveal");
if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.14,rootMargin:"0px 0px -35px 0px"});
  revealItems.forEach(item => observer.observe(item));
}else{
  revealItems.forEach(item => item.classList.add("in-view"));
}

function googleCalendarUrl(){
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: EVENT.title,
    dates: `${EVENT.startLocal}/${EVENT.endLocal}`,
    ctz: "Asia/Kolkata",
    details: EVENT.description,
    location: EVENT.location
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
const googleCalendar = $("googleCalendar");
if(googleCalendar) googleCalendar.href = googleCalendarUrl();

function escapeIcs(value){
  return String(value).replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;");
}
function downloadIcs(){
  const stamp = new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
  const lines = [
    "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Varsha Yatheendra//Baby Shower//EN",
    "CALSCALE:GREGORIAN","METHOD:PUBLISH","BEGIN:VEVENT",
    "UID:varsha-yatheendra-baby-shower-20270110@invitation",
    `DTSTAMP:${stamp}`,
    "DTSTART:20270110T043000Z",
    "DTEND:20270110T083000Z",
    `SUMMARY:${escapeIcs(EVENT.title)}`,
    `LOCATION:${escapeIcs(EVENT.location)}`,
    `DESCRIPTION:${escapeIcs(EVENT.description)}`,
    "END:VEVENT","END:VCALENDAR"
  ];
  const blob = new Blob([lines.join("\r\n") + "\r\n"],{type:"text/calendar;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href=url; a.download="Varsha-Yatheendra-Baby-Shower.ics";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url),1000);
  showToast("Baby Shower calendar file downloaded");
}
const downloadButton = $("downloadIcs");
if(downloadButton) downloadButton.addEventListener("click",downloadIcs);

async function shareInvitation(){
  const shareData = {
    title:"Varsha Yatheendra | Baby Shower",
    text:"Join us for the Baby Shower of Varsha Yatheendra on 10 January 2027 at 10:00 AM onwards at Rashi Venue, Bengaluru.",
    url:window.location.href
  };
  try{
    if(navigator.share) await navigator.share(shareData);
    else if(navigator.clipboard){await navigator.clipboard.writeText(shareData.text+" "+shareData.url);showToast("Invitation details copied");}
    else showToast("Use your browser menu to share this page");
  }catch(e){if(e.name!=="AbortError")showToast("Could not open sharing options");}
}
["shareTop","shareBottom"].forEach(id => {
  const button=$(id);
  if(button) button.addEventListener("click",shareInvitation);
});

const lightbox=$("photoLightbox");
const lightboxImage=$("lightboxImage");
document.querySelectorAll(".hero-couple,.image-mat img,.venue-photo img").forEach(img=>{
  img.classList.add("zoomable");
  img.addEventListener("click",()=>{
    if(!lightbox || !lightboxImage) return;
    lightboxImage.src=img.src;
    lightboxImage.alt=img.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";
  });
});
function closeLightbox(){
  if(!lightbox || !lightboxImage) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
  lightboxImage.src="";
}
const closeButton=$("closeLightbox");
if(closeButton) closeButton.addEventListener("click",closeLightbox);
if(lightbox) lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox();});
