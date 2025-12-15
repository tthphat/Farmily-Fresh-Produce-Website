'use client'
import '@/style/subscription/subscription.css'
import ProductList from '@/components/subscription/ProductList'
import ShippingInfo from '@/components/subscription/ShippingInfo'
import RegisterInfo from '@/components/subscription/RegisterInfo'
import PaymentInfo from '@/components/subscription/PaymentInfo'
import Banner from '@/components/subscription/Banner'
import { useState, useEffect } from 'react'
import { getProducts, createSubscription } from '@/services/subscription.service'

export default function SubscriptionPage() {
  const [products, setProducts] = useState<any[]>([])
  const [dates, setDates] = useState<string[]>([])
  const [packageType, setPackageType] = useState('month')
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    phone: '',
    address: ''
  })
  const [errors, setErrors] = useState<string[]>([])

  useEffect(() => {
    getProducts()
      .then(res => {
        const prods = res.data.map((p: any) => ({ ...p, buyamount: 0 }))
        setProducts(prods)
      })
      .catch(err => {
        console.error('Error fetching products:', err)
        alert('Không thể tải danh sách sản phẩm. Vui lòng thử lại.')
      })
  }, [])

  useEffect(() => {
    const newErrors = getValidationErrors()
    setErrors(newErrors)
  }, [dates, packageType, products, shippingInfo])

  const getValidationErrors = () => {
    const newErrors: string[] = []

    // Validate packageType
    if (!['week', 'month'].includes(packageType)) {
      newErrors.push('Gói đăng ký không hợp lệ.')
    }

    // Validate dates
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const requiredDays = packageType === 'week' ? 7 : 30

    if (dates.length !== requiredDays) {
      newErrors.push(`Gói ${packageType === 'week' ? 'tuần' : 'tháng'} yêu cầu chính xác ${requiredDays} ngày giao.`)
    }

    if (dates.length > 0) {
      const sortedDates = dates.map(d => new Date(d)).sort((a, b) => a.getTime() - b.getTime())
      const firstDate = sortedDates[0]
      const lastDate = sortedDates[sortedDates.length - 1]
      const diffTime = lastDate.getTime() - firstDate.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1

      if (diffDays > requiredDays) {
        newErrors.push(`Khoảng thời gian từ ngày đầu đến cuối không được vượt quá ${requiredDays} ngày.`)
      }

      for (const dateStr of dates) {
        const date = new Date(dateStr)
        if (date < today) {
          newErrors.push('Tất cả ngày giao phải trong tương lai.')
          break
        }
      }
    }

    // Validate products
    const selectedProducts = products.filter(p => p.buyamount > 0)
    if (selectedProducts.length === 0) {
      newErrors.push('Vui lòng chọn ít nhất một sản phẩm.')
    }

    // Validate shipping
    if (!shippingInfo.name.trim()) {
      newErrors.push('Tên người nhận không được để trống.')
    }
    if (!shippingInfo.phone.trim()) {
      newErrors.push('Số điện thoại không được để trống.')
    } else if (!/^(\+84|0)[3-9][0-9]{8}$/.test(shippingInfo.phone.trim())) {
      newErrors.push('Số điện thoại không hợp lệ.')
    }
    if (!shippingInfo.address.trim()) {
      newErrors.push('Địa chỉ không được để trống.')
    }

    return newErrors
  }

  const validateSubscription = () => {
    const newErrors = getValidationErrors()
    setErrors(newErrors)
    return newErrors.length === 0
  }

  const handleSubmit = async () => {
    if (!validateSubscription()) {
      return
    }

    const packageId = packageType === 'week' ? 1 : 2
    const selectedProducts = products.filter(p => p.buyamount > 0)
    const total = selectedProducts.reduce((s, p) => s + p.buyamount * p.productcost, 0) * 0.9 + (packageType === 'week' ? 50000 : 170000)

    try {
      await createSubscription({
        packageId,
        note: 'Ghi chú nếu có',
        total,
        products: selectedProducts.map(p => ({
          id: p.productid,
          qty: p.buyamount,
          price: p.productcost
        }))
      })
      alert('Đăng ký thành công!')
    } catch (err) {
      console.error(err)
      alert('Có lỗi xảy ra!')
    }
  }

  return (
    <div className="subscription-page">
      {/* TITLE */}
      <h2 className="page-title">Đăng ký Giao hàng định kỳ</h2>

      {/* BANNER */}
      <Banner
        benefits={[
          'Giảm 10% tiền sản phẩm mỗi lần giao',
          'Miễn phí phí vận chuyển tất cả lần giao',
          'Cam kết giá sản phẩm không thay đổi'
        ]}
      />

      {/* CONTENT */}
      <div className="content">
        <ProductList products={products} setProducts={setProducts} />

        <div className="right-panel">
          <ShippingInfo shippingInfo={shippingInfo} setShippingInfo={setShippingInfo} />
          <RegisterInfo dates={dates} setDates={setDates} packageType={packageType} setPackageType={setPackageType} />
          <PaymentInfo products={products} dates={dates} packageType={packageType} />
          {errors.length > 0 && (
            <div style={{ color: 'red', marginTop: '16px' }}>
              <ul>
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}
          <button 
            onClick={handleSubmit}
            disabled={errors.length > 0}
            style={{ 
              marginTop: '16px', 
              padding: '8px 16px', 
              backgroundColor: errors.length > 0 ? '#ccc' : '#4CAF50', 
              color: 'white', 
              border: 'none', 
              cursor: errors.length > 0 ? 'not-allowed' : 'pointer' 
            }}
          >
            Đăng ký
          </button>
        </div>
      </div>
    </div>
  )
}
