// Get DOM elements
const countEl = document.getElementById("count");
const errorEl = document.getElementById("error");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const clearBtn = document.getElementById("clear");

let count = 0;

// Function to update count display
function updateCount() {
  countEl.textContent = count;
  errorEl.style.display = "none"; // hide error when count changes
  if (count === 0) {
    clearBtn.style.display = "none";
  } else {
    clearBtn.style.display = "inline-block";
  }
}

// Increment functionality
incrementBtn.addEventListener("click", () => {
  count++;
  updateCount();
});

// Decrement functionality
decrementBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    updateCount();
  } else {
    errorEl.style.display = "block"; // show error if already 0
  }
});

// Clear functionality
clearBtn.addEventListener("click", () => {
  count = 0;
  updateCount();
});

// Initial UI setup
updateCount();

