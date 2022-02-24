// eslint-disable-next-line import/no-extraneous-dependencies
const { navigate } = require("gatsby");
const React = require("react");
const Modal = require("react-modal");
const { useState, useEffect, useMemo } = require("react");
const PropTypes = require("prop-types");
const ModalRoutingContext = require("./ModalRoutingContext");

const withoutPrefix = (path) => {
  const prefix =
    typeof __BASE_PATH__ !== `undefined` ? __BASE_PATH__ : __PATH_PREFIX__;
  return path.slice(prefix ? prefix.length : 0);
};

function WrapPageElement(props) {
  const [state, setState] = useState({
    prevProps: undefined,
    lastModalProps: undefined,
    props: undefined,
    pathname: undefined,
  });

  // render modal if props location has modal
  const { pageResources, location, modalProps } = props;
  const { prevProps, lastModalProps } = state;
  const isModal = prevProps && location.state.openInModal;

  // the page is the previous path if this is a modal, otherwise it's the current path
  const pageElement = isModal
    ? React.createElement(prevProps.pageResources.component, {
        ...prevProps,
        key: prevProps.pageResources.page.path,
      })
    : React.createElement(pageResources.component, {
        ...props,
        key: pageResources.page.path,
      });

  let modalElement;

  if (isModal) {
    // Rendering the current page as a modal, so create an element with the page contents
    modalElement = React.createElement(pageResources.component, {
      ...props,
      key: pageResources.page.path,
    });
  } else if (lastModalProps) {
    // Not rendering the current page as a modal, but we may be in the process of animating
    // the old modal content to close, so render the last modal content we have cached
    modalElement = React.createElement(lastModalProps.pageResources.component, {
      ...lastModalProps,
      key: lastModalProps.pageResources.page.path,
    });
  }

  let modalContentRef;

  useEffect(() => {
    const { location: propsLocation } = props;
    if (
      prevProps?.location.pathname !== propsLocation.pathname &&
      propsLocation.state?.openInModal &&
      modalContentRef
    ) {
      modalContentRef.scrollTop = 0;
    }
  }, [prevProps, props, modalContentRef]);

  useEffect(() => {
    const { location: propsLocation } = props;
    if (propsLocation.pathname !== state.pathname) {
      state.props?.location.state?.openInModal
        ? setState((prevState) => ({
            ...prevState,
            pathname: propsLocation.pathname,
            props,
            // old page was a modal, keep track so we can render the contents while closing
            lastModalProps: state.props,
          }))
        : setState((prevState) => ({
            ...prevState,
            pathname: propsLocation.pathname,
            props,
            // old page was not a modal, keep track so we can render the contents under modals
            prevProps: state.props,
          }));
    }
  }, [props, state]);

  const providerValue = useMemo(() => {
    return {
      isModal: true,
      closesTo: prevProps ? withoutPrefix(prevProps.location.pathname) : "/",
    };
  }, [prevProps]);

  const { location: propsLocation } = props;

  return (
    <>
      {pageElement}
      <Modal
        contentRef={(node) => {
          modalContentRef = node;
          return modalContentRef;
        }}
        onRequestClose={() => {
          navigate(withoutPrefix(state.prevProps.location.pathname), {
            state: {
              noScroll: true,
            },
          });
        }}
        /* eslint-disable-next-line react/jsx-props-no-spreading */
        {...modalProps}
        isOpen={!!isModal}
      >
        {modalElement ? (
          <React.Fragment key={propsLocation.key}>
            <ModalRoutingContext.Provider value={providerValue}>
              {modalElement}
            </ModalRoutingContext.Provider>
          </React.Fragment>
        ) : undefined}
      </Modal>
    </>
  );
}

const pageRessourcesTypes = PropTypes.shape({
  page: { path: PropTypes.string },
  component: PropTypes.node,
});

WrapPageElement.propTypes = {
  pageResources: pageRessourcesTypes.isRequired,
  location: {
    pathname: PropTypes.string,
    state: { openInModal: PropTypes.bool },
  }.isRequired,
  modalProps: PropTypes.shape({
    pageRessources: pageRessourcesTypes,
  }).isRequired,
};

const wrapPageElement = ({ element, props }, opts) => {
  const { modalProps } = opts;
  return (
    // eslint-disable-next-line react/jsx-props-no-spreading
    <WrapPageElement {...props} modalProps={modalProps}>
      {element}
    </WrapPageElement>
  );
};

module.exports = wrapPageElement;
