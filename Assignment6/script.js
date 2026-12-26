const toggleButton = document.querySelector("#toggle-details");
const details = document.querySelector("#details");

toggleButton.addEventListener("click", () => {
    const shouldShowDetails = details.hidden;
    details.hidden = !shouldShowDetails;
    toggleButton.textContent = shouldShowDetails ? "Hide details" : "Show details";
    toggleButton.setAttribute("aria-expanded", String(shouldShowDetails));
});
