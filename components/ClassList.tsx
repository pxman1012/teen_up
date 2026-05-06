import ClassCard from "./ClassCard";

export default function ClassList({ classes, studentId }: any) {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    return (
        <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-semibold mb-3">Weekly Classes</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {days.map((day, index) => (
                    <div key={index}>
                        <h3 className="font-medium mb-2">{day}</h3>

                        <div className="space-y-2">
                            {classes
                                .filter((c: any) => c.day_of_week === index)
                                .map((c: any) => (
                                    <ClassCard
                                        key={c.id}
                                        cls={c}
                                        studentId={studentId}
                                    />
                                ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}