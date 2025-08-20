// Data Jadwal
const jadwal = {
  "Senin": ["Hafizah", "Burhan", "Idris", "wahyu", "daud"],
  "Selasa": ["Resti", "Haryo", "Rizwan", "ramdani", "kepin"],
  "Rabu": ["Naila", "Akbar", "Zulkifli", "lepu", "Sahidin"],
  "Kamis": ["Mahda", "Aulia", "Rosidin", "davi"],
  "Jumat": ["Wida", "Hamdan", "Ilyas", "Yusuf"],
  "Sabtu": ["Piket Bersama"]
};

const warna = {
  "Senin": "senin",
  "Selasa": "selasa",
  "Rabu": "rabu",
  "Kamis": "kamis",
  "Jumat": "jumat",
  "Sabtu": "sabtu"
};

// Render ke HTML
const container = document.getElementById("jadwal");
for (let hari in jadwal) {
  const card = document.createElement("section");
  card.className = `card ${warna[hari]}`;
  
  card.innerHTML = `
    <div class="day"><span class="heart"></span> ${hari}</div>
    <ul>
      ${jadwal[hari].map(nama => `<li>${nama}</li>`).join("")}
    </ul>
  `;
  
  container.appendChild(card);
}

// Isi Catatan
document.getElementById("catatan").innerText = 
  "- Yang tidak melaksanakan piket didenda uang sebesar 2 ribu.\n- Piket dimulai 10 menit sebelum masuk kelas atau sebelum guru datang .";