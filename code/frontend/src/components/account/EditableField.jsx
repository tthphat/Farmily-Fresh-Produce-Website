"use client";
import { useState } from "react";

export default function EditableField({
    label,
    value,
    type = "text",
    placeholder = "Chưa cập nhật",
    onSave,
    renderInput, // optional: custom input (radio, date…)
}) {
    const [editing, setEditing] = useState(false);
    const [localValue, setLocalValue] = useState(value || "");

    const handleCancel = () => {
        setLocalValue(value || "");
        setEditing(false);
    };

    const handleSave = async () => {
        await onSave(localValue);
        setEditing(false);
    };

    return (
        <div className="group">
            <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">
                {label}
            </label>

            <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                {editing ? (
                    <>
                        <div className="flex-1">
                            {renderInput ? (
                                renderInput(localValue, setLocalValue)
                            ) : (
                                <input
                                    type={type}
                                    value={localValue}
                                    onChange={(e) => setLocalValue(e.target.value)}
                                    className="w-full bg-transparent outline-none font-semibold"
                                    autoFocus
                                />
                            )}
                        </div>

                        <button
                            onClick={handleSave}
                            className="text-green-600 hover:text-green-700 mx-2"
                        >
                            ✔
                        </button>

                        <button
                            onClick={handleCancel}
                            className="text-gray-400 hover:text-red-500"
                        >
                            ✖
                        </button>
                    </>
                ) : (
                    <>
                        <span className="flex-1 text-black font-semibold">
                            {value || placeholder}
                        </span>
                        <button
                            onClick={() => setEditing(true)}
                            className="text-gray-400 hover:text-[var(--green)]"
                        >
                            <i className="bi bi-pencil text-lg"></i>
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
