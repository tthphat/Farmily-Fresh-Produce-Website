"use client";

import Copyright from '@/components/Copyright';
import { ChangePassword } from '@/components/account/ChangePassword';
import { useAccount } from '@/context/AccountContext';
import Loading from '@/components/Loading';
import formatDateTime from '@/lib/formatDateTime';
import EditableField from './EditableField';
import { FullnameField, PhonenumberField, AddressField, DateOfBirthField, GenderField } from '@/lib/field.schema';
import { updateProfile } from '@/services/user';
import ShippingInfo from '@/components/account/ShippingInfo';

const General = () => {
    const { user, loading, refetchUser } = useAccount();

    if (loading || !user) {
        return (
            <div className="flex items-center justify-center h-full w-full">
                <Loading />
            </div>
        );
    }

    return (
        <section className='w-full'>
            <section className="flex-1 p-10 bg-white border-b border-gray-200">
                {/* Account Management Section */}
                <section className="mb-10">
                    <h2 className="text-[var(--green)] font-bold text-xl mb-6 flex items-center gap-3">
                        <i className="bi bi-flower1 text-2xl"></i>
                        Quản lý tài khoản
                    </h2>
                    <div className="bg-white border border-gray-200 rounded-[var(--radius)] p-8 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Mail</label>
                                <input
                                    type="email"
                                    value={user?.email || ""}
                                    readOnly
                                    disabled={true}
                                    className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-600 bg-gray-50 outline-none focus:border-[var(--green)]"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-bold text-gray-700">Mật khẩu</label>
                                </div>
                                <input
                                    type="password"
                                    value="**********"
                                    readOnly
                                    disabled={true}
                                    className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-600 outline-none focus:border-[var(--green)] mb-1"
                                />
                                <div className="text-right mt-1">
                                    <ChangePassword />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Detailed Info Section */}
                <section>
                    <h2 className="text-[var(--green)] font-bold text-xl mb-6 flex items-center gap-3">
                        <i className="bi bi-flower1 text-2xl"></i>
                        Quản lý thông tin chi tiết
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {/* Basic Info */}
                        <div className="bg-white border border-gray-200 rounded-[var(--radius)] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.05)] flex flex-col">
                            <h3 className="font-bold text-black text-lg mb-6">Thông tin cơ bản</h3>

                            <div className="space-y-6 flex-1">
                                {/* Field */}
                                {/* Full name */}
                                <EditableField
                                    label="Họ và tên"
                                    value={user?.fullname}
                                    onSave={async (value) => {
                                        await updateProfile({ fullname: value });
                                    }}
                                    refetch={refetchUser}
                                    schema={FullnameField}
                                />
                                {/* Gender */}
                                <EditableField
                                    label="Giới tính"
                                    value={user?.gender}
                                    type="select"
                                    schema={GenderField}
                                    onSave={async (value) => {
                                        await updateProfile({ gender: value });
                                    }}
                                    refetch={refetchUser}
                                    renderInput={(value, setValue) => (
                                        <select value={value} onChange={e => setValue(e.target.value)}>
                                            <option value="">-- Chọn giới tính --</option>
                                            <option value="Nam">Nam</option>
                                            <option value="Nữ">Nữ</option>
                                            <option value="Khác">Khác</option>
                                        </select>
                                    )}
                                />
                                {/* Date of birth */}
                                <EditableField
                                    label="Ngày sinh"
                                    value={new Date(user?.date_of_birth).toLocaleDateString("vi-VN")}
                                    type="date"
                                    onSave={async (value) => {
                                        await updateProfile({ date_of_birth: value });
                                    }}
                                    refetch={refetchUser}
                                    schema={DateOfBirthField}
                                />
                                {/* Phone number */}
                                <EditableField
                                    label="Số điện thoại"
                                    value={user?.phonenumber}
                                    onSave={async (value) => {
                                        await updateProfile({ phonenumber: value });
                                    }}
                                    refetch={refetchUser}
                                    schema={PhonenumberField}
                                />
                                {/* Address */}
                                <EditableField
                                    label="Địa chỉ"
                                    value={user?.address}
                                    placeholder="Số nhà, tên đường, quận/huyện, tỉnh/thành phố"
                                    onSave={async (value) => {
                                        await updateProfile({ address: value });
                                    }}
                                    refetch={refetchUser}
                                    schema={AddressField}
                                    renderInput={(value, setValue) => (
                                        <textarea
                                            value={value}
                                            onChange={(e) => setValue(e.target.value)}
                                            rows={3}
                                            className="w-full bg-transparent outline-none font-semibold resize-none"
                                            autoFocus
                                        />
                                    )}
                                />
                                {/* Create date */}
                                <div className="group">
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Ngày tạo</label>
                                    <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                                        <span className="flex-1 text-black font-semibold">{formatDateTime(user?.createdate) || "Chưa cập nhật"}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Shipping Info */}
                        <ShippingInfo />

                    </div>
                </section>
            </section>
            <Copyright />
        </section>
    );
};

export default General;
