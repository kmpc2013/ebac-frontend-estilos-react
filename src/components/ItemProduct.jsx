import { memo, useContext } from "react";
import styled from '@emotion/styled';
import { colors, borderThick, hardShadowSmall } from '../styles/tokens';
import { ProductContext } from "../context/ProductContext";

const Item = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  background: ${colors.white};
  border: ${borderThick};
  box-shadow: ${hardShadowSmall};
`;

const Name = styled.span`
  font-family: 'Archivo Black', 'Times New Roman', serif;
  font-size: 1.2rem;
  text-transform: uppercase;
  overflow-wrap: anywhere;
`;

const Value = styled.span`
  font-family: 'Space Mono', monospace;
  font-size: 1.1rem;
  padding: 4px 10px;
  background: ${colors.acid};
  border: 2px solid ${colors.ink};
  white-space: nowrap;
`;

const RemoveButton = styled.button`
  padding: 8px 14px;
  font-family: 'Space Mono', monospace;
  font-weight: 700;
  text-transform: uppercase;
  color: ${colors.white};
  background: ${colors.danger};
  border: 2px solid ${colors.ink};
  cursor: pointer;

  &:hover {
    background: ${colors.ink};
  }
`;

function ItemProduct({ product }) {
    const { removeProduct } = useContext(ProductContext)
    return (
        <Item>
            <Name>{product.name}</Name>
            <Value>R$ {product.value}</Value>
            <RemoveButton type="button" onClick={() => removeProduct(product.id)}>Remover</RemoveButton>
        </Item>
    )
}

export default memo(ItemProduct)
