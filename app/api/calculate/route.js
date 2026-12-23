// Node.js API route: validates marks and calculates a student's result.
export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const subjects = body.subjects;

    if (!name) {
      return Response.json({ error: "Please enter the student's name." }, { status: 400 });
    }

    if (!Array.isArray(subjects) || subjects.length === 0) {
      return Response.json({ error: "Please enter at least one subject and mark." }, { status: 400 });
    }

    for (const subject of subjects) {
      const subjectName = String(subject.name || "").trim();
      const mark = Number(subject.mark);

      if (!subjectName) {
        return Response.json({ error: "Every subject must have a name." }, { status: 400 });
      }
      if (subject.mark === "" || !Number.isFinite(mark) || mark < 0 || mark > 100) {
        return Response.json({ error: "Each mark must be a number from 0 to 100." }, { status: 400 });
      }
    }

    const total = subjects.reduce((sum, subject) => sum + Number(subject.mark), 0);
    const average = total / subjects.length;
    const percentage = (total / (subjects.length * 100)) * 100;

    // Simple grading scale used for this demonstration.
    let grade;
    if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 50) grade = "D";
    else grade = "F";

    return Response.json({
      name,
      total,
      average: Number(average.toFixed(2)),
      percentage: Number(percentage.toFixed(2)),
      grade,
      status: percentage >= 50 ? "Pass" : "Fail"
    });
  } catch {
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}