 "use client";

import { useEffect, useMemo, useState } from "react";

const startingSubjects = [
  { id: 1, name: "Mathematics", mark: "" },
  { id: 2, name: "English", mark: "" },
  { id: 3, name: "Science", mark: "" }
];

export default function Home() {
  const [studentName, setStudentName] = useState("");
  const [subjects, setSubjects] = useState(startingSubjects);
  const [students, setStudents] = useState([]);
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Load saved class records from this browser.
  useEffect(() => {
    const saved = localStorage.getItem("gradeCalculatorStudents");
    if (saved) {
      try { setStudents(JSON.parse(saved)); } catch { setStudents([]); }
    }
    setStorageLoaded(true);
  }, []);

  // Save class records after the first browser load.
  useEffect(() => {
    if (storageLoaded) {
      localStorage.setItem("gradeCalculatorStudents", JSON.stringify(students));
    }
  }, [students, storageLoaded]);

  const classAverage = useMemo(() => {
    if (students.length === 0) return 0;
    return students.reduce((sum, student) => sum + student.percentage, 0) / students.length;
  }, [students]);

  function updateSubject(id, field, value) {
    setSubjects(current =>
      current.map(subject => subject.id === id ? { ...subject, [field]: value } : subject)
    );
  }

  function addSubject() {
    setSubjects(current => [
      ...current,
      { id: Date.now(), name: "", mark: "" }
    ]);
  }

  function removeSubject(id) {
    if (subjects.length === 1) return;
    setSubjects(current => current.filter(subject => subject.id !== id));
  }

  async function calculateGrade(event) {
    event.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: studentName, subjects })
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Please check the information entered.");
        return;
      }

      setResult(data);
      setStudents(current => [
        ...current.filter(student => student.name.toLowerCase() !== data.name.toLowerCase()),
        { ...data, id: Date.now() }
      ]);
    } catch {
      setError("Could not calculate the result. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setStudentName("");
    setSubjects(startingSubjects);
    setResult(null);
    setError("");
  }

  function clearClass() {
    setStudents([]);
    setResult(null);
    localStorage.removeItem("gradeCalculatorStudents");
  }

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand-mark">G</div>
        <div>
          <p className="eyebrow">ACADEMIC TOOL</p>
          <h1>Student Grade Calculator</h1>
        </div>
      </header>

      <section className="intro">
        <p className="eyebrow">SIMPLE • FAST • ACCURATE</p>
        <h2>Calculate student results with ease.</h2>
        <p>Enter a student's subjects and marks to see their total, average, percentage and grade.</p>
      </section>

      <div className="content-grid">
        <section className="panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">NEW RESULT</p>
              <h2>Student information</h2>
            </div>
            <span className="step">01</span>
          </div>

          <form onSubmit={calculateGrade}>
            <label className="field-label" htmlFor="studentName">Student name</label>
            <input
              id="studentName"
              value={studentName}
              onChange={event => setStudentName(event.target.value)}
              placeholder="Enter student's full name"
              required
            />

            <div className="subject-title">
              <div>
                <label className="field-label">Subjects and marks</label>
                <p className="helper">Each mark must be between 0 and 100.</p>
              </div>
              <button type="button" className="add-button" onClick={addSubject}>+ Add subject</button>
            </div>

            <div className="subject-list">
              {subjects.map((subject, index) => (
                <div className="subject-row" key={subject.id}>
                  <span className="subject-number">{String(index + 1).padStart(2, "0")}</span>
                  <input
                    aria-label={`Subject ${index + 1} name`}
                    value={subject.name}
                    onChange={event => updateSubject(subject.id, "name", event.target.value)}
                    placeholder="Subject name"
                    required
                  />
                  <input
                    aria-label={`Subject ${index + 1} mark`}
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    value={subject.mark}
                    onChange={event => updateSubject(subject.id, "mark", event.target.value)}
                    placeholder="Mark / 100"
                    required
                  />
                  <button
                    type="button"
                    className="remove-button"
                    onClick={() => removeSubject(subject.id)}
                    aria-label="Remove subject"
                    disabled={subjects.length === 1}
                  >×</button>
                </div>
              ))}
            </div>

            {error && <p className="error" role="alert">{error}</p>}

            <div className="actions">
              <button className="primary-button" type="submit" disabled={loading}>
                {loading ? "Calculating..." : "Calculate grade"}
              </button>
              <button className="secondary-button" type="button" onClick={resetForm}>Reset</button>
            </div>
          </form>
        </section>

        <section className="panel result-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CALCULATION</p>
              <h2>Student result</h2>
            </div>
            <span className="step">02</span>
          </div>

          {result ? (
            <div className="result-content">
              <p className="result-caption">RESULT FOR</p>
              <h3>{result.name}</h3>
              <div className="grade-display">
                <span className="grade-letter">{result.grade}</span>
                <div>
                  <strong>{result.status}</strong>
                  <p>Final grade</p>
                </div>
              </div>
              <div className="stats-grid">
                <div className="stat"><span>Total marks</span><strong>{result.total}</strong></div>
                <div className="stat"><span>Average</span><strong>{result.average}</strong></div>
                <div className="stat"><span>Percentage</span><strong>{result.percentage}%</strong></div>
              </div>
            </div>
          ) : (
            <div className="empty-result">
              <div className="empty-icon">∑</div>
              <h3>Your result will appear here.</h3>
              <p>Enter the student's information and select Calculate grade.</p>
            </div>
          )}
          <div className="grading-note">
            <strong>Grading scale</strong>
            <p>A: 80–100 · B: 70–79 · C: 60–69 · D: 50–59 · F: Below 50</p>
            <p className="helper">Pass mark: 50%. This is the demonstration grading scale.</p>
          </div>
        </section>
      </div>

      <section className="panel class-panel">
        <div className="section-heading class-heading">
          <div>
            <p className="eyebrow">CLASS OVERVIEW</p>
            <h2>Students entered</h2>
          </div>
          <span className="student-count">{students.length} {students.length === 1 ? "student" : "students"}</span>
        </div>

        <div className="class-average">
          <div>
            <span>Class average</span>
            <strong>{classAverage.toFixed(2)}%</strong>
          </div>
          <p>Average percentage of all students currently recorded.</p>
        </div>

        {students.length > 0 ? (
          <>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Student</th><th>Total</th><th>Average</th><th>Grade</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.total}</td>
                      <td>{student.average}</td>
                      <td><span className="grade-pill">{student.grade}</span></td>
                      <td><span className={student.status === "Pass" ? "pass" : "fail"}>{student.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className="clear-button" onClick={clearClass} type="button">Clear class records</button>
          </>
        ) : (
          <p className="no-students">No student results yet. Calculate a result to add the first student.</p>
        )}
      </section>

      <footer>
        <span>STUDENT GRADE CALCULATOR</span>
        <span>Built with React, Next.js and JavaScript</span>
      </footer>
    </main>
  );
}