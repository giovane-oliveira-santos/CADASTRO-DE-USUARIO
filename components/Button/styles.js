import styled from "styled-components";

export const Button = styled.button`
  border: ${(props) => (props.theme === "primary" ? "none" : "1px solid #fff")};
  //outline: none;
  background: ${(props) =>
    props.theme === "primary"
      ? " linear-gradient(180deg, #fe7e5d 0%, #ff6378 100%)"
      : "transparent"};
  font-size: 16px;
  color: #fff;
  padding: 16px 32px;
  width: fit-content;
  cursor: pointer;
  border-radius: 30px;

  &:hover {
    ${(props) =>
      props.theme === "primary" ? "1px solid #5bff50" : "transparent"}
    opacity: 0.8;
  }

  &:active {
    opacity: 0.5;
  }
`;
