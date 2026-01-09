import { useState } from 'react'
import './App.css'

function App() {
  return (
    < >
      <div className="container">
        {/* Kişisel Bilgiler */}
        <section>
          <h1>Zeynep Özkan</h1>
          <p><strong>Meslek:</strong> Bilgisayar Programcılığı Öğrencisi</p>
          <p><strong>E-posta:</strong> zeynepozkan@gmail.com</p>
          <p><strong>Telefon:</strong> 05XX XXX XX XX</p>
        </section>

        {/* Eğitim Bilgileri */}
        <section>
          <h2>Eğitim</h2>
          <ul>
            <li>
              <strong>Üniversite:</strong> Kapadokya Üniversitesi  
              <br />
              <strong>Bölüm:</strong> Bilgisayar Programcılığı  
              <br />
              <strong>Yıl:</strong> 2026 - Devam Ediyor
            </li>
          </ul>
        </section>

        {/* Yetenekler */}
        <section>
          <h2>Yetenekler</h2>
          <ul>
            <li>HTML / CSS</li>
            <li>JavaScript</li>
            <li>React.js (Temel)</li>
            <li>Git & GitHub</li>
          </ul>
        </section>

        {/* Hobiler ve İlgi Alanları */}
        <section>
          <h2>Hobiler & İlgi Alanları</h2>
          <ul>
            <li>Kod yazmak</li>
            <li>Teknoloji videoları izlemek</li>
            <li>Müzik dinlemek</li>
            <li>Yeni şeyler öğrenmek</li>
          </ul>
        </section>

        {/* Sosyal Medya */}
        <footer>
          <h2>Sosyal Medya</h2>
          <ul>
            <li>
              <a href="https://github.com/" target="_blank">GitHub</a>
            </li>
            <li>
              <a href="https://linkedin.com/" target="_blank">LinkedIn</a>
            </li>
            <li>
              <a href="https://instagram.com/" target="_blank">Instagram</a>
            </li>
          </ul>
        </footer>
      </div>
    </>
  )
}

export default App
