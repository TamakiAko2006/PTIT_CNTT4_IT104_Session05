var students = [
    "Nguyen Van A",
    "Nguyen Van B",
    "Nguyen Van C",
    "Nguyen Van D",
    "Nguyen Van E",
];
console.log("Danh sách sinh viên:");
for (var i = 0; i < students.length; i++) {
    console.log("".concat(i + 1, ". ").concat(students[i]));
}
