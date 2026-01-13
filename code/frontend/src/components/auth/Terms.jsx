"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
    DialogFooter
} from "@/components/ui/dialog";

function Terms() {
    return (
        <Dialog className="z-1000">
            <DialogTrigger className="text-green-600 underline">
                Điều khoản
            </DialogTrigger>

            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Điều khoản & Dịch vụ</DialogTitle>
                </DialogHeader>

                {/* Nội dung Terms */}
                <div className="max-h-[60vh] overflow-y-auto text-sm leading-relaxed space-y-4">
                    <p>
                        Khi tạo tài khoản và sử dụng website <strong>Farmily Fresh</strong>,
                        bạn xác nhận đã đọc, hiểu và đồng ý với các điều khoản sau:
                    </p>

                    <div>
                        <h4 className="font-semibold">1. Tài khoản người dùng</h4>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Bạn phải cung cấp thông tin đăng ký chính xác và đầy đủ.</li>
                            <li>Bạn chịu trách nhiệm bảo mật thông tin đăng nhập của mình.</li>
                            <li>Không chia sẻ tài khoản cho bên thứ ba.</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold">2. Quyền và nghĩa vụ</h4>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Không sử dụng website cho mục đích gian lận hoặc trái pháp luật.</li>
                            <li>Không can thiệp hoặc gây ảnh hưởng đến hệ thống.</li>
                            <li>Tuân thủ các quy định khi sử dụng dịch vụ.</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold">3. Thông tin cá nhân</h4>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Thông tin cá nhân được dùng để tạo và quản lý tài khoản.</li>
                            <li>Hỗ trợ đặt hàng và chăm sóc khách hàng.</li>
                            <li>Farmily Fresh Produce Website cam kết bảo mật thông tin người dùng.</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold">4. Thay đổi dịch vụ</h4>
                        <p>
                            Farmily Fresh có quyền cập nhật, thay đổi hoặc tạm ngừng dịch vụ
                            khi cần thiết mà không cần báo trước.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold">5. Giới hạn trách nhiệm</h4>
                        <p>
                            Farmily Fresh không chịu trách nhiệm cho các thiệt hại gián tiếp
                            phát sinh trong quá trình sử dụng website.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold">6. Chấp nhận điều khoản</h4>
                        <p>
                            Việc tiếp tục sử dụng website đồng nghĩa với việc bạn chấp nhận
                            toàn bộ các điều khoản trên. Nếu không đồng ý, vui lòng không tiếp
                            tục đăng ký.
                        </p>
                    </div>

                    <p className="text-xs text-gray-500">
                        Điều khoản có hiệu lực kể từ thời điểm bạn đăng ký tài khoản.
                    </p>
                </div>

                <DialogFooter>
                    <DialogClose className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">
                        Đóng
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>

    );
}

export default Terms;