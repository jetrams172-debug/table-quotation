// ================= SEARCH FUNCTIONALITY =================
const searchInput = document.getElementById("searchInput");
const tableRows = document.querySelectorAll("#quotationTable tbody tr");

searchInput.addEventListener("keyup", function () {
  const filter = searchInput.value.toLowerCase();
  tableRows.forEach((row) => {
    const text = row.textContent.toLowerCase();
    row.style.display = text.includes(filter) ? "" : "none";
  });
});

// ================= PAGINATION (Next Page Simulation) =================
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const pageInfo = document.getElementById("pageInfo");

let currentPage = 1;
const totalPages = 2; // You can change this later when you add more rows

nextBtn.addEventListener("click", () => {
  if (currentPage < totalPages) {
    currentPage++;
    updatePage();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    updatePage();
  }
});

function updatePage() {
  pageInfo.textContent = Page ${currentPage} of ${totalPages};
}