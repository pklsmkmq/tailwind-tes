import "./style.css";

import "swiper/css";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";

console.log("main.js loaded");

new Swiper(".swiper", {
  modules: [Navigation],
  slidesPerView: 1,
  spaceBetween: 24,
  navigation: {
    nextEl: ".js-next",
    prevEl: ".js-prev",
  },
  breakpoints: {
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 4 },
  },
});
