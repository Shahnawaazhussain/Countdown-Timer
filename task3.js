let students = [
{ name: 'Alice', age: 22, scores: [78, 85, 92] },
{ name: 'Bob', age: 20, scores: [88, 90, 76] },
{ name: 'Charlie', age: 21, scores: [95, 80, 85] }
];

function analyzeStudents(students) {
    let topStudent = "";
    let highestAvg = 0;

    for (let i = 0; i < students.length; i++) {
        let scores = students[i].scores;
        let sum = 0;

        for (let j = 0; j < scores.length; j++) {
            sum += scores[j];
        }

        let avg = sum / scores.length;
        console.log(students[i].name + " Average:", avg);

        if (avg > highestAvg) {
            highestAvg = avg;
            topStudent = students[i].name;
        }
    }

    console.log("Top Student:", topStudent, "with an average score of", highestAvg);
}

analyzeStudents(students);