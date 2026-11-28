// Lấy các thành phần theo ID cố định để dễ kiểm thử bằng Selenium IDE.
const bmiForm = document.querySelector("#bmiForm");
const weightInput = document.querySelector("#weight");
const heightInput = document.querySelector("#height");
const resultSection = document.querySelector("#bmiResult");
const bmiValue = document.querySelector("#bmiValue");
const registerBtn = document.querySelector("#registerBtn");
const registerOverlay = document.querySelector("#registerOverlay");
const registerForm = document.querySelector("#registerForm");
const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirmPassword");
const cancelRegisterBtn = document.querySelector("#cancelRegister");

const ACCOUNT_STORAGE_KEY = "bmiDemoAccounts";
const DEFAULT_ACCOUNTS = [
  { username: "tanvo", email: "voxuantan@gmail.com" }
];

let accounts = [...DEFAULT_ACCOUNTS];
let accountStorageError = false;

// Nạp tài khoản demo đã đăng ký; mật khẩu không được lưu trong localStorage.
try {
  const savedAccounts = localStorage.getItem(ACCOUNT_STORAGE_KEY);
  if (savedAccounts !== null) {
    const parsedAccounts = JSON.parse(savedAccounts);
    if (
      !Array.isArray(parsedAccounts) ||
      parsedAccounts.some(
        (account) =>
          typeof account.username !== "string" ||
          typeof account.email !== "string"
      )
    ) {
      throw new Error("Saved account data is invalid.");
    }

    accounts = [...accounts, ...parsedAccounts];
  }
} catch (error) {
  accountStorageError = true;
}

function closeRegistrationForm() {
  registerForm.reset();
  registerOverlay.hidden = true;
  registerBtn.focus();
}

registerBtn.addEventListener("click", () => {
  registerOverlay.hidden = false;
  usernameInput.focus();
});

cancelRegisterBtn.addEventListener("click", closeRegistrationForm);

registerOverlay.addEventListener("click", (event) => {
  if (event.target === registerOverlay) {
    closeRegistrationForm();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !registerOverlay.hidden) {
    closeRegistrationForm();
  }
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  if (username === "") {
    alert("Please enter your username!");
    return;
  }

  if (email === "") {
    alert("Please enter your email!");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address!");
    return;
  }

  if (password === "") {
    alert("Please enter your password!");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters!");
    return;
  }

  if (confirmPassword === "") {
    alert("Please confirm your password!");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  const normalizedUsername = username.toLowerCase();
  if (
    accounts.some(
      (account) => account.username.toLowerCase() === normalizedUsername
    )
  ) {
    alert("Username already exists!");
    return;
  }

  const normalizedEmail = email.toLowerCase();
  if (
    accounts.some((account) => account.email.toLowerCase() === normalizedEmail)
  ) {
    alert("Email already exists!");
    return;
  }

  if (accountStorageError) {
    alert("Saved account data could not be loaded.");
    return;
  }

  const newAccount = { username, email };
  const updatedAccounts = [...accounts, newAccount];

  try {
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(updatedAccounts));
  } catch (error) {
    alert("Unable to save registration. Please try again.");
    return;
  }

  accounts = updatedAccounts;
  alert("Registration successful!");
  closeRegistrationForm();
});

// Tính BMI, kiểm tra dữ liệu và thông báo phân loại cho người dùng.
bmiForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const weightText = weightInput.value.trim();
  const heightText = heightInput.value.trim();

  if (weightText === "" || heightText === "") {
    alert("Please enter your full weight and height");
    return;
  }

  const weight = Number(weightText);
  const heightInCm = Number(heightText);

  if (!Number.isFinite(weight) || weight <= 0) {
    alert("Weight must be a number greater than 0");
    return;
  }

  if (!Number.isFinite(heightInCm) || heightInCm <= 0) {
    alert("Height must be a number greater than 0");
    return;
  }

  const heightInMeters = heightInCm / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  bmiValue.textContent = bmi.toFixed(2);
  resultSection.hidden = false;

  if (bmi < 18.5) {
    alert("you are underweight");
  } else if (bmi < 25) {
    alert("you have a normal weight");
  } else {
    alert("you are overweight");
  }
});
