(function studentManager() {
    // Array of Objects to store student data
    const classroom = [
        { name: "Alice", marks: [85, 90, 92] },
        { name: "Bob", marks: [70, 65, 80] },
        { name: "Charlie", marks: [95, 88, 91] },
        { name: "David", marks: [60, 72, 68] }
    ];

    console.log("%c--- Student Grade Manager ---", "color: #6f42c1; font-weight: bold;");

    let overallTotal = 0;
    let bestStudent = { name: "", avg: 0 };

    classroom.forEach(student => {
        // Calculate average using reduce
        const sum = student.marks.reduce((a, b) => a + b, 0);
        const average = (sum / student.marks.length).toFixed(2);
        
        console.log(`Student: %c${student.name}`, "font-weight: bold;");
        console.log(`Marks: [${student.marks.join(", ")}] | Average: ${average}`);

        // Track the top student
        if (parseFloat(average) > bestStudent.avg) {
            bestStudent = { name: student.name, avg: parseFloat(average) };
        }
        
        overallTotal += parseFloat(average);
    });

    const classAverage = (overallTotal / classroom.length).toFixed(2);

    console.log("------------------------------");
    console.log(`%cClass Average: ${classAverage}`, "color: blue;");
    console.log(`%cTop Performer: ${bestStudent.name} (${bestStudent.avg})`, "color: green; font-weight: bold;");
})();
