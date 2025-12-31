"use client";

import { useAccount } from "@/context/AccountContext";
import { useState, useEffect } from "react";
import { getUserShippingInfo } from "@/services/user";
import { useAuth } from "@/context/AuthContext";
import AddShippingInfo from "@/components/account/AddShippingInfo";
import DeleteShippingInfo from "@/components/account/DeleteShippingInfo";

function ShippingInfo() {
    const { token } = useAuth();
    const [shippingInfo, setShippingInfo] = useState([]);
    const [isAction, setIsAction] = useState(false);

    const getShippingInfo = async () => {
        const res = await getUserShippingInfo(token);
        setShippingInfo(res);
    };

    useEffect(() => {
        getShippingInfo();
        setIsAction(false);
    }, [token, isAction]);

    return (
        <div className="flex flex-col">
            <h3 className="font-bold text-black text-lg mb-4">Thông tin nhận hàng</h3>

            {shippingInfo.map((info, index) => (
                <div key={index} className="bg-gray-50 border border-gray-200 rounded-[var(--radius)] p-5 mb-4 relative hover:border-[var(--green)] transition-all">
                    <div className="absolute top-3 right-3 flex gap-3 text-gray-400">
                        <button className="hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
                        <DeleteShippingInfo setIsAction={setIsAction} shippingID={info.contactid} />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-3 text-base">Thông tin {index + 1} {info.is_default ? "(Mặc định)" : ""}</h4>
                    <div className="grid grid-cols-[110px_1fr] gap-x-2 gap-y-2 text-sm text-gray-600">
                        <span className="font-bold text-gray-800">Người nhận</span>
                        <span>{info.receiver || "Chưa cập nhật"}</span>

                        <span className="font-bold text-gray-800">Số điện thoại</span>
                        <span>{info.phonenumber || "Chưa cập nhật"}</span>

                        <span className="font-bold text-gray-800">Địa chỉ</span>
                        <span>{info.address || "Chưa cập nhật"}</span>

                    </div>
                </div>
            ))}

            {/* TODO: chưa có chức năng */}
            {/* <button className="w-full bg-[var(--green)] text-white font-bold py-3.5 rounded-[var(--radius)] hover:bg-[#4a9c24] transition-colors shadow-md mt-auto">
                Thêm thông tin mới
            </button> */}
            <AddShippingInfo setIsAdd={setIsAction} />
        </div>
    );
}

export default ShippingInfo;
