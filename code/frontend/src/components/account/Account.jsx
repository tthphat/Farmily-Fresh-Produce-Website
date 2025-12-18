// "use client";

// import React from 'react';
// import Link from 'next/link';
// import Header from '@/components/Header';
// import Copyright from '@/components/Copyright';
// import { useAuth } from '@/context/AuthContext';
// import ChangePassword from '@/components/account/ChangePassword';

// const Account = () => {
//     const { user } = useAuth();
//     return (
//         <div className="flex flex-col min-h-screen bg-white">
//             <Header />

//             <div className="flex w-full flex-1">
//                 {/* Sidebar */}
//                 <aside className="w-1/4 min-w-[250px] bg-[var(--light-yellow)] p-6 flex flex-col items-center border-r border-gray-100">
//                     <div className="flex flex-col items-center mb-8">
//                         {/* Accessing public image or using a placeholder. The image shows a default avatar. */}
//                         <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-white shadow-md bg-gradient-to-b from-teal-400 to-teal-100 flex items-center justify-center">
//                             {user?.avatar ? (
//                                 <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
//                             ) : (
//                                 <i className="bi bi-person-fill text-6xl text-white opacity-80"></i>
//                             )}
//                         </div>
//                         <div className="text-center">
//                             <p className="text-gray-500 text-sm mb-1">Xin chào</p>
//                             <h3 className="font-bold text-lg text-black">{user?.fullName || "Khách"}</h3>
//                             <div className="flex items-center justify-center gap-2 mt-1">
//                                 <span className="text-sm text-gray-500">Vai trò</span>
//                                 <span className="font-bold text-black">{user?.role || "Khách hàng"}</span>
//                             </div>
//                         </div>
//                     </div>

//                     <nav className="w-full space-y-2">
//                         <div className="flex items-center gap-3 text-[var(--green)] font-bold p-3 rounded-lg cursor-pointer">
//                             <i className="bi bi-gear-fill text-xl"></i>
//                             <span>Quản lý tài khoản</span>
//                         </div>
//                         <Link href="/account/favorite" className="flex items-center gap-3 text-gray-500 font-medium p-3 hover:text-[var(--green)] hover:bg-white/50 rounded-lg transition-colors">
//                             <i className="bi bi-heart text-xl"></i>
//                             <span>Danh sách yêu thích</span>
//                         </Link>
//                         <Link href="/account/history" className="flex items-center gap-3 text-gray-500 font-medium p-3 hover:text-[var(--green)] hover:bg-white/50 rounded-lg transition-colors">
//                             <i className="bi bi-cart3 text-xl"></i>
//                             <span>Lịch sử thanh toán</span>
//                         </Link>
//                         <button className="w-full flex items-center gap-3 text-gray-500 font-medium p-3 hover:text-[var(--green)] hover:bg-white/50 rounded-lg transition-colors text-left">
//                             <i className="bi bi-box-arrow-right text-xl"></i>
//                             <span>Đăng xuất</span>
//                         </button>
//                     </nav>
//                 </aside>

//                 {/* Main Content */}
//                 <main className="flex-1 p-10 bg-white">
//                     {/* Account Management Section */}
//                     <section className="mb-10">
//                         <h2 className="text-[var(--green)] font-bold text-xl mb-6 flex items-center gap-3">
//                             <i className="bi bi-flower1 text-2xl"></i>
//                             Quản lý tài khoản
//                         </h2>
//                         <div className="bg-white border border-gray-200 rounded-[var(--radius)] p-8 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//                                 <div>
//                                     <label className="block text-sm font-bold text-gray-700 mb-2">Mail</label>
//                                     <input
//                                         type="email"
//                                         value={user?.email || ""}
//                                         readOnly
//                                         className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-600 bg-gray-50 outline-none focus:border-[var(--green)]"
//                                     />
//                                 </div>
//                                 <div>
//                                     <div className="flex justify-between items-center mb-2">
//                                         <label className="block text-sm font-bold text-gray-700">Mật khẩu</label>
//                                     </div>
//                                     <input
//                                         type="password"
//                                         value="**********"
//                                         readOnly
//                                         className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-600 outline-none focus:border-[var(--green)] mb-1"
//                                     />
//                                     <div className="text-right mt-1">
//                                         <ChangePassword />
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </section>

//                     {/* Detailed Info Section */}
//                     <section>
//                         <h2 className="text-[var(--green)] font-bold text-xl mb-6 flex items-center gap-3">
//                             <i className="bi bi-flower1 text-2xl"></i>
//                             Quản lý thông tin chi tiết
//                         </h2>
//                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
//                             {/* Basic Info */}
//                             <div className="bg-white border border-gray-200 rounded-[var(--radius)] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.05)] flex flex-col">
//                                 <h3 className="font-bold text-black text-lg mb-6">Thông tin cơ bản</h3>

//                                 <div className="space-y-6 flex-1">
//                                     {/* Field */}
//                                     <div className="group">
//                                         <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Họ và tên</label>
//                                         <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
//                                             <span className="flex-1 text-black font-semibold">{user?.fullName || "Chưa cập nhật"}</span>
//                                             <button className="text-gray-400 hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
//                                         </div>
//                                     </div>
//                                     <div className="group">
//                                         <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Giới tính</label>
//                                         <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
//                                             <span className="flex-1 text-black font-semibold">{user?.gender || "Chưa cập nhật"}</span>
//                                             <button className="text-gray-400 hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
//                                         </div>
//                                     </div>
//                                     <div className="group">
//                                         <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Ngày sinh</label>
//                                         <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
//                                             <span className="flex-1 text-black font-semibold">{user?.dateOfBirth || "Chưa cập nhật"}</span>
//                                             <button className="text-gray-400 hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
//                                         </div>
//                                     </div>
//                                     <div className="group">
//                                         <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Số điện thoại</label>
//                                         <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
//                                             <span className="flex-1 text-black font-semibold">{user?.phoneNumber || "Chưa cập nhật"}</span>
//                                             <button className="text-gray-400 hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Shipping Info */}
//                             <div className="flex flex-col">
//                                 <h3 className="font-bold text-black text-lg mb-4">Thông tin nhận hàng</h3>

//                                 <div className="bg-gray-50 border border-gray-200 rounded-[var(--radius)] p-5 mb-4 relative hover:border-[var(--green)] transition-all">
//                                     <div className="absolute top-3 right-3 flex gap-3 text-gray-400">
//                                         <button className="hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
//                                         <button className="hover:text-red-500"><i className="bi bi-trash text-lg"></i></button>
//                                     </div>
//                                     <h4 className="font-bold text-gray-900 mb-3 text-base">Thông tin 1 (Mặc định)</h4>
//                                     <div className="grid grid-cols-[110px_1fr] gap-x-2 gap-y-2 text-sm text-gray-600">
//                                         <span className="font-bold text-gray-800">Địa chỉ</span>
//                                         <span>{user?.address || "Chưa cập nhật"}</span>

//                                         <span className="font-bold text-gray-800">Số điện thoại</span>
//                                         <span>{user?.phoneNumber || "Chưa cập nhật"}</span>

//                                         <span className="font-bold text-gray-800">Người nhận</span>
//                                         <span>{user?.fullName || "Chưa cập nhật"}</span>
//                                     </div>
//                                 </div>

//                                 <button className="w-full bg-[var(--green)] text-white font-bold py-3.5 rounded-[var(--radius)] hover:bg-[#4a9c24] transition-colors shadow-md mt-auto">
//                                     Thêm thông tin mới
//                                 </button>
//                             </div>
//                         </div>
//                     </section>
//                     <Copyright />
//                 </main>
//             </div>
//         </div>
//     );
// };

// export default Account;