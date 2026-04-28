document.addEventListener("DOMContentLoaded", () => {
  const heroEl = document.querySelector(".hero__slider");

  if (heroEl) {
    new Swiper(heroEl, {
      loop: true,
      slidesPerView: 1,
      effect: "fade",

      fadeEffect: {
        crossFade: true,
      },

      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },

      pagination: {
        el: ".hero__pagination",
        clickable: true,
      },
    });
  }

  let programsSwiper = null;
  let servicesSwiper = null;

  const initSliders = () => {
    const isMobile = window.innerWidth <= 650;

    const programsEl = document.querySelector(".programs__slider");
    const servicesEl = document.querySelector(".services__slider");

    if (isMobile && !programsSwiper && programsEl) {
      programsSwiper = new Swiper(programsEl, {
        slidesPerView: 1.1,
        spaceBetween: 16,
      });
    }

    if (!isMobile && programsSwiper) {
      programsSwiper.destroy(true, true);
      programsSwiper = null;
    }

    if (isMobile && !servicesSwiper && servicesEl) {
      servicesSwiper = new Swiper(servicesEl, {
        slidesPerView: 1.1,
        spaceBetween: 16,
      });
    }

    if (!isMobile && servicesSwiper) {
      servicesSwiper.destroy(true, true);
      servicesSwiper = null;
    }
  };

  initSliders();
  window.addEventListener("resize", initSliders);

  const doctorsEl = document.querySelector(".doctors__slider");

  if (doctorsEl) {
    const doctorFractions = document.querySelectorAll(".doctors__fraction");

    const updateDoctorFraction = (swiper) => {
      if (!doctorFractions.length) return;

      const current = swiper.realIndex + 1;

      const total = swiper.el.querySelectorAll(
        ".swiper-slide:not(.swiper-slide-duplicate)",
      ).length;

      doctorFractions.forEach((el) => {
        el.textContent = `${current}/${total}`;
      });
    };

    const doctorsSlider = new Swiper(doctorsEl, {
      loop: true,
      slidesPerView: 4,
      spaceBetween: 40,

      breakpoints: {
        0: { slidesPerView: 1.2, spaceBetween: 20 },
        700: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1400: { slidesPerView: 4 },
      },

      on: {
        init: updateDoctorFraction,
        slideChange: updateDoctorFraction,
      },
    });

    document.querySelectorAll(".doctors__arrow--next").forEach((btn) => {
      btn.addEventListener("click", () => doctorsSlider.slideNext());
    });

    document.querySelectorAll(".doctors__arrow--prev").forEach((btn) => {
      btn.addEventListener("click", () => doctorsSlider.slidePrev());
    });
  }

  const reviewsEl = document.querySelector(".reviews__slider");

  if (reviewsEl) {
    const reviewsFractions = document.querySelectorAll(".reviews__fraction");

    const updateReviewsFraction = (swiper) => {
      if (!reviewsFractions.length) return;

      const current = swiper.realIndex + 1;

      const total = swiper.el.querySelectorAll(
        ".swiper-slide:not(.swiper-slide-duplicate)",
      ).length;

      reviewsFractions.forEach((el) => {
        el.textContent = `${current}/${total}`;
      });
    };

    const reviewsSlider = new Swiper(reviewsEl, {
      slidesPerView: 3,
      spaceBetween: 60,
      loop: true,

      breakpoints: {
        0: { spaceBetween: 5 },
        1200: { spaceBetween: 20 },
      },

      pagination: {
        el: ".reviews__slider--pagination",
        clickable: true,
      },

      navigation: {
        nextEl: ".reviews__arrow--next",
        prevEl: ".reviews__arrow--prev",
      },

      on: {
        init: updateReviewsFraction,
        slideChange: updateReviewsFraction,
      },
    });
  }
});
