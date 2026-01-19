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
  const siswaCollection = collection(db, "film")
  
  // fungsi untuk menampilkan daftar film dan drama
  export async function daftarFilm() {
  }

  //fungsi untuk menambahkan film atau drama baru 
  export async function tambahFilm(data) {
    // ambil nilai dari form
  const Judul = document.getElementById('judul').value
  const Sinopsis = document.getElementById('sinopsis').value
  const Aktor = document.getElementById('aktor').value

  // tambahkan data ke firestore
  await addDoc(filmCollection, {
    judul: judul,
    sinopsis: sinopsis,
    aktor: aktor 
  })

  // alihkan ke halaman daftar film
  window.location.href = 'daftar.html'
  }