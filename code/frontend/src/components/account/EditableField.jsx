"use client";

import { useState } from "react";
import { ZodError } from "zod";

export default function EditableField({
    label,
    value,
    type = "text",
    placeholder = "Chưa cập nhật",
    onSave,
    schema,
    renderInput, // optional: custom input (radio, date…)
}) {
    const [editing, setEditing] = useState(false);
    const [localValue, setLocalValue] = useState(value || "");
    const [error, setError] = useState("");

    const handleCancel = () => {
        setLocalValue(value || "");
        setEditing(false);
    };

    const handleSave = async () => {
        if (schema) {
            const result = schema.safeParse(localValue);

            if (!result.success) {
                setError(result.error.errors?.[0]?.message || "Dữ liệu không hợp lệ");
                return;
            }
        }

        setError("");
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
            {
                error && (
                    <p className="mt-1 text-sm text-red-500">
                        {error}
                    </p>
                )
            }
        </div>
    );
}
