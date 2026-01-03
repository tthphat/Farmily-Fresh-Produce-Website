"use client";
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getAllNews, createNews, updateNews, deleteNews, uploadNewsImage } from '@/services/news';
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

const NewsManagement = () => {
    const { token } = useAuth();
    const [newsList, setNewsList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        newstitle: '',
        newscontent: '',
        newsimage: '',
        imageFile: null
    });

    const [isEditing, setIsEditing] = useState(false);
    const [currentId, setCurrentId] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            setLoading(true);
            const response = await getAllNews();
            // Check response structure
            if (response && Array.isArray(response)) {
                setNewsList(response);
            } else if (response && Array.isArray(response.data)) {
                setNewsList(response.data);
            } else {
                setNewsList([]);
            }
        } catch (error) {
            console.error("Failed to fetch news:", error);
            setNewsList([]);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (item = null) => {
        if (item) {
            setFormData({
                newstitle: item.newstitle,
                newscontent: item.newscontent,
                newsimage: item.newsimage || '',
                imageFile: null
            });
            setCurrentId(item.newsid);
            setIsEditing(true);
        } else {
            setFormData({
                newstitle: '',
                newscontent: '',
                newsimage: '',
                imageFile: null
            });
            setIsEditing(false);
            setCurrentId(null);
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setFormData({ newstitle: '', newscontent: '', newsimage: '', imageFile: null });
        setUploading(false);
    };

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'imageFile') {
            setFormData(prev => ({ ...prev, imageFile: files[0] }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            let finalImageUrl = formData.newsimage;

            // Upload image if file is selected
            if (formData.imageFile) {
                setUploading(true);
                try {
                    finalImageUrl = await uploadNewsImage(formData.imageFile, token);
                } catch (uploadError) {
                    toast.error("Image upload failed: " + uploadError.message);
                    setUploading(false);
                    return;
                }
            }

            const payload = {
                title: formData.newstitle,
                content: formData.newscontent,
                image: finalImageUrl,
                author: "Farmily"
            };

            if (isEditing) {
                await updateNews(currentId, payload, token);
                toast.success("Article updated successfully!");
            } else {
                await createNews(payload, token);
                toast.success("Article created successfully!");
            }
            fetchNews();
            handleCloseModal();
        } catch (error) {
            toast.error(error.message || "Something went wrong");
        } finally {
            setUploading(false);
        }
    };

    const confirmDelete = async () => {
        if (!deleteId) return;
        try {
            await deleteNews(deleteId, token);
            toast.success("Article deleted successfully!");
            fetchNews();
        } catch (error) {
            toast.error(error.message);
        } finally {
            setShowDeleteDialog(false);
            setDeleteId(null);
        }
    };

    const handleDeleteClick = (id) => {
        setDeleteId(id);
        setShowDeleteDialog(true);
    };

    if (loading) return <div className="p-10 text-center text-gray-500">Loading news...</div>;

    return (
        <div className="bg-white rounded-lg">
            {/* Header with Add Button */}
            <div className="flex justify-end mb-4">
                <button
                    onClick={() => handleOpenModal()}
                    className="bg-[var(--green)] hover:bg-green-700 text-white font-bold py-2 px-6 rounded-md transition-colors shadow-sm"
                >
                    Add New Article
                </button>
            </div>

            {/* Table */}
            <div className="border border-gray-100 rounded-lg overflow-hidden">
                <div className="grid grid-cols-12 gap-4 bg-[var(--light-gray)] p-4 font-bold text-gray-600 text-sm uppercase tracking-wider">
                    <div className="col-span-6">TITLE</div>
                    <div className="col-span-2">DATE</div>
                    <div className="col-span-2 text-center">STATUS</div>
                    <div className="col-span-2 text-center">ACTIONS</div>
                </div>

                <div className="divide-y divide-gray-50">
                    {newsList.map((item) => (
                        <div key={item.newsid} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-gray-50 transition-colors">
                            <div className="col-span-6 font-medium text-gray-800 truncate flex items-center gap-3" title={item.newstitle}>
                                {item.newsimage && (
                                    <img src={item.newsimage} alt="" className="w-10 h-10 rounded object-cover bg-gray-100" />
                                )}
                                <span>{item.newstitle}</span>
                            </div>
                            <div className="col-span-2 text-gray-600 text-sm">
                                {item.createdat ? new Date(item.createdat).toLocaleDateString("en-US") : 'N/A'}
                            </div>
                            <div className="col-span-2 text-center">
                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                                    published
                                </span>
                            </div>
                            <div className="col-span-2 text-center flex justify-center gap-3">
                                <button
                                    onClick={() => handleOpenModal(item)}
                                    className="text-blue-600 hover:text-blue-800 font-bold text-sm"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDeleteClick(item.newsid)}
                                    className="text-red-500 hover:text-red-700 font-bold text-sm"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                    {newsList.length === 0 && (
                        <div className="p-8 text-center text-gray-400 italic">No news available.</div>
                    )}
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 animate-fadeIn max-h-[90vh] overflow-y-auto">
                        <h3 className="text-xl font-bold text-[var(--green)] mb-6">
                            {isEditing ? 'Update Article' : 'Create New Article'}
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                <input
                                    type="text"
                                    name="newstitle"
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[var(--green)] focus:border-transparent outline-none transition-all"
                                    value={formData.newstitle}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                                {/* File Input */}
                                <input
                                    type="file"
                                    name="imageFile"
                                    accept="image/*"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[var(--green)] outline-none mb-2"
                                    onChange={handleInputChange}
                                />
                                {formData.imageFile && (
                                    <p className="text-xs text-green-600 mb-2">Selected: {formData.imageFile.name}</p>
                                )}

                                {/* URL Fallback / Preview */}
                                {/* <div className="flex gap-2 items-center">
                                    <span className="text-xs text-gray-400 whitespace-nowrap">Current URL:</span>
                                    <input
                                        type="text"
                                        name="newsimage"
                                        className="w-full border border-gray-200 bg-gray-50 rounded-lg px-3 py-1 text-sm text-gray-500 outline-none"
                                        value={formData.newsimage}
                                        readOnly
                                    />
                                </div> */}
                                {formData.newsimage && (
                                    <div className="mt-2 text-center">
                                        <img src={formData.newsimage} alt="Preview" className="h-20 mx-auto rounded border" />
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                                <textarea
                                    required
                                    name="newscontent"
                                    rows="5"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[var(--green)] focus:border-transparent outline-none transition-all"
                                    value={formData.newscontent}
                                    onChange={handleInputChange}
                                ></textarea>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className="px-6 py-2 bg-[var(--green)] hover:bg-green-700 text-white rounded-lg font-bold shadow-md transition-all active:scale-95 disabled:opacity-70 flex items-center gap-2"
                                >
                                    {uploading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
                                    {isEditing ? 'Save Changes' : 'Create Article'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the article.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
};

export default NewsManagement;