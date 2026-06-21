document.addEventListener("DOMContentLoaded", () => {

  const steps = document.querySelectorAll(".step");
  const nextBtns = document.querySelectorAll(".next-btn");
  const prevBtns = document.querySelectorAll(".prev-btn");
  const form = document.getElementById("multiForm");
  const progress = document.querySelector(".progress");
  const status = document.getElementById("status");

  let currentStep = 0;
  let generatedOTP = "";

  /* =========================
     SHOW STEP
  ========================= */
  function showStep(index) {
    steps.forEach(step => step.classList.remove("active"));
    steps[index].classList.add("active");

    progress.style.width = ((index + 1) / steps.length) * 100 + "%";
  }

  /* =========================
     NEXT BUTTON
  ========================= */
  nextBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      if (currentStep < steps.length - 1) {
        currentStep++;
        showStep(currentStep);
      }
    });
  });

  /* =========================
     PREVIOUS BUTTON
  ========================= */
  prevBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      if (currentStep > 0) {
        currentStep--;
        showStep(currentStep);
      }
    });
  });

  /* =========================
     OTP SYSTEM
  ========================= */
  function sendOTP() {
    generatedOTP = "123456";
    alert("OTP Sent! (Demo OTP: 123456)");
  }

  document.getElementById("sendOtp").addEventListener("click", sendOTP);

  /* =========================
     SUBMIT FORM
  ========================= */
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();
    const otp = document.getElementById("otp").value.trim();
    const resume = document.getElementById("resume").files.length;

    if (!name || !email || !phone || !message) {
      status.innerText = "❌ Please fill all fields";
      return;
    }

    if (otp !== generatedOTP) {
      status.innerText = "❌ Invalid OTP";
      return;
    }

    if (resume === 0) {
      status.innerText = "❌ Upload your resume";
      return;
    }

    status.innerText = "✅ Application Submitted Successfully!";
    form.reset();
    currentStep = 0;
    showStep(currentStep);
  });

  /* =========================
     DARK MODE
  ========================= */
  window.toggleMode = function () {
    document.body.classList.toggle("dark-mode");
  };

  showStep(currentStep);

});