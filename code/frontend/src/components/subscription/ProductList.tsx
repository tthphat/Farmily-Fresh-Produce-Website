export default function ProductList({ products, setProducts }: any) {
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

      {products.map((p: any) => (
        <div className="product-item" key={p.productid}>
          <img src={p.image} />
          <div style={{ flex: 1 }}>
            <div>{p.productname}</div>
            <small>{p.productcost.toLocaleString()} / kg</small>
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
