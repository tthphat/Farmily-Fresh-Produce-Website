"use client";

import { useState, useEffect } from "react";
import { ZodError } from "zod";

export default function EditableField({
    label,
    value,
    type = "text",
    placeholder = "Chưa cập nhật",
    onSave,
    refetch,
    schema,
    renderInput, // optional: custom input (radio, date…)
}) {
    const [editing, setEditing] = useState(false);
    const [localValue, setLocalValue] = useState(value || "");
    const [error, setError] = useState("");

    // console.log("Frontend-EditableField value: ", value);
    // console.log("Frontend-EditableField type-value: ", typeof value);
    // console.log("Frontend-EditableField localValue: ", localValue);

    const handleCancel = () => {
        setLocalValue(value || "");
        setEditing(false);
        setError("");
    };

    const handleSave = async () => {
        if (schema) {
            const result = schema.safeParse(localValue); // trả về object { success: true, data: any} or { success: false, error: ZodError }
            console.log("Frontend-EditableField localValue: ", localValue);
            if (!result.success) {
                console.log("Frontend-EditableField error: ", result.error);
                setError(result.error.issues[0].message);
                return;
            }
        }

        setError("");
        await onSave(localValue);
        setEditing(false);
        await refetch();
    };

    useEffect(() => {
        setLocalValue(value ?? "");
    }, [value])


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
                            className="text-gray-400 hover:text-red-700"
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
