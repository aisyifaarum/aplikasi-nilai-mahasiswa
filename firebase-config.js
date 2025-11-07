/**
 * File: firebase-config.js
 * Deskripsi: Konfigurasi koneksi ke Firebase Firestore (Database Layer)
 */

// Import fungsi yang diperlukan dari Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
    getFirestore, 
    collection, 
    addDoc, 
    getDocs, 
    doc, 
    deleteDoc, 
    updateDoc,
    query,
    orderBy,
    Timestamp 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD-lb8Nr9nCAhQWdfsgCj1jHCJSLlwyz6c",
  authDomain: "aplikasi-nilai-mahasiswa-b6240.firebaseapp.com",
  projectId: "aplikasi-nilai-mahasiswa-b6240",
  storageBucket: "aplikasi-nilai-mahasiswa-b6240.firebasestorage.app",
  messagingSenderId: "573118499619",
  appId: "1:573118499619:web:ad38aeb529b5a20ae51a96"
};

/**
 * Inisialisasi Firebase App
 * Menghubungkan aplikasi web dengan Firebase backend
 */
const app = initializeApp(firebaseConfig);

/**
 * Inisialisasi Firestore Database
 * Database NoSQL untuk menyimpan data nilai mahasiswa
 */
const db = getFirestore(app);

/**
 * Nama collections di Firestore
 */
const COLLECTION_NILAI = "nilai";

// Collections tambahan (opsional untuk fase development lanjutan)
const COLLECTION_MAHASISWA = "mahasiswa";
const COLLECTION_MATA_KULIAH = "matakuliah";

/**
 * Export semua fungsi dan objek yang diperlukan
 * Agar bisa digunakan di file lain (logic.js)
 */
export { 
    db, 
    collection, 
    addDoc, 
    getDocs, 
    doc, 
    deleteDoc, 
    updateDoc,
    query,
    orderBy,
    Timestamp,
    COLLECTION_NILAI,
    COLLECTION_MAHASISWA,
    COLLECTION_MATA_KULIAH
};