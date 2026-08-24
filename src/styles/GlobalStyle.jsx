import { Global, css } from '@emotion/react';

const globalCss = css`
  @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Mono:wght@400;700&display=swap');

  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background-color: #f2f0e6;
    background-image:
      linear-gradient(#111 2px, transparent 2px),
      linear-gradient(90deg, #111 2px, transparent 2px);
    background-size: 40px 40px;
    background-position: -2px -2px;
    font-family: 'Space Mono', monospace;
    color: #111;
  }
`;

function GlobalStyle() {
  return <Global styles={globalCss} />;
}

export default GlobalStyle;
