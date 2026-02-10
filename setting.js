// Configuration storage untuk Chrome Extension
// Menggunakan chrome.storage.local untuk menyimpan data

// Load saved configuration saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
  loadConfiguration();
  
  // Event listener untuk tombol save
  const btnSave = document.getElementById('btn-save');
  if (btnSave) {
    btnSave.addEventListener('click', saveConfiguration);
  }
});

// Fungsi untuk menyimpan konfigurasi
async function saveConfiguration() {
  const dokterNama = document.getElementById('dokter_nama').value.trim();
  const dokterId = document.getElementById('dokter_id').value.trim();
  console.log(dokterNama, dokterId);
  const statusDiv = document.getElementById('status');
  
  // Validasi input
  if (!dokterNama || !dokterId) {
    showStatus('Mohon isi semua field!', 'error');
    return;
  }
  
  try {
    // Simpan ke Chrome Storage
    await chrome.storage.local.set({
      dokter_nama: dokterNama,
      dokter_id: dokterId
    });
    
    showStatus('Konfigurasi berhasil disimpan!', 'success');
    
    // Clear status setelah 2 detik
    setTimeout(() => {
      statusDiv.textContent = '';
      statusDiv.className = '';
    }, 2000);
  } catch (error) {
    console.error('Error saving configuration:', error);
    showStatus('Error saat menyimpan konfigurasi!', 'error');
  }
}

// Fungsi untuk memuat konfigurasi yang tersimpan
async function loadConfiguration() {
  try {
    const result = await chrome.storage.local.get(['dokter_nama', 'dokter_id']);
    
    if (result.dokter_nama) {
      document.getElementById('dokter_nama').value = result.dokter_nama;
    }
    
    if (result.dokter_id) {
      document.getElementById('dokter_id').value = result.dokter_id;
    }
  } catch (error) {
    console.error('Error loading configuration:', error);
  }
}

// Fungsi untuk menampilkan status
function showStatus(message, type = 'info') {
  const statusDiv = document.getElementById('status');
  statusDiv.textContent = message;
  statusDiv.className = type;
  
  // Styling berdasarkan type
  if (type === 'success') {
    statusDiv.style.color = '#28a745';
  } else if (type === 'error') {
    statusDiv.style.color = '#dc3545';
  } else {
    statusDiv.style.color = '#333';
  }
}

// Export fungsi untuk digunakan di file lain jika diperlukan
// Contoh: untuk mendapatkan konfigurasi dari file lain
async function getConfiguration() {
  try {
    const result = await chrome.storage.local.get(['dokter_nama', 'dokter_id']);
    return {
      dokterNama: result.dokter_nama || '',
      dokterId: result.dokter_id || ''
    };
  } catch (error) {
    console.error('Error getting configuration:', error);
    return {
      dokterNama: '',
      dokterId: ''
    };
  }
}

// Jika perlu diakses dari file lain, bisa menggunakan window.getConfiguration()
window.getConfiguration = getConfiguration;
