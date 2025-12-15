// helpers (как в методичке)
let id = (id) => document.getElementById(id);
let classes = (classes) => document.getElementsByClassName(classes);

// elements
let username = id("username"),
  email = id("email"),
  password = id("password"),
  confirmPassword = id("confirmPassword"),
  form = id("form"),
  sendBtn = id("sendBtn");

// validation UI arrays (по индексу поля)
let errorMsg = classes("error"),
  successIcon = classes("success-icon"),
  failureIcon = classes("failure-icon");

// password rules UI
let pwdRules = id("pwdRules");
let ruleLower = id("ruleLower");
let ruleUpper = id("ruleUpper");
let ruleNumber = id("ruleNumber");
let ruleLen = id("ruleLen");

// basic validators
let isEmailValid = (value) => {
  // простой рабочий regex
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
};

let getPasswordRules = (value) => {
  let v = value || "";
  return {
    lower: /[a-z]/.test(v),
    upper: /[A-Z]/.test(v),
    number: /[0-9]/.test(v),
    len: v.length >= 8,
  };
};

let isPasswordStrong = (value) => {
  let r = getPasswordRules(value);
  return r.lower && r.upper && r.number && r.len;
};

// engine from методички, но расширенный
let engine = (inputEl, serial, message, condition) => {
  if (!condition) {
    errorMsg[serial].innerHTML = message;
    inputEl.style.border = "2px solid red";

    failureIcon[serial].style.opacity = "1";
    successIcon[serial].style.opacity = "0";
    return false;
  } else {
    errorMsg[serial].innerHTML = "";
    inputEl.style.border = "2px solid green";

    failureIcon[serial].style.opacity = "0";
    successIcon[serial].style.opacity = "1";
    return true;
  }
};

// live password rules (задание 1)
let updatePasswordRulesUI = () => {
  let v = password.value;
  let r = getPasswordRules(v);

  pwdRules.style.display = "block";

  ruleLower.className = r.lower ? "ok" : "bad";
  ruleUpper.className = r.upper ? "ok" : "bad";
  ruleNumber.className = r.number ? "ok" : "bad";
  ruleLen.className = r.len ? "ok" : "bad";
};

password.addEventListener("focus", updatePasswordRulesUI);
password.addEventListener("input", updatePasswordRulesUI);
password.addEventListener("blur", () => {
  // если пользователь ничего не ввёл — убираем подсказку
  if (password.value.trim() === "") pwdRules.style.display = "none";
});

// submit validation + storage + redirect (задание 4)
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // индексы соответствуют порядку .error/.icons в HTML:
  // 0 username, 1 email, 2 password, 3 confirmPassword

  let okUser = engine(
    username,
    0,
    "Username cannot be blank",
    username.value.trim() !== ""
  );

  let okEmail = engine(
    email,
    1,
    "Email is not valid",
    isEmailValid(email.value)
  );

  let okPwd = engine(
    password,
    2,
    "Password must be at least 8 chars and contain upper/lowercase + number",
    isPasswordStrong(password.value)
  );

  let okConfirm = engine(
    confirmPassword,
    3,
    "Passwords does not match",
    confirmPassword.value === password.value && confirmPassword.value.trim() !== ""
  );

  if (okUser && okEmail && okPwd && okConfirm) {
    // localStorage transfer (задание 4)
    let payload = {
      username: username.value.trim(),
      email: email.value.trim(),
      // в реальных проектах пароль так не хранят; тут только для лабораторной
      password: password.value,
    };

    localStorage.setItem("registrationData", JSON.stringify(payload));

    // переход на новую страницу
    window.location.href = "success.html";
  }
});

// mailto send (задание 3)
// В методичке пример: window.location.href = "mailto:...&body=" + body
function sendMail() {
  // отправим в тело письма основные данные (без пароля)
  let body =
    "Username: " +
    username.value.trim() +
    "%0D%0A" +
    "Email: " +
    email.value.trim();

  window.location.href =
    "mailto:rfunn2021@gmail.com?subject=Happy%20New%20Year&body=" + body;
}

sendBtn.addEventListener("click", () => {
  sendMail();
});
