const form = document.getElementById("contactForm");
const fields = form.querySelectorAll("input, textarea");

// คืนข้อความแจ้งเตือน ถ้าข้อมูลถูกต้องคืนค่าว่าง
function getError(field) {
  const value = field.value.trim();
  const label = form.querySelector(`label[for="${field.id}"]`).textContent;

  if (value === "") return "กรุณากรอก" + label;
  if (field.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    return "รูปแบบอีเมลไม่ถูกต้อง";
  if (field.id === "phone" && !/^0\d{8,9}$/.test(value))
    return "กรอกเบอร์โทร 9-10 หลัก ขึ้นต้นด้วย 0";
  return "";
}

function validate(field) {
  const error = getError(field);
  field.classList.toggle("invalid", error !== "");
  field.nextElementSibling.textContent = error;
  return error === "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // ไม่ให้หน้าเว็บรีโหลด

  let firstInvalid = null;
  fields.forEach(function (field) {
    if (!validate(field) && !firstInvalid) firstInvalid = field;
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  alert("ส่งข้อความเสร็จสิ้น");
  form.reset();
});

// ตรวจซ้ำขณะพิมพ์ เฉพาะช่องที่เคยผิด
fields.forEach(function (field) {
  field.addEventListener("input", function () {
    if (field.classList.contains("invalid")) validate(field);
  });
});
