import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`

:root{
  --background: #ffffff;
  --text-color: #202124;
  --secondary-text: #5f6368;
  --border-color: #dadce0;
  --hover-color: #f8f9fa;
}

*{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body{
  background: var(--background);
  color: var(--text-color);
  font-family: "Roboto", Arial, sans-serif;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

a{
  text-decoration: none;
  color: var(--secondary-text);
  font-size: 14px;
}

a:hover{
  text-decoration: underline;
}

button{
  border: 1px solid var(--border-color);
  background: var(--hover-color);
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

button:hover{
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}

input{
  border: 1px solid var(--border-color);
  border-radius: 24px;
  padding: 10px 16px;
  outline: none;
  font-size: 16px;
}

input:focus{
  box-shadow: 0 1px 6px rgba(32,33,36,0.28);
}

`;
