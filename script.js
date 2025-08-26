// Open Search
document.getElementById("search-icon").addEventListener("click", function(e) {
  e.preventDefault();
  document.getElementById("search-overlay").style.display = "flex";
});

// Close Search
document.getElementById("close-search").addEventListener("click", function() {
  document.getElementById("search-overlay").style.display = "none";
});


document.querySelector('.dropout-btn').addEventListener('click', function() {
    document.getElementById('dropout-modal').style.display = 'block';
});

document.getElementById('close-modal').addEventListener('click', function() {
    document.getElementById('dropout-modal').style.display = 'none';
});

document.getElementById('cancel-btn').addEventListener('click', function() {
    document.getElementById('dropout-modal').style.display = 'none';
});

document.getElementById('proceed-btn').addEventListener('click', function() {
    // Add your drop out logic here (e.g., redirect to another page or show a message)
    alert('You have chosen to drop out.'); // Temporary action
    document.getElementById('dropout-modal').style.display = 'none';
});

// Close the modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('dropout-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};