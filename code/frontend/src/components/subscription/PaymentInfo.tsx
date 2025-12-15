export default function PaymentInfo({ products, dates, packageType }: any) {
  const productTotal = products.reduce(
    (s: number, p: any) => s + p.buyamount * p.productcost,
    0
  )

  const discount = productTotal * 0.1
  const packageFee = packageType === 'week' ? 50000 : 170000
  const shippingFee = 0
  const total = productTotal - discount + packageFee + shippingFee

  return (
    <div className="box">
      <div className="box-title">Thông tin thanh toán</div>

      {products.map((p: any) => (
        <div className="payment-row" key={p.productid}>
          <span>
            {p.productname} ({p.buyamount} kg)
          </span>
          <span>{(p.buyamount * p.productcost).toLocaleString()}đ</span>
        </div>
      ))}

      <div className="payment-row">
        <span>Số ngày đăng ký giao</span>
        <span>{dates.length}</span>
      </div>

      <div className="payment-row">
        <span>Tổng tiền sản phẩm</span>
        <span>{productTotal.toLocaleString()}đ</span>
      </div>

      <div className="payment-row">
        <span>Giảm 10%</span>
        <span>-{discount.toLocaleString()}đ</span>
      </div>

      <div className="payment-row">
        <span>Gói đăng ký</span>
        <span>{packageFee.toLocaleString()}đ</span>
      </div>

      <div className="payment-row">
        <span>Phí ship</span>
        <span>{shippingFee.toLocaleString()}đ</span>
      </div>

      <div className="payment-row payment-total">
        <span>Tổng tiền</span>
        <span>{total.toLocaleString()}đ</span>
      </div>
    </div>
  )
}
