'use client'
import '@/style/subscription/subscription.css'
import ProductList from '@/components/subscription/ProductList'
import ShippingInfo from '@/components/subscription/ShippingInfo'
import RegisterInfo from '@/components/subscription/RegisterInfo'
import PaymentMethod from '@/components/subscription/PaymentMethod'
import Banner from '@/components/subscription/Banner'
import PaymentInfo from '@/components/subscription/PaymentInfo'
import { useState, useEffect } from 'react'
import { getProducts, createSubscription, cancelSubscription } from '@/services/subscription.service'

export default function SubscriptionPage() {
  const [products, setProducts] = useState<any[]>([])
  const [dates, setDates] = useState<string[]>([])
  const [packageType, setPackageType] = useState('month')
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    phone: '',
    address: '',
    note: '' // Added note property to match usage
  })
  const [errors, setErrors] = useState<string[]>([])
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [subscriptionId, setSubscriptionId] = useState<number | null>(null)
  const [paymentMethod, setPaymentMethod] = useState('COD') // Default payment method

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

    // Date constraints are shown inline in the date picker component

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

    const token = localStorage.getItem('token'); // Lấy token từ localStorage
    if (!token) {
      alert('Bạn cần đăng nhập để thực hiện thao tác này.');
      return;
    }

    try {
      const res = await createSubscription({
        packageId,
        note: 'Ghi chú nếu có',
        total,
        products: selectedProducts.map(p => ({
          id: p.productid,
          qty: p.buyamount,
          price: p.productcost
        })),
        paymentMethod // Include payment method in the request
      }, token); // Truyền token vào hàm createSubscription
      console.log('API Response:', res); // Thêm log để kiểm tra phản hồi từ API
      // if backend returns subscription id, keep it
      const id = res && res.data && (res.data.id || res.data.subscriptionId)
      if (id) setSubscriptionId(id)
      setIsSubscribed(true)
      alert('Đăng ký thành công!')
    } catch (err) {
      console.error(err)
      alert('Có lỗi xảy ra!')
    }
  }

  const handleCancel = async () => {
    try {
      await cancelSubscription(subscriptionId || undefined)
      setIsSubscribed(false)
      setSubscriptionId(null)
      alert('Hủy đăng ký thành công')
    } catch (err) {
      console.error(err)
      alert('Hủy đăng ký thất bại')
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
        <ProductList products={products} setProducts={setProducts} errors={errors} />

        <div className="right-panel">
          <ShippingInfo shippingInfo={shippingInfo} setShippingInfo={setShippingInfo} errors={errors} />
          <RegisterInfo dates={dates} setDates={setDates} packageType={packageType} setPackageType={setPackageType} />
          <PaymentInfo
            products={products}
            dates={dates}
            packageType={packageType}
          />
          <div style={{
            marginTop: '20px',
            padding: '15px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            backgroundColor: '#f9f9f9',
          }}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: 'bold',
              marginBottom: '10px',
              color: '#4CAF50',
            }}>Phương thức thanh toán</h3>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  // style={{ accentColor: '#4caf50' }}
                />
                <span style={{ fontSize: '16px', color: '#555' }}>Thanh toán khi nhận hàng (COD)</span>
              </label>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="BankTransfer"
                  checked={paymentMethod === 'BankTransfer'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  // style={{ accentColor: '#4caf50' }}
                />
                <span style={{ fontSize: '16px', color: '#555' }}>Chuyển khoản</span>
              </label>
            </div>
          </div>
          <div style={{ marginTop: '16px' }}>
            <textarea 
              placeholder="Ghi chú cho đơn hàng của bạn..."
              style={{ 
                width: '100%', 
                padding: '8px', 
                border: '1px solid #ccc', 
                borderRadius: '4px', 
                marginBottom: '12px' 
              }}
              onChange={(e) => setShippingInfo({ ...shippingInfo, note: e.target.value })}
            />
            <div>
              <input type="checkbox" id="confirm" />
              <label htmlFor="confirm" style={{ marginLeft: '8px' }}>
                Tôi xác nhận thông tin trên là chính xác
              </label>
            </div>
          </div>
          <div style={{ marginTop: '16px' }}>
            <button 
              onClick={handleSubmit}
              style={{ 
                padding: '8px 16px', 
                backgroundColor: '#4CAF50', 
                color: 'white', 
                border: 'none', 
                cursor: 'pointer' 
              }}
            >
              Đăng ký
            </button>

            {isSubscribed && (
              <button
                onClick={handleCancel}
                style={{
                  marginLeft: '12px',
                  padding: '8px 16px',
                  backgroundColor: '#f44336',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Hủy đăng ký
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
