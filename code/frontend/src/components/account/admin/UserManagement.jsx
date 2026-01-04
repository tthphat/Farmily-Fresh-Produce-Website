"use client";
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getAllUsers, updateUserStatus } from '@/services/user';
import { toast } from 'sonner';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const UserManagement = () => {
    const { token } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState(null);
    const [showStatusDialog, setShowStatusDialog] = useState(false);

    useEffect(() => {
        if (token) {
            fetchUsers();
        }
    }, [token]);

    const fetchUsers = async () => {
        try {
            const data = await getAllUsers(token);
            setUsers(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to fetch users:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleStatusClick = (user) => {
        setSelectedUser(user);
        setShowStatusDialog(true);
    };

    const confirmToggleStatus = async () => {
        if (!selectedUser) return;
        const user = selectedUser;
        const newStatus = user.state === 'Active' ? 'Lock' : 'Active';

        try {
            await updateUserStatus(user.userid, newStatus, token);
            setUsers(prev => prev.map(u => u.userid === user.userid ? { ...u, state: newStatus } : u));
            toast.success(`User ${newStatus === 'Lock' ? 'locked' : 'unlocked'} successfully!`);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setShowStatusDialog(false);
            setSelectedUser(null);
        }
    };

    if (loading) return <div className="p-10 text-center text-gray-500">Loading users...</div>;

    return (
        <div className="bg-white rounded-lg border border-gray-100">
            {/* Header */}
            <div className="grid grid-cols-4 gap-4 bg-[var(--light-gray)] p-4 rounded-t-lg font-bold text-gray-600 text-sm uppercase tracking-wider mb-2">
                <div className="col-span-1">EMAIL</div>
                <div className="col-span-1">ROLE</div>
                <div className="col-span-1">STATUS</div>
                <div className="col-span-1 text-center">ACTIONS</div>
            </div>

            {/* List */}
            <div className="space-y-2">
                {users.map((item) => (
                    <div key={item.userid} className="grid grid-cols-4 gap-4 p-4 items-center hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-50 last:border-0">
                        <div className="col-span-1 text-gray-700 font-medium truncate" title={item.email}>
                            {item.email}
                        </div>
                        <div className="col-span-1">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.role === 'Admin'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-blue-100 text-blue-700'
                                }`}>
                                {item.role.toLowerCase()}
                            </span>
                        </div>
                        <div className="col-span-1">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.state === 'Active'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                                }`}>
                                {item.state ? item.state.toLowerCase() : 'unknown'}
                            </span>
                        </div>
                        <div className="col-span-1 text-center">
                            {item.role !== 'Admin' && (
                                <button
                                    onClick={() => handleToggleStatusClick(item)}
                                    className={`px-4 py-1.5 rounded-md text-white font-bold text-sm transition-colors ${item.state === 'Active'
                                        ? 'bg-red-600 hover:bg-red-700'
                                        : 'bg-green-600 hover:bg-green-700'
                                        }`}
                                >
                                    {item.state === 'Active' ? 'Lock' : 'Unlock'}
                                </button>
                            )}
                        </div>
                    </div>
                ))}

                {users.length === 0 && (
                    <div className="text-center py-10 text-gray-400">
                        Không tìm thấy người dùng nào.
                    </div>
                )}
            </div>

            <AlertDialog open={showStatusDialog} onOpenChange={setShowStatusDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Xác nhận thay đổi trạng thái</AlertDialogTitle>
                        <AlertDialogDescription>
                            Bạn có chắc muốn {selectedUser?.state === 'Active' ? 'khóa' : 'mở khóa'} người dùng <strong>{selectedUser?.email}</strong>?
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Hủy</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmToggleStatus} className={selectedUser?.state === 'Active' ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"}>
                            {selectedUser?.state === 'Active' ? 'Khóa' : 'Mở khóa'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
};

export default UserManagement;
