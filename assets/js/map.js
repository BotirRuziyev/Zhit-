(function (global) {
  "use strict";

  const YMAPS_VERSION = "2.1";
  const YMAPS_SRC = (version, lang, apiKey) =>
    `https://api-maps.yandex.ru/${version}/?lang=${lang}` +
    (apiKey ? `&apikey=${encodeURIComponent(apiKey)}` : "");

  const PIN_SVG = `<svg width="55" height="55" viewBox="0 0 55 55" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M27.5 55C27.5 55 48 35.4544 48 20.625C48 15.1549 45.8402 9.90886 41.9957 6.04092C38.1512 2.17298 32.9369 0 27.5 0C22.0631 0 16.8488 2.17298 13.0043 6.04092C9.15982 9.90886 7 15.1549 7 20.625C7 35.4544 27.5 55 27.5 55ZM27.5 30.9375C24.7815 30.9375 22.1744 29.851 20.2522 27.917C18.3299 25.9831 17.25 23.36 17.25 20.625C17.25 17.89 18.3299 15.2669 20.2522 13.333C22.1744 11.399 24.7815 10.3125 27.5 10.3125C30.2185 10.3125 32.8256 11.399 34.7478 13.333C36.6701 15.2669 37.75 17.89 37.75 20.625C37.75 23.36 36.6701 25.9831 34.7478 27.917C32.8256 29.851 30.2185 30.9375 27.5 30.9375Z"
                fill="#045750" />
            <circle cx="28" cy="21" r="17" fill="white" />
            <g clip-path="url(#clip0_9_48)">
                <path fill-rule="evenodd" clip-rule="evenodd"
                    d="M36.6322 22.6902C36.1121 22.0916 35.3132 21.6462 34.8333 21.6575C34.544 21.2652 34.3827 20.7951 34.3707 20.3099C34.3735 20.169 34.3879 20.0286 34.4138 19.89C34.6207 20.2503 34.8305 21.1979 35.2759 21.405C35.6264 21.2405 35.5632 20.0574 35.5345 19.7709C35.477 19.1864 35.2874 18.7183 34.6724 18.0204C34.2356 17.5296 31.2672 15.206 30.8218 15.05C30.8707 15.206 31.3563 15.5011 31.4828 15.5947C32.7931 16.5593 33.6063 17.1863 33.5661 18.7155L33.5517 19.9865C33.0977 19.7028 32.6552 19.5014 32.3218 19.5893C31.954 18.9907 31.6724 18.4885 31.7874 17.9722C31.931 18.2559 32.3822 19.2262 32.7672 19.3907C33.0747 19.2006 32.8937 17.9949 32.819 17.7566C32.7481 17.4513 32.6183 17.1623 32.4368 16.9054C32.2034 16.5804 31.9335 16.2825 31.6322 16.0174C31.1466 15.5862 28.2816 13.5747 27.9167 13.4641C27.9149 13.4715 27.9149 13.4793 27.9167 13.4868L28.1868 13.7024C29 14.2414 29.9109 14.7606 30.454 15.5947C30.9971 16.4288 30.773 16.9905 30.9023 17.748C30.9286 17.8509 30.9403 17.9569 30.9368 18.063C30.5873 17.818 30.1699 17.6853 29.7414 17.6828C29.3333 17.1523 29.0575 16.6785 29.0977 16.2245C29.3851 16.5905 29.6724 17.2629 30.158 17.5324C30.4454 17.2799 30.158 16.2643 30.0086 15.9153C29.5287 14.6925 27.8793 13.7761 26.7787 13.0811L25.4684 12.2867L25.2529 12.159C25.1207 12.0852 25.1264 12.0654 25.0402 12.1051C25.6523 12.4484 27.1034 13.3165 27.5661 13.935C27.8263 14.2834 28.0103 14.6815 28.1063 15.1039C28.1897 15.4443 28.181 15.7649 28.2787 16.1082C28.319 16.2557 28.3132 16.1508 28.3103 16.2926C28.0419 16.1181 27.7427 15.9949 27.4282 15.9295C27.2759 15.9039 27.2902 15.9465 27.1408 15.9295C26.7098 15.4358 26.3851 15.033 26.3994 14.6046C26.6868 14.9847 27.1236 15.6288 27.5489 15.8047C27.7816 15.538 27.3362 14.3861 26.9741 13.918C26.4425 13.2371 25.5718 12.7151 24.9167 12.3236C24.2615 11.932 21.1954 10.2043 20.8362 10.1305C21.9167 10.9334 24.4023 11.6427 25.1868 13.1945C25.3717 13.6647 25.529 14.1449 25.658 14.6329C25.2644 14.4854 24.8908 14.2528 24.5776 14.3152C24.2644 13.9861 23.8075 13.4187 23.7845 13.0243C24 13.2371 24.1667 13.43 24.3592 13.6485C24.4598 13.7563 24.5632 13.8584 24.6724 13.9577C25.4799 14.7039 24.8506 13.135 23.8103 12.2895C22.7701 11.4441 21.2787 10.7745 20.1494 10.2468C20.0431 10.1986 19.6868 10.0596 19.5747 10L19.704 10.1192C20.069 10.3007 20.454 10.4483 20.8218 10.6525C22.8103 11.7618 22.1236 11.8781 23.0345 13.135C22.8075 13.0754 22.5747 12.9647 22.3247 12.908C22.0938 12.8504 21.8536 12.8379 21.6178 12.8711C21.204 12.9193 20.7328 13.1747 20.2989 13.1548C19.8055 13.0616 19.3238 12.9161 18.8621 12.7208C18.5747 12.6044 18.2155 12.3973 18 12.4143L20.6207 13.674C21.4511 14.1251 22.2069 14.4088 22.977 14.3237C23.0999 14.311 23.2211 14.2862 23.3391 14.2499C23.4006 14.2315 23.461 14.2097 23.5201 14.1847C23.7098 14.0825 23.6034 14.1052 23.6121 14.0882C23.6132 14.0788 23.6132 14.0693 23.6121 14.0599C23.6954 13.813 22.2471 13.6541 22.1753 13.6173C23.4828 13.0896 23.2328 13.7364 24.3448 14.3152L23.1954 14.823C21.9713 15.1521 19.8937 13.4981 19.0948 13.3704C19.546 13.6541 20.4224 14.0655 20.9454 14.3294C21.9368 14.8259 23.7529 15.9408 24.681 16.0316C24.9684 16.06 26.2414 15.8586 26.1925 15.4954C26.1925 15.4245 26.2155 15.3479 25.8793 15.2514C25.4828 15.1379 24.8707 15.0727 24.773 15.0386C25.0402 14.8599 25.592 14.772 25.8218 14.9422C25.9397 15.0273 26.1983 15.345 26.3966 15.5096C26.5948 15.6741 26.7989 15.8273 27.0115 15.9607C26.8472 16.0187 26.6861 16.085 26.5287 16.1593C25.6379 16.6416 25.2356 16.8544 23.9856 16.2189C23.6144 16.0071 23.2306 15.8176 22.8362 15.6514C23.0632 15.8444 25.6609 17.3168 26.0287 17.4955C26.4795 17.753 26.9976 17.8725 27.5172 17.8388C27.9478 17.7986 28.3582 17.6393 28.7011 17.3792C29.2241 16.8913 27.4483 16.8118 27.3362 16.7579C27.4878 16.6569 27.6591 16.5882 27.8391 16.5565C28.523 16.4515 28.4138 16.6728 28.9253 17.1778C29.1239 17.3756 29.3435 17.5515 29.5805 17.7027C29.4741 17.7764 29.2471 17.8275 29.092 17.9069C28.9368 17.9864 28.7672 18.097 28.6063 18.1906C27.0489 19.0418 25.7989 17.4643 25.2328 17.4218C25.5546 17.7055 28.1552 19.2999 28.5546 19.4815C29.1724 19.7652 29.5517 19.839 30.0603 19.7368C30.3822 19.6716 31.2299 19.3992 31.3678 19.0531C31.0546 18.6134 30.1724 18.707 29.8276 18.5935C30.25 18.3353 30.5201 18.3694 31.0086 18.3722C31.4109 18.9396 31.4828 19.1269 32.1408 19.6177L31.158 20.083C30.8464 20.2805 30.4877 20.3939 30.1178 20.4121C29.1523 20.4518 28.5287 19.6886 27.6753 19.2772L27.796 19.4304C28.2529 19.7907 28.8448 20.1454 29.3218 20.4801C31.2328 21.8278 31.9741 22.2136 33.5776 21.3313C33.7471 21.2376 34.0144 21.0873 33.7098 20.8632C33.5227 20.7537 33.3158 20.6814 33.1006 20.6504C32.8563 20.5936 32.6437 20.6163 32.408 20.5681L32.3132 20.5426C32.6979 20.3088 33.1602 20.2334 33.6006 20.3326C33.8337 20.8239 34.1708 21.2602 34.5891 21.6121C33.7069 21.6802 32.908 22.4207 32.273 22.3753C31.3678 22.3157 30.5489 21.6462 29.5057 20.9256L29.6839 21.1242C29.7586 21.1837 29.8621 21.2518 29.9397 21.3114L30.4397 21.6859C31.25 22.293 32.5776 23.3881 33.3448 23.7541C34.3305 24.2109 35.0431 23.9357 35.842 23.6945C36.0402 23.635 36.2184 23.5782 36.3994 23.5073L36.5948 23.425L36.6437 23.4052L37 23.2491C36.8937 23.0528 36.7707 22.8658 36.6322 22.6902ZM35.7069 23.0137C35.3619 22.9561 35.0375 22.8126 34.7644 22.5966C35.056 22.4516 35.3877 22.4048 35.7088 22.4632C36.0299 22.5215 36.3229 22.682 36.5431 22.92C36.271 22.9939 35.9889 23.0255 35.7069 23.0137Z"
                    fill="#9B7B3F" />
                <path
                    d="M23.0968 6.79747C26.5597 6.05937 30.1765 6.50829 33.3414 8.06901C36.5062 9.62973 39.0267 12.2074 40.4806 15.3702C41.9345 18.5329 42.2333 22.0885 41.3271 25.4412C40.4209 28.7938 38.3646 31.7399 35.5029 33.7857C35.4825 33.8093 35.4714 33.8392 35.4715 33.8701C35.4716 33.901 35.483 33.9309 35.5035 33.9544C35.524 33.9779 35.5524 33.9934 35.5836 33.9983C35.6148 34.0033 35.6467 33.9972 35.6737 33.9811C38.8657 32.05 41.2304 29.0482 42.3264 25.536C43.4223 22.0239 43.1747 18.2415 41.6295 14.8949C40.0844 11.5484 37.3475 8.86644 33.9298 7.3498C30.512 5.83315 26.647 5.58547 23.0563 6.65298C23.0466 6.65558 23.0375 6.66003 23.0296 6.66607C23.0216 6.6721 23.015 6.67961 23.01 6.68816C23.0051 6.69671 23.0018 6.70614 23.0006 6.7159C22.9993 6.72566 23.0001 6.73557 23.0027 6.74505C23.0054 6.75454 23.0099 6.76342 23.0161 6.77119C23.0223 6.77896 23.0299 6.78546 23.0387 6.79033C23.0474 6.7952 23.0571 6.79833 23.067 6.79956C23.077 6.80078 23.0871 6.80007 23.0968 6.79747Z"
                    fill="#045750" />
                <path
                    d="M26.8291 35.7224C23.7326 35.3488 20.8221 34.0699 18.4751 32.0516C16.1282 30.0334 14.4532 27.3691 13.6677 24.4045C12.8822 21.4399 13.0223 18.3119 14.07 15.4264C15.1176 12.541 17.0244 10.0314 19.5428 8.2234C19.566 8.19999 19.5795 8.16895 19.5806 8.13631C19.5818 8.10368 19.5706 8.07177 19.5492 8.0468C19.5277 8.02183 19.4976 8.00558 19.4647 8.00119C19.4317 7.99681 19.3983 8.00461 19.3708 8.02308C17.1166 9.39124 15.2561 11.3026 13.966 13.5756C12.676 15.8486 11.9992 18.4078 12 21.0099C12 29.2032 18.5664 35.6051 26.8145 36C27.0593 35.9943 27.0593 35.7224 26.8291 35.7224Z"
                    fill="#045750" />
                <path
                    d="M36.3482 23L35.5239 23.2024C36.5331 24.7912 37.0586 26.6391 37.0367 28.5211C37.0367 35.5779 30.5864 34.9647 26.4589 33.3972C22.4731 31.8875 20.0694 27.6129 20.0694 27.6129L20 30.5658C20 30.5658 21.8541 33.7269 26.3895 34.6148C31.7203 35.6646 37.9998 34.8751 37.9998 28.362C38.0109 26.4478 37.4344 24.5763 36.3482 23Z"
                    fill="#9B7B3F" />
            </g>
            <defs>
                <clipPath id="clip0_9_48">
                    <rect width="31" height="30" fill="white" transform="translate(12 6)" />
                </clipPath>
            </defs>
        </svg>`;

  class ClinicMap {
    static DEFAULTS = Object.freeze({
      apiKey: "6afba6cf-0b76-451e-8a37-acbb3f6d35a6",
      lang: "ru_RU",
      coordinates: [55.7279, 37.6497],
      zoom: 15,
      focusZoom: 16,
      title: "Клиника доктора Жито",
      rootMargin: "200px",
    });

    static _apiPromise = null;

    constructor(root, options = {}) {
      this.root =
        typeof root === "string" ? document.querySelector(root) : root;
      if (!this.root) throw new Error("[ClinicMap] root element not found");

      this.canvas =
        this.root.querySelector("[data-clinic-map-canvas]") || this.root;

      this.options = {
        ...ClinicMap.DEFAULTS,
        ...this._readDataset(),
        ...options,
      };

      this.map = null;
      this.placemark = null;

      this._observeVisibility();
    }

    _readDataset() {
      const {
        clinicMapLat,
        clinicMapLng,
        clinicMapTitle,
        clinicMapZoom,
        clinicMapApiKey,
      } = this.root.dataset;

      const opts = {};
      if (clinicMapLat && clinicMapLng) {
        opts.coordinates = [parseFloat(clinicMapLat), parseFloat(clinicMapLng)];
      }
      if (clinicMapTitle) opts.title = clinicMapTitle;
      if (clinicMapZoom) opts.zoom = parseInt(clinicMapZoom, 10);
      if (clinicMapApiKey) opts.apiKey = clinicMapApiKey;
      return opts;
    }

    _observeVisibility() {
      if (!("IntersectionObserver" in global)) {
        this._init();
        return;
      }
      const io = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              obs.disconnect();
              this._init();
              break;
            }
          }
        },
        { rootMargin: this.options.rootMargin },
      );
      io.observe(this.root);
    }

    async _init() {
      try {
        await ClinicMap._loadApi(this.options);
        await new Promise((r) => global.ymaps.ready(r));
        this._createMap();
        this._createPlacemark();
      } catch (err) {
        console.error("[ClinicMap] initialisation failed", err);
      }
    }

    static _loadApi({ lang, apiKey }) {
      if (!apiKey) {
        console.warn(
          "[ClinicMap] Missing Yandex Maps API key. " +
            "Get one at https://developer.tech.yandex.ru/",
        );
      }
      if (global.ymaps) return Promise.resolve();
      if (ClinicMap._apiPromise) return ClinicMap._apiPromise;

      ClinicMap._apiPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = YMAPS_SRC(YMAPS_VERSION, lang, apiKey);
        script.async = true;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = () => {
          ClinicMap._apiPromise = null;
          reject(new Error("Yandex Maps API failed to load"));
        };
        document.head.appendChild(script);
      });
      return ClinicMap._apiPromise;
    }

    _createMap() {
      const { coordinates, zoom } = this.options;

      this.map = new global.ymaps.Map(
        this.canvas,
        {
          center: coordinates,
          zoom,
          controls: [],
        },
        {
          suppressMapOpenBlock: true,
          yandexMapDisablePoiInteractivity: true,
          autoFitToViewport: "always",
        },
      );

      this.map.behaviors.disable(["rightMouseButtonMagnifier", "dblClickZoom"]);
      this.map.behaviors.enable(["scrollZoom", "drag"]);

      if (this.map.behaviors.get("scrollZoom")) {
        this.map.behaviors.get("scrollZoom").scrollZoomSpeed = 1;
      }

      this.map.cursors.push("grab");

      this._resizeObserver = new ResizeObserver(() =>
        this.map?.container.fitToViewport(),
      );
      this._resizeObserver.observe(this.canvas);
      this._applyResponsiveOffset();

      window.addEventListener("resize", this._applyResponsiveOffset.bind(this));
    }

    _applyResponsiveOffset() {
      if (!this.map) return;

      const isMobile = window.innerWidth <= 576;
      const { coordinates } = this.options;

      if (!isMobile) {
        this.map.setCenter(coordinates);
        return;
      }

      const projection = this.map.options.get("projection");
      const zoom = this.map.getZoom();

      const pixelCenter = projection.toGlobalPixels(coordinates, zoom);

      const shifted = [pixelCenter[0] + 110, pixelCenter[1]];

      const newCenter = projection.fromGlobalPixels(shifted, zoom);

      this.map.setCenter(newCenter);
    }

    _createPlacemark() {
      const { coordinates, title } = this.options;

      const template = `
        <div class="clinic-marker" role="img" aria-label="${this._escape(title)}">
          ${PIN_SVG}
        </div>
        
        <div class="clinic-marker__label">
          ${this._escape(title)}
        </div>
        
        `;
      const MarkerLayout =
        global.ymaps.templateLayoutFactory.createClass(template);

      this.placemark = new global.ymaps.Placemark(
        coordinates,
        {},
        {
          iconLayout: MarkerLayout,
          iconOffset: [-27, -55],
          iconShape: {
            type: "Rectangle",
            coordinates: [
              [-27, -55],
              [27, 0],
            ],
          },
          hasBalloon: false,
          hasHint: false,
          cursor: "pointer",
          zIndex: 10,
          zIndexHover: 20,
        },
      );

      this.placemark.events.add("click", () => this._focus());
      this.map.geoObjects.add(this.placemark);
    }

    _focus() {
      const { coordinates, focusZoom } = this.options;
      this.map.setCenter(coordinates, focusZoom, {
        duration: 400,
        timingFunction: "ease-in-out",
      });
    }

    _escape(str = "") {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    destroy() {
      this._resizeObserver?.disconnect();
      this.map?.destroy();
      this.map = this.placemark = null;
    }
  }

  const boot = () => {
    document
      .querySelectorAll("[data-clinic-map]:not([data-clinic-map-ready])")
      .forEach((el) => {
        el.setAttribute("data-clinic-map-ready", "");
        new ClinicMap(el);
      });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }

  global.ClinicMap = ClinicMap;
})(window);
