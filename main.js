const Student = { name: "", degree: 0, maxDegree: 100 };

let name = prompt("Enter your name");
let degree = prompt("Enter your degree");

Student.name = name;
Student.degree = Number(degree);

let grade;

if (Student.degree >= 90) {
  grade = "ممتاز";
}else if (Student.degree >= 75) {
  grade = "جيد";
}else if (Student.degree >= 50) {
    grade = "مقبول";
}else {
    grade = "راسب";
};

console.log(grade);

let status;

if (Student.degree >= 50) {
    status = "ناجح";
}else {
    status = "راسب";
};

console.log(`الطالب ${Student.name} بيكون ${status}`);

if (status === "ناجح") {

document.write(`
    <div class="card pass">
        <h1>الطالب ${Student.name}</h1>
        <h2>تقديره بيكون ${grade}</h2>
        <p>الدرجة: ${Student.degree} من ${Student.maxDegree}</p>
        <p>النتيجة: ${status}</p>
        <hr>
    </div>
    `)}else {
        document.write(`
    <div class="card fail">
        <h1>الطالب ${Student.name}</h1>
        <h2>تقديره بيكون ${grade}</h2>
        <p>الدرجة: ${Student.degree} من ${Student.maxDegree}</p>
        <p>النتيجة: ${status}</p>
        <hr>
    </div>
    `)
    };

console.log(10 =="10"); // true

// عشان ال == بتقارن قيمة بقيمة فقط

console.log(10 ==="10"); // false

// عشان ال === بتقارن قيمة ونوع البيانات

console.log(10 != "10"); // false

// عشان ال != بتقارن قيمة بقيمة فقط بس بالعكس

console.log(10 !== "10"); // true

// عشان ال !== بتقارن قيمة ونوع البيانات بس بالعكس

console.log(10 == degree);

console.log(10 === degree);

console.log(10 != degree);

console.log(10 !== degree);