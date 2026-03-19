// Asosiy sahifa (index.html) uchun karta
function createStudentCard(student) {
    const div = document.createElement('div');
    div.className = 'col-xl-4 col-md-6 col-sm-12 px-2 mb-4'; 
    div.innerHTML = `
        <div class="student-horizontal-card shadow-sm">
            <div class="card-left">
                <img src="${student.photo}" alt="${student.name}" onerror="this.src='https://via.placeholder.com/150?text=USER'">
            </div>
            <div class="card-right">
                <h3 class="student-name">${student.name}</h3>
                <p class="student-group">Bitiruvchi: <span>${student.group}-Guruh</span></p>
            </div>
        </div>
    `;
    return div;
}

// Admin panel (admin.html) uchun karta (O'CHIRISH TUGMASI BILAN)
function createAdminCard(student) {
    const div = document.createElement('div');
    div.className = 'col-12 mb-3';
    div.innerHTML = `
        <div class="d-flex align-items-center bg-dark p-3 rounded-4 border border-secondary text-white">
            <img src="${student.photo}" class="rounded-3 me-3" style="width:50px; height:50px; object-fit:cover;" onerror="this.src='https://via.placeholder.com/100'">
            <div class="flex-grow-1">
                <h6 class="mb-0" style="font-size: 14px;">${student.name}</h6>
                <small class="text-secondary">${student.group}-guruh</small>
            </div>
            <button onclick="deleteStudent(${student.id})" class="btn btn-outline-danger btn-sm border-0">
                <i class="bi bi-trash3-fill" style="font-size: 18px;"></i>
            </button>
        </div>
    `;
    return div;
}