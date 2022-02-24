require("@fontsource/lora/500-italic.css");
require("@fontsource/lora/700-italic.css");
require("@fontsource/poppins/400.css");
require("@fontsource/poppins/600.css");
require("@fontsource/poppins/700.css");

const smoothscroll = require("smoothscroll-polyfill");

require("./src/styles/global.scss");

exports.onClientEntry = () => {
  smoothscroll.polyfill();
};
