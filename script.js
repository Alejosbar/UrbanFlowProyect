let currentStep = 0;
const steps = ["step1","step2","step3","step4","step5", "step6", "step7", "step8", "step9"];

function startPresentation() {
  document.getElementById("welcome-screen").classList.add("hidden");
  document.getElementById("presentation-screen").classList.remove("hidden");
  currentStep = 0;
  revealStep();
}

function revealStep() {
  if (currentStep < steps.length) {
    document.getElementById(steps[currentStep]).classList.add("active");
  }
}

function nextStep() {
  if (currentStep < steps.length - 1) {
    currentStep++;
    revealStep();
  }
}

function restartPresentation() {
  currentStep = 0;
  steps.forEach(step => {
    document.getElementById(step).classList.remove("active");
  });
  revealStep();
}