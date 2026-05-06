"use client";
import { api } from "@/lib/api";

export default function ClassCard({ cls, studentId }: any) {
    const register = async () => {
        if (!studentId) return alert("Select student first");

        try {
            await api(`/api/classes/${cls.id}/register`, {
                method: "POST",
                body: JSON.stringify({ student_id: Number(studentId) }),
            });
            alert("Registered!");
        } catch (e: any) {
            alert(e.message);
        }
    };

    return (
        <div className="border p-3 rounded-lg flex justify-between items-center">
            <div>
                <p className="font-medium">{cls.name}</p>
                <p className="text-sm text-gray-500">
                    {cls.time_slot} • {cls.teacher_name}
                </p>
            </div>

            <button
                onClick={register}
                className="bg-indigo-600 text-white px-3 py-1 rounded"
            >
                Register
            </button>
        </div>
    );
}