const toggleForm = document.getElementById('toggle-form');
const formTitle = document.getElementById('form-title');
const nameGroup = document.getElementById('name-group');
const submitBtn = document.getElementById('submit-btn');
const form = document.getElementById('auth-form');

let isSignUp = false;

toggleForm.addEventListener('click', () => {
  isSignUp = !isSignUp;

  if (isSignUp) {
    formTitle.textContent = 'Sign Up';
    submitBtn.textContent = 'Sign Up';
    toggleForm.textContent = 'Sign In';
    nameGroup.style.display = 'block';
  } else {
    formTitle.textContent = 'Sign In';
    submitBtn.textContent = 'Sign In';
    toggleForm.textContent = 'Sign Up';
    nameGroup.style.display = 'none';
  }
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const fullName = document.getElementById('fullname').value.trim();

  if (!validateEmail(email)) {
    alert("❌ Please enter a valid email address.");
    return;
  }

  if (password.length < 6) {
    alert("❌ Password must be at least 6 characters long.");
    return;
  }

  if (isSignUp && fullName.length < 2) {
    alert("❌ Please enter your full name.");
    return;
  }

  if (isSignUp) {
    alert(`✅ Signed Up!\nName: ${fullName}\nEmail: ${email}`);
    window.location.href = "signin.html";
  } else {
    alert(`✅ Signed In!\nEmail: ${email}`);
    window.location.href = "signin.html"; 
  }

  form.reset();
});

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

