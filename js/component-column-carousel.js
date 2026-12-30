/** Shopify CDN: Minification failed

Line 13:43 Transforming class syntax to the configured target environment ("es5") is not supported yet
Line 15:15 Transforming object literal extensions to the configured target environment ("es5") is not supported yet
Line 25:17 Transforming object literal extensions to the configured target environment ("es5") is not supported yet
Line 33:20 Transforming object literal extensions to the configured target environment ("es5") is not supported yet
Line 61:17 Transforming object literal extensions to the configured target environment ("es5") is not supported yet

**/
/* global Swiper */

if (!customElements.get('column-carousel')) {
  customElements.define('column-carousel', class
  ColumnCarousel extends HTMLElement {
    constructor() {
      super();
      this.pagination = this.querySelector('.js-swiper-pagination');
      this.mq = window.matchMedia('(max-width: 1023px)');
      this.swiper = null;

      this.renderColumns.bind(this)();
      this.mq.addEventListener('change', this.renderColumns.bind(this));
    }

    renderColumns() {
      if (this.mq.matches) { // If is mobile or tablet
        this.initialiseSwiper();
      } else {
        this.destroySwiper();
      }
    }

    initialiseSwiper() {
      this.setAttribute('active', '');
      this.swiper = new Swiper(this, {
        slidesPerView: 1,
        spaceBetween: 19,
        breakpoints: {
          500: {
            slidesPerView: 1.3,
          },
          700: {
            slidesPerView: 1.6,
          },
          850: {
            slidesPerView: 2.3,
            freeMode: {
              enabled: true,
              sticky: true,
            },
          },
        },
        pagination: {
          el: this.pagination,
          type: 'bullets',
          clickable: true,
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
