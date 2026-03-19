document.addEventListener('DOMContentLoaded', () => {
    render();
});

function render() {
    const mainGrid = document.getElementById('studentsGrid');
    const adminList = document.getElementById('adminStudentList');

    // Asosiy sahifada bo'lsak
    if (mainGrid) {
        mainGrid.innerHTML = '';
        studentsDB.forEach(s => mainGrid.appendChild(createStudentCard(s)));
        const countEl = document.getElementById('resultsCount');
        if (countEl) countEl.textContent = `${studentsDB.length} ta natija`;
    }

    // Admin panelda bo'lsak
    if (adminList) {
        adminList.innerHTML = '';
        studentsDB.forEach(s => adminList.appendChild(createAdminCard(s)));
    }
}

function addNewStudent() {
    const photo = document.getElementById('imgUrl').value;
    const name = document.getElementById('fullName').value;
    const group = document.getElementById('groupName').value;

    if (!photo || !name || !group) return alert("Hamma maydonlarni to'ldiring!");

    const newStudent = {
        id: Date.now(), // Takrorlanmas ID
        name: name.toUpperCase(),
        group: group,
        photo: photo
    };

    studentsDB.push(newStudent);
    saveToDB();
    render();

    // Inputlarni tozalash
    document.getElementById('imgUrl').value = '';
    document.getElementById('fullName').value = '';
    document.getElementById('groupName').value = '';
}

// O'chirish funksiyasi
function deleteStudent(id) {
    if (confirm("Haqiqatan ham ushbu talabani o'chirmoqchimisiz?")) {
        studentsDB = studentsDB.filter(s => s.id !== id);
        saveToDB();
        render();
    }
}