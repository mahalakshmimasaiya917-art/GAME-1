(() => {
  "use strict";

  const steps = [...document.querySelectorAll("[data-step-panel]")];
  const stepButtons = [...document.querySelectorAll(".step-picker [data-step]")];
  const illustrations = [...document.querySelectorAll("[data-illustration]")];
  const previousButton = document.getElementById("previousStep");
  const nextButton = document.getElementById("nextStep");
  const startButton = document.getElementById("startGame");
  const stepCount = document.getElementById("stepCount");
  let currentStep = 0;

  function showStep(index) {
    currentStep = Math.max(0, Math.min(index, steps.length - 1));
    steps.forEach((step, stepIndex) => {
      step.hidden = stepIndex !== currentStep;
    });
    illustrations.forEach((illustration, stepIndex) => {
      illustration.hidden = stepIndex !== currentStep;
    });
    stepButtons.forEach((button, stepIndex) => {
      if (stepIndex === currentStep) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    previousButton.disabled = currentStep === 0;
    nextButton.hidden = currentStep === steps.length - 1;
    startButton.hidden = currentStep !== steps.length - 1;
    stepCount.innerHTML = `${String(currentStep + 1).padStart(2, "0")} <i>/</i> ${String(steps.length).padStart(2, "0")}`;
  }

  function showControls(type) {
    const isMobile = type === "mobile";
    document.getElementById("keyboardPanel").hidden = isMobile;
    document.getElementById("mobilePanel").hidden = !isMobile;
    document.querySelectorAll("[data-controls]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.controls === type));
    });
  }

  stepButtons.forEach((button) => {
    button.addEventListener("click", () => showStep(Number(button.dataset.step)));
  });
  previousButton.addEventListener("click", () => showStep(currentStep - 1));
  nextButton.addEventListener("click", () => showStep(currentStep + 1));
  document.querySelectorAll("[data-controls]").forEach((button) => {
    button.addEventListener("click", () => showControls(button.dataset.controls));
  });
  window.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey
      || (event.target instanceof Element && event.target.closest("button, a"))) return;
    if (event.key === "ArrowRight" && currentStep < steps.length - 1) showStep(currentStep + 1);
    if (event.key === "ArrowLeft" && currentStep > 0) showStep(currentStep - 1);
  });

  showStep(0);
  showControls(window.matchMedia("(pointer: coarse)").matches ? "mobile" : "keyboard");
})();
