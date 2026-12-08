const selectElement = document.getElementById("colorSelect");
const removeBtn = document.querySelector('input[type="button"][value="Select and Remove"]');

removeBtn.addEventListener("click", () => {
  if (selectElement && selectElement.selectedIndex !== -1) {
    selectElement.options.remove(selectElement.selectedIndex);
  }
});