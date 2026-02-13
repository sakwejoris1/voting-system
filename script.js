const container = document.getElementById("candidateList");
const toast = document.getElementById("toast");
const form = document.getElementById("candidateForm");
const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

/* Default Candidates */
const defaultCandidates = [
    { name: "John Doe", image: "https://randomuser.me/api/portraits/men/1.jpg" },
    { name: "Jane Smith", image: "https://randomuser.me/api/portraits/women/2.jpg" }
];

let savedCandidates = JSON.parse(localStorage.getItem("candidates")) || [];
let candidates = [...defaultCandidates, ...savedCandidates];

function renderCandidates() {
    container.innerHTML = "";

    candidates.forEach(candidate => {
        const div = document.createElement("div");
        div.className = "candidate";

        div.innerHTML = `
            <div class="profile">
                <img src="${candidate.image}">
                <span>${candidate.name}</span>
            </div>
            <input type="radio" name="vote" value="${candidate.name}">
        `;

        container.appendChild(div);
    });
}

renderCandidates();

/* Modal Controls */
openModal.onclick = () => modal.style.display = "flex";
closeModal.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

/* Add Candidate */
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("candidateName").value;
    const file = document.getElementById("candidateImage").files[0];

    const reader = new FileReader();
    reader.onload = function(event) {
        const newCandidate = {
            name: name,
            image: event.target.result
        };

        savedCandidates.push(newCandidate);
        localStorage.setItem("candidates", JSON.stringify(savedCandidates));

        candidates = [...defaultCandidates, ...savedCandidates];
        renderCandidates();

        showToast("Candidate added successfully!");
        modal.style.display = "none";
        form.reset();
    };

    reader.readAsDataURL(file);
});

/* Voting */
document.addEventListener("change", function(e) {
    if (e.target.name === "vote") {
        showToast(`You voted for ${e.target.value}`);
    }
});

/* Toast */
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}
