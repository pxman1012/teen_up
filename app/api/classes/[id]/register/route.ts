import { prisma } from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: { id: string } },
) {
  const classId = Number(params.id);
  const { student_id } = await req.json();

  const cls = await prisma.class.findUnique({
    where: { id: classId },
    include: { registrations: true },
  });

  if (!cls) return Response.json({ error: "Class not found" });

  // 1. Check max_students
  if (cls.registrations.length >= cls.max_students) {
    return Response.json({ error: "Class full" }, { status: 400 });
  }

  // 2. Check trùng lịch
  const conflicts = await prisma.classRegistration.findMany({
    where: {
      student_id,
      class: {
        day_of_week: cls.day_of_week,
        time_slot: cls.time_slot,
      },
    },
    include: { class: true },
  });

  if (conflicts.length > 0) {
    return Response.json({ error: "Schedule conflict" }, { status: 400 });
  }

  // 3. Check subscription
  const sub = await prisma.subscription.findFirst({
    where: {
      student_id,
      end_date: { gte: new Date() },
      used_sessions: { lt: prisma.subscription.fields.total_sessions },
    },
  });

  if (!sub) {
    return Response.json({ error: "No valid subscription" }, { status: 400 });
  }

  // 4. Tạo đăng ký
  const reg = await prisma.classRegistration.create({
    data: {
      class_id: classId,
      student_id,
    },
  });

  // 5. tăng used_sessions
  await prisma.subscription.update({
    where: { id: sub.id },
    data: {
      used_sessions: { increment: 1 },
    },
  });

  return Response.json(reg);
}
