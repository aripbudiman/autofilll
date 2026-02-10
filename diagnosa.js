document.getElementById("btn-diagnosa").addEventListener("click", async () => {
    const statusDiv = document.getElementById("status");

    try {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true,
        });

        await chrome.scripting.executeScript({
            target: {
                tabId: tab.id
            },
            function: fillDiagnosa,
        });

        statusDiv.textContent = "✓ Form berhasil diisi!";
        statusDiv.style.color = "green";
    } catch (error) {
        statusDiv.textContent = "✗ Gagal mengisi form";
        statusDiv.style.color = "red";
    }
    input;
});

function fillDiagnosa() {
    const perawat = document.querySelector('input[name="Diagnosa[1][perawat_id]"]');
    const perawatNama = document.querySelector('input[name="perawat_nama"]');
    const prognosa=document.querySelector('select[name="prognosa"]');
    const diagnosaIcd=document.querySelector('input[name="Diagnosa[1][diagnosa_id]"]');
    const diagnosaId=document.querySelector('input[name="diagnosa_id"]');
    const diagnosaNama=document.querySelector('input[name="diagnosa_nama"]');

    perawat.value = '0000000000006143';
    perawatNama.value = 'Practitioner 3';
    prognosa.value = '01';
    diagnosaIcd.value = 'A00';
    diagnosaId.value = 'A00';
    diagnosaNama.value = 'Cholera';
}