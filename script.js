const subjects = [
  "Mathematics",
  "Science",
  "Coding",
  "English",
  "Chemistry",
];

const subjectList = document.getElementById("inputs");

subjects.forEach((subject) => {
    inputs.innerHTML += `
    <label>${subject}</label>
    <input type="Number" min="0" max="100" placeholder="Enter marks id="${subject}">
    `;
});

function calculateAverage() {
    const marks = [];

    for (const subject of subjects) {
        const value = document.getElementById(subject).value;
        if (value === "" || Number(value) < 0 || Number(value) > 100) {
            document.getElementById("result").innerText = "Please enter valid marks between 0 & 100.";
            return;
        }
        marks.push(Number(value));
    }
    const total = marks.reduce((sum, mark) => sum + mark, 0);

    const percentage = total / subjects.length;

    let grade;

        if (percentage >= 90) grade = "A";
        else if (percentage >= 80) grade = "B";
        else if (percentage >= 70) grade = "C";
        else if (percentage >= 60) grade = "D";
        else grade = "F";
        
    const status = marks.every(mark => mark >= 35)
        ? "PASS"
        : "FAIL";
    
    document.getElementById("result").innerText = `
        <h3>Your Result</h3>
        Total: ${total} / 500<br>
        Percentage: ${percentage.toFixed(2)}%<br>
        Grade: ${grade}<br>
        Status: ${status}
        `;
}