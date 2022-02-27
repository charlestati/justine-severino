const Modal = require("react-modal");
const wrapPageElement = require("./wrapPageElement");

module.exports = {
  onClientEntry: (_args, opts = {}) => {
    const { appElement = "#___gatsby" } = opts;
    Modal.setAppElement(appElement);
  },
  wrapPageElement,
  shouldUpdateScroll: ({ routerProps: { location } }) => {
    const isModal = location.state?.openInModal;
    const preventUpdateScroll = location.state?.noScroll;
    return !isModal && !preventUpdateScroll;
  },
};
