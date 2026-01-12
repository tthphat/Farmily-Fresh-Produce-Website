import { useState, useEffect } from 'react'

export default function ProductList({ products, setProducts, errors }: any) {
  const [productError, setProductError] = useState<string | null>(null)

  useEffect(() => {
    const productError = errors.find((error: string) =>
      error.includes('ít nhất một sản phẩm')
    )
    setProductError(productError || null)
  }, [errors])

  const updateQty = (id: number, delta: number) => {
    setProducts((prev: any[]) =>
      prev.map(p =>
        p.productid === id
          ? { ...p, buyamount: Math.max(0, p.buyamount + delta) }
          : p
      )
    )
  }

  return (
    <div className="box">
      <div className="box-title">Danh sách sản phẩm</div>

      {productError && (
        <div style={{ color: 'red', marginBottom: '8px' }}>{productError}</div>
      )}

      {products.map((p: any) => (
        <div className="product-item" key={p.productid}>
          <img src={p.image} />
          <div style={{ flex: 1 }}>
            <div>{p.productname}</div>
            <small>
              {typeof p.priceperunit === 'number'
                ? p.priceperunit.toLocaleString()
                : 'N/A'}{' '}
              / kg
            </small>
          </div>
          <div className="qty-control">
            <button onClick={() => updateQty(p.productid, -1)}>-</button>
            <span>{p.buyamount}</span>
            <button onClick={() => updateQty(p.productid, 1)}>+</button>
          </div>
        </div>
      ))}
    </div>
  )
}
