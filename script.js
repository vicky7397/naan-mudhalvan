document.getElementById("gradingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const rollNumber = document.getElementById("rollNumber").value.trim();
  const marks = parseInt(document.getElementById("marks").value);

  if (isNaN(marks) || marks < 0 || marks > 100) {
    alert("Please enter valid marks between 0 and 100.");
    return;
  }

  let grade;
  if (marks >= 90) {
    grade = "A";
  } else if (marks >= 75) {
    grade = "B";
  } else if (marks >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Roll Number:</strong> ${rollNumber}</p>
    <p><strong>Marks:</strong> ${marks}</p>
    <p><strong>Grade:</strong> ${grade}</p>
  `;
});
