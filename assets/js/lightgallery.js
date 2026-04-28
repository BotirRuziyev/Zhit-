// --- lightbox ---
function initLightbox() {
  const galleryEls = document.querySelectorAll(".light-gallery");
  galleryEls.forEach((el) => {
    if (!el || typeof window.lightGallery !== "function") return;
    const plugins = [window.lgZoom, window.lgDownload, window.lgShare].filter(
      Boolean,
    );
    window.lightGallery(el, {
      selector: "a",
      licenseKey: "0000-0000-000-0000",
      plugins,
      shareButtons: [
        {
          name: "facebook",
          label: "Facebook",
          icon: "lg-icon-facebook",
          url: "https://www.facebook.com/sharer/sharer.php?u={url}",
        },
        {
          name: "telegram",
          label: "Telegram",
          icon: "lg-icon-telegram",
          url: "https://t.me/share/url?url={url}&text={title}",
        },
        {
          name: "copy",
          label: "Copy link",
          icon: "lg-icon-copy",
          copy: true,
        },
      ],
    });
  });
}

initLightbox();
