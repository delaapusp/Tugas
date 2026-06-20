function hitungTotal() {

    let nama = document.getElementById("nama").value;
    let produk = document.getElementById("produk").value;
    let harga = parseInt(document.getElementById("harga").value);
    let jumlah = parseInt(document.getElementById("jumlah").value);

    if (nama === "" || produk === "" || isNaN(harga) || isNaN(jumlah)) {
        alert("Semua data harus diisi!");
        return;
    }

    // Total Belanja
    let totalBelanja = harga * jumlah;

    // potongan
    let potongan = 0;

    if (totalBelanja > 400000) {
        potongan = 50000;
    }

    // Total Bayar
    let totalBayar = totalBelanja - potongan;

    // Tampilkan hasil
    document.getElementById("sNama").innerHTML = nama;
    document.getElementById("sProduk").innerHTML = produk;
    document.getElementById("sBelanja").innerHTML =
        totalBelanja.toLocaleString("id-ID");

    document.getElementById("sPotongan").innerHTML =
        potongan.toLocaleString("id-ID");

    document.getElementById("sTotal").innerHTML =
        totalBayar.toLocaleString("id-ID");

    document.getElementById("hasil").style.display = "block";
}

function resetForm() {

    document.getElementById("nama").value = "";
    document.getElementById("produk").value = "";
    document.getElementById("harga").value = "";
    document.getElementById("jumlah").value = "";

    document.getElementById("sNama").innerHTML = "";
    document.getElementById("sProduk").innerHTML = "";
    document.getElementById("sBelanja").innerHTML = "";
    document.getElementById("sPotongan").innerHTML = "";
    document.getElementById("sTotal").innerHTML = "";

    document.getElementById("hasil").style.display = "none";
}