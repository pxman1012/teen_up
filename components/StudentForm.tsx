"use client";
import { useState } from "react";
import { api } from "@/lib/api";

export default function StudentForm({ parents, onCreated }: any) {
    const [name, setName] = useState("");
    const [parentId, setParentId] = useState("");

    const handleCreate = async () => {
        await api("/api/students", {
            method: "POST",
            body: JSON.stringify({
                name,
                dob: new Date(),
                gender: "male",
                current_grade: "5",
                parent_id: Number(parentId),
            }),
        });
        setName("");
        onCreated();
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-semibold mb-3">Create Student</h2>

            <div className="flex gap-2">
                <input
                    className="border p-2 rounded w-full"
                    placeholder="Student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <select
                    className="border p-2 rounded"
                    onChange={(e) => setParentId(e.target.value)}
                >
                    <option>Select Parent</option>
                    {parents.map((p: any) => (
                        <option key={p.id} value={p.id}>
                            {p.name}
                        </option>
                    ))}
                </select>

                <button
                    onClick={handleCreate}
                    className="bg-green-600 text-white px-4 rounded"
                >
                    Create
                </button>
            </div>
        </div>
    );
}