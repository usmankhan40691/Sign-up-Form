const paymentSelect = document.getElementById('payment');
const creditDetails = document.getElementById('creditDetails');
const jazzDetails = document.getElementById('jazzDetails');
const easypaisaDetails = document.getElementById('easypaisaDetails');
const form = document.getElementById('signupForm');

function updatePaymentUI() {
  const val = paymentSelect.value;

  // Hide all first
  creditDetails.style.display = 'none';
  jazzDetails.style.display = 'none';
  easypaisaDetails.style.display = 'none';

  if (val === 'credit') {
    creditDetails.style.display = 'grid';
    document.getElementById('ccnum').required = true;
    document.getElementById('exp').required = true;
    document.getElementById('cvv').required = true;
  } else {
    document.getElementById('ccnum').required = false;
    document.getElementById('exp').required = false;
    document.getElementById('cvv').required = false;
  }

  if (val === 'jazz') {
    jazzDetails.style.display = 'grid';
    document.getElementById('jazzName').required = true;
    document.getElementById('jazzNumber').required = true;
  } else {
    document.getElementById('jazzName').required = false;
    document.getElementById('jazzNumber').required = false;
  }

  if (val === 'easypaisa') {
    easypaisaDetails.style.display = 'grid';
    document.getElementById('easyName').required = true;
    document.getElementById('easyNumber').required = true;
  } else {
    document.getElementById('easyName').required = false;
    document.getElementById('easyNumber').required = false;
  }
}

paymentSelect.addEventListener('change', updatePaymentUI);

// ✅ Save form data to localStorage
form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!this.reportValidity()) return;

  const formData = new FormData(form);
  const data = {};
  formData.forEach((value, key) => {
    data[key] = value;
  });

  localStorage.setItem("signupFormData", JSON.stringify(data));
  alert('Form submitted and saved to localStorage! ✅');
  console.log("Saved Data:", data);
});

// ✅ Reset button clears storage too
document.getElementById('btnReset').addEventListener('click', function () {
  setTimeout(() => {
    paymentSelect.value = '';
    updatePaymentUI();
    localStorage.removeItem("signupFormData"); // clear local storage
  }, 10);
});

// ✅ Auto-fill from localStorage if data exists
window.addEventListener("load", () => {
  const savedData = JSON.parse(localStorage.getItem("signupFormData"));
  if (savedData) {
    for (let key in savedData) {
      const input = document.querySelector(`[name="${key}"]`);
      if (input) {
        if (input.type === "radio") {
          document.querySelector(`input[name="${key}"][value="${savedData[key]}"]`).checked = true;
        } else {
          input.value = savedData[key];
        }
      }
    }
    paymentSelect.value = savedData.payment || "";
    updatePaymentUI();
  }
});
