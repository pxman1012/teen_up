"use client";

export default function StudentSelector({ students, onSelect }: any) {
    return (
        <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-semibold mb-3">Select Student</h2>

            <select
                className="border p-2 rounded w-full"
                onChange={(e) => onSelect(e.target.value)}
            >
                <option>Select Student</option>
                {students.map((s: any) => (
                    <option key={s.id} value={s.id}>
                        {s.name}
                    </option>
                ))}
            </select>
        </div>
    );
}