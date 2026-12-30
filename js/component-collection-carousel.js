/** Shopify CDN: Minification failed

Line 13:47 Transforming class syntax to the configured target environment ("es5") is not supported yet
Line 15:15 Transforming object literal extensions to the configured target environment ("es5") is not supported yet
Line 25:20 Transforming object literal extensions to the configured target environment ("es5") is not supported yet
Line 33:20 Transforming object literal extensions to the configured target environment ("es5") is not supported yet
Line 60:17 Transforming object literal extensions to the configured target environment ("es5") is not supported yet

**/
/* global Swiper */

if (!customElements.get('collection-carousel')) {
  customElements.define('collection-carousel', class
  CollectionCarousel extends HTMLElement {
    constructor() {
      super();
      this.pagination = this.querySelector('.js-swiper-pagination');
      this.mq = window.matchMedia('(max-width: 1023px)');
      this.swiper = null;

      this.renderCollection.bind(this)();
      this.mq.addEventListener('change', this.renderCollection.bind(this));
    }

    renderCollection() {
      if (this.mq.matches) { // If is mobile or tablet
        this.initialiseSwiper();
      } else {
        this.destroySwiper();
      }
    }

    initialiseSwiper() {
      this.setAttribute('active', '');
      this.swiper = new Swiper(this, {
        slidesPerView: 'auto',
        spaceBetween: 10,
        pagination: {
          el: this.pagination,
          type: 'bullets',
          clickable: true,
        },
        breakpoints: {
          600: {
            spaceBetween: 24,
          },
          768: {
            spaceBetween: 19,
          },
          1000: {
            freeMode: {
              enabled: true,
              sticky: true,
            },
          },
        },
      });
    }

    destroySwiper() {
      this.removeAttribute('active');
      if (this.swiper) {
        this.swiper.destroy();
        this.swiper = null;
      }
    }
  });
}
