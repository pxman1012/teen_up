"use client";

import { useEffect, useState } from "react";
import ParentForm from "@/components/ParentForm";
import StudentForm from "@/components/StudentForm";
import StudentSelector from "@/components/StudentSelector";
import ClassList from "@/components/ClassList";

export default function Page() {
    const [parents, setParents] = useState([]);
    const [students, setStudents] = useState([]);
    const [classes, setClasses] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState("");

    const load = async () => {
        setParents(await fetch("/api/parents").then((r) => r.json()));
        setStudents(await fetch("/api/students").then((r) => r.json()));
        setClasses(await fetch("/api/classes").then((r) => r.json()));
    };

    useEffect(() => {
        load();
    }, []);

    return (
        <div className="max-w-5xl mx-auto p-6 space-y-6">
            <h1 className="text-2xl font-bold">🎓 Mini LMS</h1>

            <div className="grid md:grid-cols-2 gap-4">
                <ParentForm onCreated={load} />
                <StudentForm parents={parents} onCreated={load} />
            </div>

            <StudentSelector
                students={students}
                onSelect={setSelectedStudent}
            />

            <ClassList
                classes={classes}
                studentId={selectedStudent}
            />
        </div>
    );
}