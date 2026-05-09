function openMenu() {
    const nav = document.querySelector("nav");
    nav.classList.toggle("open");
}

/*SISTEM ORDER + WA*/

const maxPerHari = 4;

// simulasi total order
let totalOrder = 7;

function orderSekarang(){

    let nama = document.getElementById("nama").value;
    let layanan = document.getElementById("layanan").value;
    let detail = document.getElementById("detail").value;

    if(nama === "" || detail === ""){
        alert("Isi semua data terlebih dahulu!");
        return;
    }

    let today = new Date();
    let tambahanHari = Math.floor(totalOrder / maxPerHari);

    today.setDate(today.getDate() + tambahanHari);

    let jadwal = today.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    document.getElementById("hasil-order").innerHTML =
    `Estimasi pengerjaan: ${jadwal}`;

    let pesan = `Halo, saya ingin order jasa edit video.%0A%0A`
    + `Nama: ${nama}%0A`
    + `Layanan: ${layanan}%0A`
    + `Detail Project: ${detail}%0A%0A`
    + `Estimasi Pengerjaan: ${jadwal}`;

    let nomorWA = "62895411879177";

    window.open(
        `https://wa.me/${nomorWA}?text=${pesan}`,
        "_blank"
    );
}