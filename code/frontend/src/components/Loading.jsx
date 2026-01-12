import { Loader2 } from "lucide-react";

const Loading = ({ message = "Đang tải..." }) => {
    return (
        <div className="flex items-center justify-center h-screen">
            <Loader2 className="animate-spin" />
            <p className="ml-2">{message}</p>
        </div>
    );
};

export default Loading;