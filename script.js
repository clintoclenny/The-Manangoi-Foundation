function donate() {
  const phone = "254723049060";   // CHANGE TO YOUR WHATSAPP NUMBER
  const message = encodeURIComponent("Hello! I would like to donate to Manangoi Foundation.");
  const url = `https://wa.me/${phone}?text=${message}`;

  window.open(url, "_blank");
}



function reachWhatsApp() {
  window.open(
      "https://wa.me/254723049060?text=Hello%2C%20I%20would%20like%20to%20reach%20your%20foundation",
      "_blank"
  );
}

