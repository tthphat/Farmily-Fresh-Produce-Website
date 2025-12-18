// Banner.tsx
<Banner
  benefits={[
    'Giảm 10% tiền sản phẩm mỗi lần giao',
    'Miễn phí phí vận chuyển tất cả lần giao',
    'Cam kết giá sản phẩm không thay đổi'
  ]}
/>

export default function Banner({ benefits }: { benefits: string[] }) {
  return (
    <div className="banner">
      <ul>
        {benefits.map((b, i) => (
          <li key={i}>✔ {b}</li>
        ))}
      </ul>
    </div>
  )
}
