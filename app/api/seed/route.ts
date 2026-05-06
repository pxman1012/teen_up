import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    // ===== Clear data (optional, để tránh trùng) =====
    await prisma.classRegistration.deleteMany();
    await prisma.subscription.deleteMany();
    await prisma.student.deleteMany();
    await prisma.parent.deleteMany();
    await prisma.class.deleteMany();

    // ===== Parents =====
    const parent1 = await prisma.parent.create({
      data: {
        name: "Nguyen Van A",
        phone: "0900000001",
        email: "a@gmail.com",
      },
    });

    const parent2 = await prisma.parent.create({
      data: {
        name: "Tran Thi B",
        phone: "0900000002",
        email: "b@gmail.com",
      },
    });

    // ===== Students =====
    const student1 = await prisma.student.create({
      data: {
        name: "Student 1",
        dob: new Date("2015-01-01"),
        gender: "male",
        current_grade: "5",
        parent_id: parent1.id,
      },
    });

    const student2 = await prisma.student.create({
      data: {
        name: "Student 2",
        dob: new Date("2014-05-10"),
        gender: "female",
        current_grade: "6",
        parent_id: parent1.id,
      },
    });

    const student3 = await prisma.student.create({
      data: {
        name: "Student 3",
        dob: new Date("2016-03-20"),
        gender: "male",
        current_grade: "4",
        parent_id: parent2.id,
      },
    });

    // ===== Classes =====
    const classes = await prisma.class.createMany({
      data: [
        {
          name: "Math Basic",
          subject: "Math",
          day_of_week: 1,
          time_slot: "18:00-19:00",
          teacher_name: "Mr. John",
          max_students: 2,
        },
        {
          name: "English Speaking",
          subject: "English",
          day_of_week: 2,
          time_slot: "18:00-19:00",
          teacher_name: "Ms. Anna",
          max_students: 3,
        },
        {
          name: "Science Fun",
          subject: "Science",
          day_of_week: 3,
          time_slot: "19:00-20:00",
          teacher_name: "Mr. Tom",
          max_students: 2,
        },
      ],
    });

    // ===== Subscriptions =====
    await prisma.subscription.createMany({
      data: [
        {
          student_id: student1.id,
          package_name: "10 sessions",
          start_date: new Date(),
          end_date: new Date("2026-01-01"),
          total_sessions: 10,
          used_sessions: 0,
        },
        {
          student_id: student2.id,
          package_name: "5 sessions",
          start_date: new Date(),
          end_date: new Date("2026-01-01"),
          total_sessions: 5,
          used_sessions: 0,
        },
        {
          student_id: student3.id,
          package_name: "8 sessions",
          start_date: new Date(),
          end_date: new Date("2026-01-01"),
          total_sessions: 8,
          used_sessions: 0,
        },
      ],
    });

    return Response.json({
      message: "🌱 Seed thành công!",
    });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Seed failed" }, { status: 500 });
  }
}
