import { useContext } from 'react';
import styled from '@emotion/styled';
import { ProductContext } from "../context/ProductContext";
import ItemProduct from "./ItemProduct"

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

function ProductList() {
    const { product } = useContext(ProductContext)
    return (
        <List>
            {
                product.map((product) => (
                    <ItemProduct key={product.id} product={product} />
                ))
            }
        </List>
    )
}

export default ProductList
