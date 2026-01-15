// Relative API path (works when opening pages from the fmikom folder).
// Note: because the API is PHP it only works when served by Apache/PHP (e.g., XAMPP).
const apiBase = "api/students.php";

async function fetchStudents() {
  const res = await fetch(apiBase);
  const data = await res.json();
  return data;
}

function renderStudents(list) {
  const tbody = document.querySelector("#studentsTable tbody");
  tbody.innerHTML = "";
  list.forEach((s) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${escapeHtml(s.nama)}</td><td>${escapeHtml(
      s.prodi
    )}</td><td>${escapeHtml(
      s.angkatan
    )}</td><td><button class="action-btn delete-btn" data-id="${
      s.id
    }">Hapus</button> <button class="action-btn edit-btn" data-id="${
      s.id
    }">Edit</button></td>`;
    tbody.appendChild(tr);
  });
}

function escapeHtml(str) {
  return String(str || "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c] || c)
  );
}

async function refresh() {
  try {
    let students = await fetchStudents();
    // apply filters
    const prodi = document.querySelector("#filterProdi")?.value || "";
    const q = (
      document.querySelector("#searchName")?.value || ""
    ).toLowerCase();
    if (prodi) students = students.filter((s) => s.prodi === prodi);
    if (q)
      students = students.filter((s) =>
        (s.nama || "").toLowerCase().includes(q)
      );
    renderStudents(students);
  } catch (e) {
    console.error(e);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector("#studentsTable")) {
    refresh();
    // Add or Save Edit
    document.querySelector("#btnAdd").addEventListener("click", async () => {
      const namaEl = document.querySelector("#nama");
      const nama = namaEl.value.trim();
      const prodi = document.querySelector("#prodi").value;
      const angkatan = document.querySelector("#angkatan").value.trim();
      const editId = document.querySelector("#editId").value;
      if (!nama || !angkatan) {
        alert("Isi nama dan angkatan");
        return;
      }

      if (editId) {
        // Update existing
        await fetch(apiBase, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editId, nama, prodi, angkatan }),
        });
      } else {
        // Create new
        await fetch(apiBase, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nama, prodi, angkatan }),
        });
      }

      // reset form
      document.querySelector("#nama").value = "";
      document.querySelector("#angkatan").value = "";
      document.querySelector("#editId").value = "";
      document.querySelector("#btnAdd").textContent = "Tambah";
      document.querySelector("#btnCancelEdit").style.display = "none";
      refresh();
    });

    document.querySelector("#btnCancelEdit").addEventListener("click", () => {
      document.querySelector("#nama").value = "";
      document.querySelector("#angkatan").value = "";
      document.querySelector("#editId").value = "";
      document.querySelector("#btnAdd").textContent = "Tambah";
      document.querySelector("#btnCancelEdit").style.display = "none";
    });

    document
      .querySelector("#studentsTable")
      .addEventListener("click", async (e) => {
        if (e.target.matches(".delete-btn")) {
          const id = e.target.dataset.id;
          if (confirm("Hapus mahasiswa ini?")) {
            await fetch(apiBase, {
              method: "DELETE",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id }),
            });
            refresh();
          }
        }

        if (e.target.matches(".edit-btn")) {
          const id = e.target.dataset.id;
          // fetch the student detail from current list (or call API)
          const students = await fetchStudents();
          const s = students.find((x) => String(x.id) === String(id));
          if (s) {
            document.querySelector("#nama").value = s.nama;
            document.querySelector("#prodi").value = s.prodi;
            document.querySelector("#angkatan").value = s.angkatan;
            document.querySelector("#editId").value = s.id;
            document.querySelector("#btnAdd").textContent = "Simpan";
            document.querySelector("#btnCancelEdit").style.display =
              "inline-block";
          }
        }
      });

    // Filter & search
    document.querySelector("#filterProdi").addEventListener("change", refresh);
    document
      .querySelector("#searchName")
      .addEventListener("input", debounce(refresh, 250));
  }
});

// simple debounce
function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

// ===============================
// 🌈 Efek Partikel Cahaya Aurora
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const particleContainer = document.createElement("div");
  particleContainer.classList.add("particle-bg");
  document.body.appendChild(particleContainer);

  const numParticles = 45; // jumlah titik cahaya
  const colors = [
    "rgba(0, 255, 255, 0.9)", // cyan
    "rgba(255, 100, 255, 0.9)", // pink
    "rgba(160, 120, 255, 0.9)", // ungu lembut
    "rgba(120, 255, 200, 0.9)", // hijau muda
    "rgba(0, 180, 255, 0.9)", // biru muda
  ];

  for (let i = 0; i < numParticles; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    const size = Math.random() * 6 + 3; // ukuran 3–9px
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${12 + Math.random() * 20}s`;
    particle.style.animationDelay = `${Math.random() * 15}s`;

    const color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.background = color;
    particle.style.boxShadow = `0 0 15px ${color}`;

    particleContainer.appendChild(particle);
  }
});
