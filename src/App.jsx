import styled from '@emotion/styled';
import GlobalStyle from './styles/GlobalStyle';
import { colors, borderThick, hardShadow } from './styles/tokens';
import CardProduto from "./components/CardProduto"
import ListProduct from "./components/ListProduct"

const Wrapper = styled.section`
  max-width: 720px;
  margin: 48px auto;
  padding: 32px;
  background: ${colors.paper};
  border: ${borderThick};
  box-shadow: ${hardShadow};
`;

const Title = styled.h1`
  margin: 0 0 32px;
  font-family: 'Archivo Black', 'Times New Roman', serif;
  font-size: clamp(2.5rem, 6vw, 4rem);
  line-height: 0.9;
  text-transform: uppercase;
  letter-spacing: -1px;
  color: ${colors.ink};

  &::after {
    content: '';
    display: block;
    width: 96px;
    height: 12px;
    margin-top: 16px;
    background: ${colors.acid};
    border: 3px solid ${colors.ink};
  }
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <Wrapper>
        <Title>Meu APP</Title>
        <CardProduto />
        <ListProduct />
      </Wrapper>
    </>
  )
}

export default App
