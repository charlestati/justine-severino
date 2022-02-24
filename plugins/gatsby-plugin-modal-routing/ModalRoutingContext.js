const React = require("react");

const ModalRoutingContext = React.createContext({
  closeTo: undefined,
  isModal: false,
});

module.exports = ModalRoutingContext;
