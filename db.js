// LocalStorage'dan ma'lumotlarni yuklash yoki bo'sh massiv yaratish
let studentsDB = JSON.parse(localStorage.getItem('studentsData')) || [];

// Ma'lumotlarni saqlash funksiyasi
function saveToDB() {
    localStorage.setItem('studentsData', JSON.stringify(studentsDB));
}