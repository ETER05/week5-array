const temankelasB = [
    "Zamzami Satria Tegar",
    "Dzakanov Inshoofi",
    "Muhammad Arafa Yahfazhka",
    "Umam Alparizi",
    "Karina Septia Suwandi",
    "Kurnia Dwi Surya",
    "Aditya",
    "R Rafi Yudi Pratama",
    "Rakasya Yoga Surya Pratama",
    "Muhammad Ali Abidillah Khotami"
];

//map()
const hurufKecil = temankelasB.map(nama => nama.toLowerCase());
console.log("====================================================");
console.log("map()      -> Ubah ke huruf kecil");
console.table(hurufKecil)

//filter()
const filter20 = temankelasB.filter(nama => nama.length > 20);
console.log("====================================================");
console.log("filter()   -> Filter nama lebih dari 20 karakter");
console.table(filter20)

//reduce()
const jumlahHuruf = temankelasB.reduce((total, nama) => total + nama.length, 0);
const jumlahHurufDikali2 = temankelasB.reduce((total, nama) => total + (nama.length * 2), 0);
console.log("====================================================");
console.log("reduce()   -> Hitung jumlah huruf semua nama");
console.log("           : " + jumlahHuruf);
console.log("reduce()   -> Hitung jumlah huruf semua nama dikali dengan 2");
console.log("           : " + jumlahHurufDikali2);

//find()
const namaTerakhir = temankelasB.find(nama => nama.endsWith("a"));
const namaDiawali = temankelasB.find(nama => nama.startsWith("K"));
console.log("====================================================");
console.log("find()     -> Cari nama yang huruf terakhirnya a");
console.log("           : " + namaTerakhir);
console.log("find()     -> Cari nama yang diawali huruf K");
console.log("           : " + namaDiawali);

//some()
const adaNamaLebihDari10 = temankelasB.some(nama => nama.length > 10);
const adaNamaDenganAwalan = temankelasB.some(nama => nama.startsWith("A"));
console.log("====================================================");
console.log("some()     -> Cek ada nama lebih dari 10 karakter");
console.log("           : " + adaNamaLebihDari10);
console.log("some()     -> Cek ada nama yang diawali huruf A");
console.log("           : " + adaNamaLebihDari10);

//every()
const cekSemuaNamaLebihDari10 = temankelasB.every(nama => nama.length > 10);
const cekSemuaNamaLebihDari5 = temankelasB.every(nama => nama.length > 5);
console.log("====================================================");
console.log("every()    -> Cek semua nama lebih dari 10 karakter");
console.log("           : " + cekSemuaNamaLebihDari10);
console.log("every()    -> Cek semua nama lebih dari 5 karakter");
console.log("           : " + cekSemuaNamaLebihDari5);