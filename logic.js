import { 
  db,
  collection,
  addDoc,
  getDocs,
  orderBy,
  query,
  COLLECTION_NILAI
} from "./firebase-config.js";

/**
 * Fungsi untuk menampilkan toast notification
 * @param {string} type - 'success' atau 'error'
 * @param {string} message - Pesan yang akan ditampilkan
 */
function showToast(type, message) {
  const toastId = type === 'success' ? 'successToast' : 'errorToast';
  const messageId = type === 'success' ? 'successMessage' : 'errorMessage';
  
  const toastElement = document.getElementById(toastId);
  const messageElement = document.getElementById(messageId);
  
  if (toastElement && messageElement) {
    // Set pesan
    messageElement.textContent = message;
    
    // Inisialisasi dan tampilkan toast
    const toast = new bootstrap.Toast(toastElement, {
      autohide: true,
      delay: 3000 // Toast akan hilang setelah 3 detik
    });
    toast.show();
  }
}

/**
 * Validasi input form sebelum simpan
 */
function validasiInput() {
  const nim = document.getElementById("nim")?.value.trim();
  const nama = document.getElementById("nama")?.value.trim();
  const matkul = document.getElementById("matkul")?.value.trim();
  const nilai = document.getElementById("nilai")?.value.trim();

  if (!nim || !nama || !matkul || !nilai) {
    showToast('error', 'Semua field harus diisi!');
    return false;
  }
  
  if (nim.length < 5) {
    showToast('error', 'NIM minimal 5 karakter!');
    return false;
  }
  
  if (Number.isNaN(Number(nilai)) || nilai < 0 || nilai > 100) {
    showToast('error', 'Nilai harus angka antara 0-100!');
    return false;
  }
  
  return true;
}

/**
 * Simpan data ke Firestore
 */
async function simpanData(event) {
  event.preventDefault();
  if (!validasiInput()) return;

  const btnSubmit = event.target.querySelector('button[type="submit"]');
  const originalText = btnSubmit.innerHTML;
  
  // Disable button dan tampilkan loading
  btnSubmit.disabled = true;
  btnSubmit.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Menyimpan...';

  const data = {
    nim: document.getElementById("nim").value.trim(),
    nama: document.getElementById("nama").value.trim(),
    matkul: document.getElementById("matkul").value.trim(),
    nilai: Number(document.getElementById("nilai").value),
    waktu: new Date().toISOString()
  };

  try {
    await addDoc(collection(db, COLLECTION_NILAI), data);
    console.log("Data tersimpan:", data);
    
    // Tampilkan toast sukses
    showToast('success', 'Data nilai berhasil disimpan! ✓');
    
    // Reset form
    document.getElementById("formNilai").reset();
    
    // Redirect ke halaman data setelah 1.5 detik
    setTimeout(() => {
      window.location.href = 'data.html';
    }, 1500);
    
  } catch (error) {
    console.error("Gagal menyimpan data:", error);
    showToast('error', 'Gagal menyimpan data! Cek koneksi internet.');
    
    // Kembalikan button ke state semula jika error
    btnSubmit.disabled = false;
    btnSubmit.innerHTML = originalText;
  }
}

/**
 * Ambil & tampilkan data dari Firestore
 */
async function loadData() {
  const tabel = document.getElementById("tabelData");
  if (!tabel) {
    console.warn("Elemen tabel dengan id 'tabelData' tidak ditemukan di DOM.");
    return;
  }
  
  // Tampilkan loading
  tabel.innerHTML = `
    <tr>
      <td colspan="5" class="text-center py-4">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-2 mb-0">Memuat data...</p>
      </td>
    </tr>
  `;

  try {
    const q = query(collection(db, COLLECTION_NILAI), orderBy("waktu", "desc"));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      tabel.innerHTML = `
        <tr>
          <td colspan="5" class="text-center py-4">
            <i class="bi bi-inbox fs-1 text-muted d-block mb-2"></i>
            <p class="text-muted mb-0">Belum ada data nilai</p>
            <small class="text-muted">Data yang diinput akan muncul di sini</small>
          </td>
        </tr>
      `;
      console.log("Snapshot kosong – tidak ada dokumen di koleksi nilai");
      return;
    }

    // Clear loading
    tabel.innerHTML = "";
    
    let no = 1;
    snapshot.forEach((doc) => {
      const d = doc.data();
      tabel.innerHTML += `
        <tr>
          <td>${no++}</td>
          <td>${d.nim ?? "-"}</td>
          <td>${d.nama ?? "-"}</td>
          <td>${d.matkul ?? "-"}</td>
          <td><span class="badge bg-primary">${d.nilai ?? "-"}</span></td>
        </tr>
      `;
    });

    console.log("Data berhasil dimuat, jumlah dokumen:", snapshot.size);
    
  } catch (error) {
    console.error("Gagal memuat data:", error);
    tabel.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-danger py-4">
          <i class="bi bi-exclamation-triangle fs-1 d-block mb-2"></i>
          <p class="mb-0">Gagal memuat data dari database</p>
          <small>Cek koneksi internet atau konfigurasi Firebase</small>
        </td>
      </tr>
    `;
    showToast('error', 'Gagal memuat data dari database!');
  }
}

/**
 * Fungsi untuk print PDF
 */
function printPDF() {
  const element = document.getElementById('tabelNilai');
  const opt = {
    margin: 1,
    filename: 'data-nilai-mahasiswa.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
  };
  
  // Tampilkan loading toast
  showToast('success', 'Memproses PDF...');
  
  html2pdf().set(opt).from(element).save().then(() => {
    showToast('success', 'PDF berhasil diunduh!');
  }).catch((error) => {
    console.error('Error generating PDF:', error);
    showToast('error', 'Gagal membuat PDF!');
  });
}

/**
 * Listener & inisialisasi
 */
document.getElementById("formNilai")?.addEventListener("submit", simpanData);
document.getElementById("printPdfBtn")?.addEventListener("click", printPDF);
globalThis.addEventListener("DOMContentLoaded", loadData);