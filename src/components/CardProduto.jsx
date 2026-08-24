import { useState, useContext, useEffect } from 'react';
import styled from '@emotion/styled';
import { colors, borderThick, hardShadowSmall } from '../styles/tokens';
import { ProductContext } from '../context/ProductContext';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  margin-bottom: 40px;
  background: ${colors.white};
  border: ${borderThick};
`;

const Label = styled.span`
  font-family: 'Archivo Black', 'Times New Roman', serif;
  font-size: 1.1rem;
  text-transform: uppercase;
`;

const Input = styled.input`
  padding: 12px;
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  background: ${colors.paper};
  border: ${borderThick};
  outline: none;

  &::placeholder {
    color: ${colors.ink};
    opacity: 0.5;
  }

  &:focus {
    background: ${colors.acid};
  }
`;

const Button = styled('button', {
  shouldForwardProp: (prop) => prop !== 'adicionado',
})`
  padding: 16px;
  font-family: 'Archivo Black', 'Times New Roman', serif;
  font-size: 1.1rem;
  text-transform: uppercase;
  color: ${colors.white};
  background: ${(props) => (props.adicionado ? colors.success : colors.gray)};
  border: ${borderThick};
  box-shadow: ${hardShadowSmall};
  cursor: pointer;

  &:active {
    box-shadow: none;
    transform: translate(4px, 4px);
  }
`;

const FEEDBACK_DURATION = 1500;

function CardProduto() {
    const { addProduct } = useContext(ProductContext)
    const [productText, setProductText] = useState('')
    const [productValue, setProductValue] = useState('')
    const [adicionado, setAdicionado] = useState(false)

    useEffect(() => {
        if (!adicionado) return;
        const timeoutId = setTimeout(() => setAdicionado(false), FEEDBACK_DURATION);
        return () => clearTimeout(timeoutId);
    }, [adicionado])

    function handleSubmit(event) {
        event.preventDefault();

        const trimmedProductText = productText.trim();
        if (!trimmedProductText) return;

        addProduct(trimmedProductText, productValue);
        setProductText("");
        setProductValue("");
        setAdicionado(true);
    }

    return (
        <Form onSubmit={handleSubmit}>
            <Label>Nome do produto:</Label>
            <Input
                type="text"
                value={productText}
                onChange={(event) => setProductText(event.target.value)}
                placeholder="Nome do produto" />
            <Label>Preço:</Label>
            <Input
                type="number"
                value={productValue}
                onChange={(event) => setProductValue(event.target.value)}
                placeholder="Preço do produto" />
            <Button type="submit" adicionado={adicionado}>
                {adicionado ? 'Adicionado!' : 'Adicionar ao carrinho'}
            </Button>
        </Form>
    )
};

export default CardProduto;
