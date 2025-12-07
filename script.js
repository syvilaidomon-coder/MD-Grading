// ===== Data =====
const users = [
  {
    studentId: "210001",
    name: "ທ້າວ ໂດມ້ອນ ສີວິໄລ",
    grades: [
      { subject: "ເຄມີທາງການແພດ", grade: "A", credit: 2, year: 1 },
      { subject: "ເຄມີອົງຄະທາດ", grade: "B", credit: 2, year: 1 },
      { subject: "ຄະນິດສາດການແພດ", grade: "A", credit: 1, year: 1 },
      { subject: "ສະຖິຕິທາງການແພດ", grade: "B", credit: 2, year: 1 },
      { subject: "ທັກສະການສຶກສາ", grade: "A", credit: 1, year: 1 },
      { subject: "ສັງຄົມ ແລະ ປະຊາກອນສາດ", grade: "B+", credit: 1, year: 1 },
      { subject: "ມະນຸດວິທະຍາ", grade: "A", credit: 1, year: 1 },
      { subject: "ຊີວະວິທະຍາຂອງຄົນ", grade: "B", credit: 2, year: 1 },
      { subject: "ສິ່ງແວດລ້ອມໂລກ ແລະ ສຸຂະພາບ", grade: "B+", credit: 1, year: 1 },
      { subject: "ການເມືອງ 1", grade: "B+", credit: 1, year: 1 },
      { subject: "ພາສາອັງກິດ 1", grade: "A", credit: 2, year: 1 },
      { subject: "ຟິຊິກທາງການແພດ", grade: "C+", credit: 3, year: 1 },
      { subject: "ຊີວະເຄມີທາງການແພດ", grade: "A", credit: 3, year: 1 },
      { subject: "ຊີວະໂມເລກຸນຂອງຈຸລັງ", grade: "B+", credit: 3, year: 1 },
      { subject: "ຈັນຍະທຳແພດ 1", grade: "B", credit: 2, year: 1 },
      { subject: "ຈິດຕະວິທະຍາທາງການແພດ", grade: "A", credit: 1, year: 1 },
      { subject: "ໂພຊະນາການເພື່ອສຸຂະພາບ", grade: "B+", credit: 1, year: 1 },
      { subject: "ກົດໝາຍສາທາລະນະສຸກ", grade: "B+", credit: 1, year: 1 },
      { subject: "ພາສາອັງກິດ 2", grade: "B+", credit: 2, year: 1 },

      { subject: "ການເມືອງ", grade: "B", credit: 1, year: 2 },
      { subject: "ໜ້າທີ່ການຂອງຮ່າງກາຍ 1", grade: "B", credit: 2, year: 2 },
      { subject: "ໜ້າທີ່ການຂອງຮ່າງກາຍ 2", grade: "B+", credit: 2, year: 2 },
      { subject: "ກຳມະພັນ", grade: "A", credit: 2, year: 2 },
      { subject: "ຄັບພະວິທະຍາ", grade: "B+", credit: 2, year: 2 },
      { subject: "ການເກີດພະຍາດ 1", grade: "B", credit: 2, year: 2 },
      { subject: "ການເກີດພະຍາດ 2", grade: "B", credit: 2, year: 2 },
      { subject: "ເລືອດ ແລະ ພູມຄຸ້ມກັນ 1", grade: "-", credit: 2, year: 2 },
      { subject: "ເລືອດ ແລະ ພູມຄຸ້ມກັນ 2", grade: "-", credit: 2, year: 2 },
      { subject: "ພາສາອັງກິດ 1", grade: "B", credit: 2, year: 2 },
      { subject: "ພາສາອັງກິດ 2", grade: "A", credit: 2, year: 2 },
      { subject: "ຈັນຍະທຳ", grade: "B+", credit: 2, year: 2 },
      { subject: "ຫົວໃຈ ແລະ ເສັ້ນເລືອດ 1", grade: "B+", credit: 2, year: 2 },
      { subject: "ຫົວໃຈ ແລະ ເສັ້ນເລືອດ 2", grade: "B+", credit: 2, year: 2 },
      { subject: "ລະບົບຫາຍໃຈ 1", grade: "D+", credit: 2, year: 2 },
      { subject: "ລະບົບຫາຍໃຈ 2", grade: "C", credit: 2, year: 2 },
      { subject: "ລະບົບຖ່າຍເທ 1", grade: "-", credit: 2, year: 2 },
      { subject: "ລະບົບຖ່າຍເທ 2", grade: "-", credit: 2, year: 2 },
      { subject: "ຄວບຄຸມການຕິດເຊື້ອ", grade: "-", credit: 2, year: 2 },
      { subject: "ການພະຍາບານ", grade: "A", credit: 2, year: 2 },
      { subject: "ລົງຝຶກຫັດພະຍາບານຢູ່ໂຮງໝໍ", grade: "-", credit: 1, year: 2 }
    ]
  }
];

const gradeMap = {
  "A": 4.0, "B+": 3.5, "B": 3.0, "C+": 2.5, "C": 2.0,
  "D+": 1.5, "D": 1.0, "F": 0.0
};

const gradeColors = {
  "A": "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
  "B+": "linear-gradient(135deg, #2196F3 0%, #21CBF3 100%)",
  "B": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "C+": "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  "C": "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  "D+": "linear-gradient(135deg, #ff9a56 0%, #ff6a00 100%)",
  "D": "linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)",
  "F": "linear-gradient(135deg, #434343 0%, #000000 100%)",
  "-": "linear-gradient(135deg, #bdc3c7 0%, #95a5a6 100%)"
};

let currentUser = null;

// ===== Utility Functions =====
function showLoading() {
  document.getElementById("loading-spinner").classList.remove("d-none");
}

function hideLoading() {
  document.getElementById("loading-spinner").classList.add("d-none");
}

function animateValue(element, start, end, duration) {
  const range = end - start;
  const increment = range / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
      current = end;
      clearInterval(timer);
    }
    
    if (element.id === "stat-gpa") {
      element.textContent = current.toFixed(2);
    } else {
      element.textContent = Math.round(current);
    }
  }, 16);
}

function getGradeBadgeStyle(grade) {
  return gradeColors[grade] || gradeColors["-"];
}

// ===== Main Functions =====
function login() {
  const id = document.getElementById("studentId").value.trim();
  
  if (!id) {
    alert("ກະລຸນາໃສ່ລະຫັດນັກສຶກສາ");
    return;
  }

  showLoading();

  setTimeout(() => {
    const user = users.find(u => u.studentId === id);
    
    if (user) {
      currentUser = user;
      document.getElementById("student-name").textContent = user.name;
      
      document.getElementById("login-form").style.opacity = "0";
      
      setTimeout(() => {
        document.getElementById("login-form").classList.add("d-none");
        document.getElementById("grade-section").classList.remove("d-none");
        document.getElementById("grade-section").style.opacity = "0";
        
        setTimeout(() => {
          document.getElementById("grade-section").style.opacity = "1";
          filterGrades();
        }, 50);
      }, 300);
      
      hideLoading();
    } else {
      hideLoading();
      alert("ບໍ່ພົບລະຫັດນັກສຶກສາ ກະລຸນາລອງໃໝ່");
    }
  }, 800);
}

function logout() {
  showLoading();
  
  setTimeout(() => {
    currentUser = null;
    document.getElementById("studentId").value = "";
    
    document.getElementById("grade-section").style.opacity = "0";
    
    setTimeout(() => {
      document.getElementById("grade-section").classList.add("d-none");
      document.getElementById("login-form").classList.remove("d-none");
      document.getElementById("login-form").style.opacity = "0";
      
      setTimeout(() => {
        document.getElementById("login-form").style.opacity = "1";
      }, 50);
      
      document.getElementById("grade-table").innerHTML = "";
    }, 300);
    
    hideLoading();
  }, 500);
}

function filterGrades() {
  if (!currentUser) return;
  
  const year = parseInt(document.getElementById("year-select").value, 10);
  const filteredGrades = currentUser.grades.filter(g => g.year === year);
  
  document.getElementById("stat-year").textContent = `ປີ ${year}`;
  
  renderGrades(filteredGrades, year);
}

function renderGrades(grades, year) {
  const tbody = document.getElementById("grade-table");
  tbody.innerHTML = "";

  let totalPoints = 0;
  let totalCredits = 0;

  grades.forEach((g, index) => {
    const tr = document.createElement("tr");
    tr.style.opacity = "0";
    tr.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.05}s`;
    
    const gradeBadge = `
      <span class="grade-badge" style="background: ${getGradeBadgeStyle(g.grade)}; color: white;">
        ${g.grade}
      </span>
    `;
    
    tr.innerHTML = `
      <td><strong>${g.subject}</strong></td>
      <td class="text-center">${g.credit}</td>
      <td class="text-center">${gradeBadge}</td>
    `;
    tbody.appendChild(tr);

    if (gradeMap[g.grade] !== undefined) {
      totalPoints += gradeMap[g.grade] * g.credit;
      totalCredits += g.credit;
    }
  });

  const gpa = totalCredits === 0 ? 0 : (totalPoints / totalCredits);
  
  updateStatistics(gpa, grades.length, totalCredits, year);
}

function updateStatistics(gpa, courseCount, creditCount, year) {
  const gpaElement = document.getElementById("stat-gpa");
  const currentGpa = parseFloat(gpaElement.textContent) || 0;
  animateValue(gpaElement, currentGpa, gpa, 1000);
  
  const coursesElement = document.getElementById("stat-courses");
  const currentCourses = parseInt(coursesElement.textContent) || 0;
  animateValue(coursesElement, currentCourses, courseCount, 800);
  
  const creditsElement = document.getElementById("stat-credits");
  const currentCredits = parseInt(creditsElement.textContent) || 0;
  animateValue(creditsElement, currentCredits, creditCount, 800);
}

// ===== Dark Mode Toggle =====
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
  
  const btn = document.getElementById("darkModeToggle");
  const icon = btn.querySelector("i");
  
  if (isDark) {
    icon.className = "bi bi-sun-fill";
  } else {
    icon.className = "bi bi-moon-stars-fill";
  }
}

// ===== Admin Panel Functions =====
let adminMode = false;
let clickCount = 0;
let clickTimer = null;

// Load users from localStorage or use default
function loadUsersFromStorage() {
  const stored = localStorage.getItem("gradeSystemUsers");
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return users;
    }
  }
  return users;
}

// Save users to localStorage
function saveUsersToStorage() {
  localStorage.setItem("gradeSystemUsers", JSON.stringify(users));
}

// Initialize users from storage
if (localStorage.getItem("gradeSystemUsers")) {
  const loadedUsers = loadUsersFromStorage();
  users.length = 0;
  users.push(...loadedUsers);
}

// Enable admin mode (triple-click on logo)
function enableAdminMode() {
  clickCount++;
  
  if (clickTimer) clearTimeout(clickTimer);
  
  if (clickCount === 3) {
    adminMode = true;
    document.getElementById("adminFloatingBtn").classList.remove("d-none");
    alert("🔓 Admin Mode Activated!");
    clickCount = 0;
  } else {
    clickTimer = setTimeout(() => {
      clickCount = 0;
    }, 500);
  }
}

// Open Admin Panel
function openAdminPanel() {
  document.getElementById("adminModal").classList.remove("d-none");
  loadStudentsList();
  populateStudentSelects();
}

// Close Admin Panel
function closeAdminPanel() {
  document.getElementById("adminModal").classList.add("d-none");
}

// Switch Admin Tabs
function switchAdminTab(tabName) {
  // Hide all tabs
  document.querySelectorAll(".admin-tab-content").forEach(tab => {
    tab.classList.add("d-none");
  });
  
  // Remove active class from all tab buttons
  document.querySelectorAll(".admin-tab").forEach(btn => {
    btn.classList.remove("active");
  });
  
  // Show selected tab
  document.getElementById(`tab-${tabName}`).classList.remove("d-none");
  
  // Add active class to clicked button
  event.target.closest(".admin-tab").classList.add("active");
}

// Add New Student
function addNewStudent() {
  const studentId = document.getElementById("newStudentId").value.trim();
  const studentName = document.getElementById("newStudentName").value.trim();
  
  if (!studentId || !studentName) {
    alert("ກະລຸນາໃສ່ຂໍ້ມູນໃຫ້ຄົບຖ້ວນ");
    return;
  }
  
  // Check if student ID already exists
  if (users.find(u => u.studentId === studentId)) {
    alert("ລະຫັດນັກສຶກສານີ້ມີຢູ່ແລ້ວ!");
    return;
  }
  
  // Add new student
  users.push({
    studentId: studentId,
    name: studentName,
    grades: []
  });
  
  saveUsersToStorage();
  
  // Clear inputs
  document.getElementById("newStudentId").value = "";
  document.getElementById("newStudentName").value = "";
  
  // Reload lists
  loadStudentsList();
  populateStudentSelects();
  
  alert(`✅ ເພີ່ມນັກສຶກສາ ${studentName} ສຳເລັດ!`);
}

// Load Students List
function loadStudentsList() {
  const container = document.getElementById("studentList");
  
  if (users.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-people"></i>
        <p>ຍັງບໍ່ມີນັກສຶກສາ</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = users.map(user => `
    <div class="student-card">
      <div class="student-info">
        <div class="student-avatar">${user.name.charAt(0)}</div>
        <div class="student-details">
          <h5>${user.name}</h5>
          <p>ID: ${user.studentId} | ວິຊາ: ${user.grades.length}</p>
        </div>
      </div>
      <div class="student-actions">
        <button class="btn-icon btn-delete" onclick="deleteStudent('${user.studentId}')">
          <i class="bi bi-trash-fill"></i>
        </button>
      </div>
    </div>
  `).join("");
}

// Delete Student
function deleteStudent(studentId) {
  if (!confirm("ທ່ານແນ່ໃຈບໍ່ວ່າຕ້ອງການລຶບນັກສຶກສາຄົນນີ້?")) return;
  
  const index = users.findIndex(u => u.studentId === studentId);
  if (index > -1) {
    users.splice(index, 1);
    saveUsersToStorage();
    loadStudentsList();
    populateStudentSelects();
    alert("✅ ລຶບສຳເລັດ!");
  }
}

// Populate Student Selects
function populateStudentSelects() {
  const selects = ["selectStudent", "filterStudent"];
  
  selects.forEach(selectId => {
    const select = document.getElementById(selectId);
    const currentValue = select.value;
    
    select.innerHTML = `<option value="">-- ເລືອກນັກສຶກສາ --</option>` +
      users.map(user => `
        <option value="${user.studentId}">${user.name} (${user.studentId})</option>
      `).join("");
    
    if (currentValue) select.value = currentValue;
  });
}

// Add New Subject
function addNewSubject() {
  const studentId = document.getElementById("selectStudent").value;
  const subjectName = document.getElementById("newSubjectName").value.trim();
  const credit = parseInt(document.getElementById("newSubjectCredit").value);
  const grade = document.getElementById("newSubjectGrade").value;
  const year = parseInt(document.getElementById("newSubjectYear").value);
  
  if (!studentId) {
    alert("ກະລຸນາເລືອກນັກສຶກສາ");
    return;
  }
  
  if (!subjectName || !credit) {
    alert("ກະລຸນາໃສ່ຂໍ້ມູນໃຫ້ຄົບຖ້ວນ");
    return;
  }
  
  const user = users.find(u => u.studentId === studentId);
  if (!user) return;
  
  // Add new subject
  user.grades.push({
    subject: subjectName,
    credit: credit,
    grade: grade,
    year: year
  });
  
  saveUsersToStorage();
  
  // Clear inputs
  document.getElementById("newSubjectName").value = "";
  document.getElementById("newSubjectCredit").value = "";
  document.getElementById("newSubjectGrade").value = "A";
  document.getElementById("newSubjectYear").value = "1";
  
  alert(`✅ ເພີ່ມວິຊາ ${subjectName} ສຳເລັດ!`);
  
  // If viewing this student's subjects, reload
  if (document.getElementById("filterStudent").value === studentId) {
    loadSubjectsList();
  }
}

// Load Subjects List
function loadSubjectsList() {
  const studentId = document.getElementById("filterStudent").value;
  const container = document.getElementById("subjectsList");
  
  if (!studentId) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-book"></i>
        <p>ກະລຸນາເລືອກນັກສຶກສາ</p>
      </div>
    `;
    return;
  }
  
  const user = users.find(u => u.studentId === studentId);
  if (!user || user.grades.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-book"></i>
        <p>ຍັງບໍ່ມີວິຊາ</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = user.grades.map((g, index) => `
    <div class="subject-card">
      <div class="subject-name">${g.subject}</div>
      <div class="subject-info">${g.credit} ໜ່ວຍກິດ</div>
      <div class="subject-info">
        <span class="grade-badge" style="background: ${getGradeBadgeStyle(g.grade)}; color: white;">
          ${g.grade}
        </span>
      </div>
      <div class="subject-info">ປີ ${g.year}</div>
      <div>
        <button class="btn-icon btn-delete" onclick="deleteSubject('${studentId}', ${index})">
          <i class="bi bi-trash-fill"></i>
        </button>
      </div>
    </div>
  `).join("");
}

// Delete Subject
function deleteSubject(studentId, index) {
  if (!confirm("ທ່ານແນ່ໃຈບໍ່ວ່າຕ້ອງການລຶບວິຊານີ້?")) return;
  
  const user = users.find(u => u.studentId === studentId);
  if (user) {
    user.grades.splice(index, 1);
    saveUsersToStorage();
    loadSubjectsList();
    loadStudentsList();
    alert("✅ ລຶບສຳເລັດ!");
  }
}

// Export Data
function exportData() {
  const dataStr = JSON.stringify(users, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);
  
  const link = document.createElement("a");
  link.href = url;
  link.download = `grade-system-data-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  
  URL.revokeObjectURL(url);
  alert("✅ Export ສຳເລັດ!");
}

// Import Data
function importData() {
  const fileInput = document.getElementById("importFile");
  const file = fileInput.files[0];
  
  if (!file) {
    alert("ກະລຸນາເລືອກໄຟລ໌");
    return;
  }
  
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const importedData = JSON.parse(e.target.result);
      
      if (!Array.isArray(importedData)) {
        throw new Error("ຂໍ້ມູນບໍ່ຖືກຕ້ອງ");
      }
      
      if (confirm("ທ່ານແນ່ໃຈບໍ່ວ່າຕ້ອງການນຳເຂົ້າຂໍ້ມູນ? ຂໍ້ມູນເກົ່າຈະຖືກແທນທີ່.")) {
        users.length = 0;
        users.push(...importedData);
        saveUsersToStorage();
        loadStudentsList();
        populateStudentSelects();
        alert("✅ Import ສຳເລັດ!");
      }
    } catch (error) {
      alert("❌ ບໍ່ສາມາດອ່ານໄຟລ໌ໄດ້: " + error.message);
    }
  };
  
  reader.readAsText(file);
}

// Clear All Data
function clearAllData() {
  if (!confirm("⚠️ ທ່ານແນ່ໃຈບໍ່ວ່າຕ້ອງການລຶບຂໍ້ມູນທັງໝົດ? ການກະທຳນີ້ບໍ່ສາມາດກູ້ຄືນໄດ້!")) return;
  
  if (!confirm("❗ ຢືນຢັນອີກຄັ້ງ: ລຶບຂໍ້ມູນທັງໝົດແທ້ບໍ່?")) return;
  
  users.length = 0;
  localStorage.removeItem("gradeSystemUsers");
  loadStudentsList();
  populateStudentSelects();
  loadSubjectsList();
  alert("✅ ລຶບຂໍ້ມູນທັງໝົດສຳເລັດ!");
}

// ===== Event Listeners =====
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
    const icon = document.querySelector("#darkModeToggle i");
    if (icon) icon.className = "bi bi-sun-fill";
  }
  
  const studentIdInput = document.getElementById("studentId");
  if (studentIdInput) {
    studentIdInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        login();
      }
    });
  }
  
  // Add triple-click event to logo for admin mode
  const logo = document.querySelector(".login-logo");
  if (logo) {
    logo.addEventListener("click", enableAdminMode);
  }
});
