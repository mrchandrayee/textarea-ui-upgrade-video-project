(() => {
  const textarea = document.getElementById("premiumTextarea");
  const count = document.getElementById("count");
  const counter = document.getElementById("counter");
  const progress = document.getElementById("progressBar");
  const toast = document.getElementById("toast");
  const fileInput = document.getElementById("fileInput");
  const fileStatus = document.getElementById("fileStatus");
  const limit = 150;
  let toastTimer;

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function resizeTextarea() {
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 300)}px`;
  }

  function updateCounter() {
    const length = textarea.value.length;
    count.textContent = length;
    counter.classList.toggle("limit", length > limit);
    const percentage = Math.min((length / limit) * 100, 100);
    progress.style.width = `${percentage}%`;
    progress.style.background = length > limit
      ? "#ef4444"
      : "linear-gradient(90deg,#8060ed,#8b5cf6)";
    resizeTextarea();
  }

  function insertAtCursor(text) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    textarea.setRangeText(text, start, end, "end");
    textarea.focus();
    updateCounter();
  }

  textarea.addEventListener("input", updateCounter);
  document.getElementById("emojiButton").addEventListener("click", () => {
    insertAtCursor(" 😊");
    notify("Emoji inserted.");
  });
  document.getElementById("linkButton").addEventListener("click", () => {
    const url = window.prompt("Enter a URL to insert:");
    if (!url) return;
    const trimmed = url.trim();
    if (!/^https?:\/\/\S+$/i.test(trimmed)) {
      notify("Please enter a valid http:// or https:// URL.");
      return;
    }
    insertAtCursor(trimmed);
    notify("Link inserted.");
  });
  document.getElementById("attachButton").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    fileStatus.textContent = `Selected attachment: ${file.name} (${Math.ceil(file.size / 1024)} KB)`;
    notify("File selected. This demo does not upload it.");
  });

  updateCounter();
})();