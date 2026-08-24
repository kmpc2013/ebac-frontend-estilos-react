import { useCallback, useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ProductContext } from './ProductContext'

export function ProductProvider({ children }) {
    const [product, setProduct] = useLocalStorage('product', [])

    const addProduct = useCallback((name, value) => {
        const newProduct = { id: crypto.randomUUID(), name, value };
        setProduct((prevProduct) => [...prevProduct, newProduct])
    }, [setProduct])

    const removeProduct = useCallback((id) => {
        setProduct((prevProduct) => prevProduct.filter((product) => product.id !== id));
    }, [setProduct])

    const value = useMemo(
        () => ({ product, addProduct, removeProduct }),
        [product, addProduct, removeProduct]
    )
    return <ProductContext.Provider  value={value}>{children}</ProductContext.Provider>
}