import PropTypes from "prop-types";

import { Button } from "./styles";

function DefaultButton({ children, theme, ...porps }) {
  return (
    <Button {...porps} theme={theme}>
      {children}
    </Button>
  );
}

DefaultButton.prototypes = {
  children: PropTypes.node.isRequired,
  theme: PropTypes.string,
};

export default DefaultButton;
