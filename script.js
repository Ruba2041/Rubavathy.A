let students = [];
let editIndex = -1;

document.getElementById('studentForm').addEventListener('submit', function(e){
    e.preventDefault();
    addOrUpdateStudent();
});

function addOrUpdateStudent() {
    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let age = document.getElementById('age').value.trim();
    let phone = document.getElementById('phone').value.trim();
    let course = document.getElementById('course').value;
    let address = document.getElementById('address').value.trim();
    let genderElems = document.getElementsByName('gender');
    let hobbiesElems = document.querySelectorAll('.hobby:checked');

    let gender = '';
    for (let g of genderElems) { if (g.checked) gender = g.value; }

    let hobbies = [];
    hobbiesElems.forEach(h => hobbies.push(h.value));

    // Validation
    if (!name || !email || !age || !phone || !course || !address || !gender) {
        document.getElementById('error').innerText = 'Please fill all required fields!';
        return;
    }

    document.getElementById('error').innerText = '';

    let studentData = { name, email, age, phone, course, address, gender, hobbies };

    if (editIndex === -1) {
        students.push(studentData);
    } else {
        students[editIndex] = studentData;
        editIndex = -1;
    }

    document.getElementById('studentForm').reset();
    displayStudents();
}

function displayStudents() {
    let listDiv = document.getElementById('studentList');
    listDiv.innerHTML = '';

    students.forEach((student, index) => {
        let div = document.createElement('div');
        div.className = 'student-card';

        // Create student info box
        let infoDiv = document.createElement('div');
        infoDiv.className = 'student-info';
        infoDiv.innerHTML = `
            <span><strong>${student.name}</strong></span>
            <span>${student.email}</span>
            <span>${student.age} yrs</span>
            <span>${student.phone}</span>
            <span>${student.course}</span>
        `;

        // Create buttons
        let editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.innerText = 'Update';
        editBtn.onclick = () => editStudent(index);

        let deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerText = 'Delete';
        deleteBtn.onclick = () => deleteStudent(index);

        div.appendChild(infoDiv);
        div.appendChild(editBtn);
        div.appendChild(deleteBtn);

        listDiv.appendChild(div);
    });
}

function editStudent(index) {
    let student = students[index];
    document.getElementById('name').value = student.name;
    document.getElementById('email').value = student.email;
    document.getElementById('age').value = student.age;
    document.getElementById('phone').value = student.phone;
    document.getElementById('course').value = student.course;
    document.getElementById('address').value = student.address;

    let genderElems = document.getElementsByName('gender');
    for (let g of genderElems) g.checked = (g.value === student.gender);

    let hobbiesElems = document.querySelectorAll('.hobby');
    hobbiesElems.forEach(h => h.checked = student.hobbies.includes(h.value));

    editIndex = index;
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this entry?")) {
        students.splice(index, 1);
        displayStudents();
    }
}