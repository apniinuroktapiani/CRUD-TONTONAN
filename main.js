// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

 //GANTI DENGAN FIREBASE CONFIG ANDA
 const firebaseConfig = {
  apiKey: "AIzaSyAP0Wo9ThNlCuYf3p-QpXheQef35JpSxmw",
  authDomain: "insancemerlang-afa84.firebaseapp.com",
  projectId: "insancemerlang-afa84",
  storageBucket: "insancemerlang-afa84.firebasestorage.app",
  messagingSenderId: "1023394217783",
  appId: "1:1023394217783:web:2e5a5d0957d8ec35b5a4b2"
};

  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app)
  const filmCollection = collection(db, "film")
  
  // fungsi untuk menampilkan daftar film dan drama
  export async function daftarFilm() {
    // ambil snapshot data dari koleksi film
  const snapshot = await getDocs(filmCollection)

  // ambil elemen tabel data
  const tabel = document.getElementById('tabelData')

  // kosongkan isi tabel nya
  tabel.innerHTML = ""

  // loop setiap dokumen dalam snapshot
  snapshot.forEach((doc) => {
    // variabel untuk menyimpan data
    const data = doc.data()
    const id = doc.id

    // buat elemen baris baru
    const baris = document.createElement("tr")

    // buat elemen kolom untuk Judul
    const kolomjudul= document.createElement("td")
    kolomjudul.textContent = data.judul

    // buat elemen untuk kolom Sinopsis 
    const kolomsinopsis = document.createElement("td")
    kolomsinopsis.textContent = data.sinopsis

    // buat elemen kolom untuk Aktor
    const kolomaktor = document.createElement('td')
    kolomaktor.textContent = data.aktor

    // buat elemen kolom untuk aksi
    const kolomAksi = document.createElement('td')

    // tombol edit
    const tombolEdit = document.createElement('a')
    tombolEdit.textContent = 'Edit'
    tombolEdit.href = 'edit.html?id=' + id
    tombolEdit.className = 'button edit'

    // tombol hapus
    const tombolHapus = document.createElement('button')
    tombolHapus.textContent = 'Hapus'
    tombolHapus.className = 'button delete'
    tombolHapus.onclick = async () => {
      await hapusfilm(id)
    }

    // tambahkan elemen ke dalam kolom aksi
    kolomAksi.appendChild(tombolEdit)
    kolomAksi.appendChild(tombolHapus)

    // tambahkan kolom ke dalam baris
    baris.appendChild(kolomjudul)
    baris.appendChild(kolomsinopsis)
    baris.appendChild(kolomaktor)
    baris.appendChild(kolomAksi)

    // tambahkan baris ke aalam tabel
    tabel.appendChild(baris)

  })
  }

  //fungsi untuk menambahkan film atau drama baru 
  export async function tambahFilm(data) {
    // ambil nilai dari form
  const judul = document.getElementById('judul').value
  const sinopsis = document.getElementById('sinopsis').value
  const aktor = document.getElementById('aktor').value

  // tambahkan data ke firestore
  await addDoc(filmCollection, {
    judul: judul,
    sinopsis: sinopsis,
    aktor: aktor 
  })

  // alihkan ke halaman daftar film
  window.location.href = 'daftar.html'
  }
  
  export async function hapusfilm(id) {
      if (!confirm("yakin ingin menghapus data ini?")) return 
      //menghapus dokumen film berdasarkan id
      await deleteDoc(doc(db, "film", id))
      
      // refresh data film 
      await daftarFilm()
  }
  
 //fungsi untuk mengambil data film berdasarkan id
//agar data ditampilkan di form ubah
export async function ambilDataFilm(id) {
    const docRef = doc(db,"film", id)
    const docSnap = await getDoc(docRef)
    
    return await docSnap.data()
}

//fungsi untuk mengubah data siswa
export async function ubahDataFilm(id, judul, sinopsis, aktor) {
  await updateDoc(doc(db, "film", id), {
      judul: judul, 
      sinopsis: sinopsis, 
      aktor: aktor
  })
  
  //alihkan kehalaman daftar film dan drama
  window.location.href ='daftar.html'
}