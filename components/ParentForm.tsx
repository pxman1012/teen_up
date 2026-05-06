"use client";
import { useState } from "react";
import { api } from "@/lib/api";

export default function ParentForm({ onCreated }: any) {
    const [name, setName] = useState("");

    const handleCreate = async () => {
        await api("/api/parents", {
            method: "POST",
            body: JSON.stringify({
                name,
                phone: "123",
                email: "test@gmail.com",
            }),
        });
        setName("");
        onCreated();
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-semibold mb-3">Create Parent</h2>

            <div className="flex gap-2">
                <input
                    className="border p-2 rounded w-full"
                    placeholder="Parent name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button
                    onClick={handleCreate}
                    className="bg-blue-600 text-white px-4 rounded"
                >
                    Create
                </button>
            </div>
        </div>
    );
}