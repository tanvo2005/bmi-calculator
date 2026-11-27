// Lấy các thành phần theo ID cố định để dễ kiểm thử bằng Selenium IDE.
const bmiForm = document.querySelector("#bmiForm");
const weightInput = document.querySelector("#weight");
const heightInput = document.querySelector("#height");
const resultSection = document.querySelector("#bmiResult");
const bmiValue = document.querySelector("#bmiValue");

// Tính BMI, kiểm tra dữ liệu và thông báo phân loại cho người dùng.
bmiForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const weightText = weightInput.value.trim();
  const heightText = heightInput.value.trim();

  if (weightText === "" || heightText === "") {
    alert("Vui lòng nhập đầy đủ cân nặng và chiều cao");
    return;
  }

  const weight = Number(weightText);
  const heightInCm = Number(heightText);

  if (!Number.isFinite(weight) || weight <= 0) {
    alert("Cân nặng phải là một số lớn hơn 0");
    return;
  }

  if (!Number.isFinite(heightInCm) || heightInCm <= 0) {
    alert("Chiều cao phải là một số lớn hơn 0");
    return;
  }

  const heightInMeters = heightInCm / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  bmiValue.textContent = bmi.toFixed(2);
  resultSection.hidden = false;

  if (bmi < 18.5) {
    alert("Bạn đang thiếu cân");
  } else if (bmi < 25) {
    alert("Bạn có cân nặng bình thường");
  } else {
    alert("Bạn đang thừa cân");
  }
});
