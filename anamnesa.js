document.getElementById('btn-anamnesa').addEventListener('click', async () => {
    const statusDiv = document.getElementById('status');

    try {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        await chrome.scripting.executeScript({
            target: {
                tabId: tab.id
            },
            function: fillAnamnesa
        });

        statusDiv.textContent = '✓ Form berhasil diisi!';
        statusDiv.style.color = 'green';
    } catch (error) {
        statusDiv.textContent = '✗ Gagal mengisi form';
        statusDiv.style.color = 'red';
    }
    input
});




function fillAnamnesa() {
    function randomAngka(min = 1, max = 6) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    const dokterTenagaMedis = document.querySelector('input[name="Anamnesa[dokter_id]"]');
    const dokterNama = document.querySelector('input[name="dokter_nama"]');
    const keluhanUtama = document.querySelector('#keluhan');
    const sakitHariIni = document.querySelector('#sakit_hari');
    const detakNadi = document.querySelector('#detak-nadi');
    const nafas = document.querySelector('#nafas');
    const sistole = document.querySelector('#sistole');
    const diastole = document.querySelector('#diastole');
    const tinggiBadan = document.querySelector('#tinggi_badan');
    const beratBadan = document.querySelector('#berat_badan');
    const dataImt = JSON.parse(document.querySelector('input[name="data_imt"]').value).telentang;
    const imtInput = document.querySelector('input[name="PeriksaFisik[imt]"]');
    const hasilImtInput = document.querySelector('input[name="PeriksaFisik[hasil_imt]"]');
    const lingkarPerut = document.querySelector('input[name="PeriksaFisik[lingkar_perut]"]');
    const edukasi = document.querySelector('textarea[name="Anamnesa[edukasi]"]');

    dokterTenagaMedis.value = '0000000000006143';
    dokterNama.value = 'Practitioner 3';
    keluhanUtama.value = 'sakit kepala, ';
    sakitHariIni.value = randomAngka(1, 6);
    detakNadi.value = randomAngka(60, 160);
    nafas.value = randomAngka(5, 70);
    sistole.value = randomAngka(100, 180);
    diastole.value = randomAngka(60, 120);
    tinggiBadan.value = randomAngka(150, 190);
    beratBadan.value = randomAngka(50, 100);
    lingkarPerut.value = randomAngka(80, 120);
    edukasi.value = 'banyak minum air putih';
    const tinggiMeter = parseFloat(tinggiBadan.value) / 100;
    const beratKg = parseFloat(beratBadan.value);
    const imt = beratKg / (tinggiMeter * tinggiMeter);

    let kategori = '';
    if (dataImt.length > 0) {
        if (imt < dataImt[0].imt) {
            kategori = dataImt[0].kategori;
        } else {
            for (let i = 1; i < dataImt.length; i++) {
                if (imt <= dataImt[i].imt) {
                    kategori = dataImt[i].kategori;
                    break;
                }
            }
            if (!kategori) {
                kategori = dataImt[dataImt.length - 1].kategori;
            }
        }
    }

    if (imtInput) {
        imtInput.value = imt.toFixed(2);
        imtInput.dispatchEvent(new Event('input', {
            bubbles: true
        }));
        imtInput.dispatchEvent(new Event('change', {
            bubbles: true
        }));
    }

    if (hasilImtInput) {
        hasilImtInput.value = kategori;
        hasilImtInput.dispatchEvent(new Event('input', {
            bubbles: true
        }));
        hasilImtInput.dispatchEvent(new Event('change', {
            bubbles: true
        }));
    }
}