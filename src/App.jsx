import { useEffect, useRef, useState } from 'react'
import './index.css'

const NAMA = 'Zaskya'
const DARI = 'mey'

// Kalimat cerita, muncul satu-satu pas di-scroll.
// Makin ke bawah makin hangat. Bebas diganti sesuka hati.
const CERITA = [
  `Hai, ${NAMA}.`,
  'kalo ada 2 orang yang jahat sama lu, terus ada 1000 orang yang supoort lu dan sayang sama lu, jangan sedih yaaa 2 orang itu ga ada apa-apanya, lu masih punya 1000 orang yang selalu support dan dukung lu.',
  'Capek itu wajar. Sedih juga wajar.',
  'Lu ga harus kuat tiap hari.',
  'Tapi liat deh, lu udah sejauh ini. Itu bukan hal kecil.',
  'Pelan-pelan aja. Yang penting jalan terus.',
  `Kalo lagi sedih, inget aja: ada ${DARI} yang selalu ada buat lu dan masih banyakkkkkkkkkkkk lagi.`,
  'Apapun yang terjadi, gw ada di pihak lu. Selalu.',
  'Kalo ada yang nyakitin lu, bilang ke gw ya. Gw yang maju duluan.',
  `Semangat yaa ini ada meyy lohh mey ga ada 2 di dunia cuma 1 limited edition`,
]

// Pesan acak buat tombol di akhir.
const PESAN = [
  `Inget ya, ada ${DARI} yang selalu ada buat lu.`,
  'Yang kemarin2 gausah dipikirin, aku tau kamu hebat! mereka ga liat! tapi aku liat!',
  'Lu lebih kuat dari yang lu kira.',
  'Boleh nangis kok. tapi habis itu happy lagi yaa',
  'Satu hari yang jelek ga bikin lu jadi orang yang jelek.',
  'gaada yang bisa nyakitin lu zas selagi gw masih ada.',
  `Kalo butuh cerita, chat ${DARI} aja kapan pun.`,
  'Capek lu valid. Istirahat lu juga valid.',
  'Lu udah ngelakuin yang terbaik hari ini, dan itu cukup.',
  'Nanti juga lewat. Badainya ga selamanya.',
  'Lu orang baik dan kerja lu bagus. Gaada yang berhak bikin lu ngerasa sebaliknya.',
  'Kalo ada yang nyakitin lu, bilang ke gw ya. Gw yang maju duluan.',
  `Bangga banget sama lu, ${NAMA}.`,
]

const lerp = (a, b, t) => Math.round(a + (b - a) * t)
const mix = (c1, c2, t) => `rgb(${lerp(c1[0], c2[0], t)}, ${lerp(c1[1], c2[1], t)}, ${lerp(c1[2], c2[2], t)})`

// Warna latar: dari plum gelap ke pink muda.
const GELAP = [38, 18, 48]
const TERANG = [255, 214, 230]

export default function App() {
  const [pesan, setPesan] = useState(null)
  const [hati, setHati] = useState([])
  const terakhir = useRef(-1)

  // Latar berubah mengikuti posisi scroll.
  useEffect(() => {
    const root = document.documentElement
    const update = () => {
      const max = document.body.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      const t = Math.min(1, p * 1.25)
      root.style.setProperty('--bg', mix(GELAP, TERANG, t))
      root.style.setProperty('--fg', t > 0.5 ? '#4a1738' : '#ffe9f2')
      root.style.setProperty('--aksen', t > 0.5 ? '#e0357f' : '#ff9ec7')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Tiap kalimat muncul pas masuk layar.
  useEffect(() => {
    const els = document.querySelectorAll('.baris')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('tampil')),
      { threshold: 0.6 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const klik = () => {
    let i
    do {
      i = Math.floor(Math.random() * PESAN.length)
    } while (i === terakhir.current && PESAN.length > 1)
    terakhir.current = i
    setPesan(PESAN[i])

    const baru = Array.from({ length: 22 }, (_, k) => ({
      id: Date.now() + k,
      left: Math.random() * 100,
      delay: Math.random() * 0.4,
      dur: 1.8 + Math.random() * 1.4,
      size: 16 + Math.random() * 22,
      ikon: ['💗', '🌸', '✨', '💖'][Math.floor(Math.random() * 4)],
    }))
    setHati(baru)
    setTimeout(() => setHati([]), 3500)
  }

  return (
    <main>
      {CERITA.map((teks, i) => (
        <section className="layar" key={i}>
          <p className={`baris ${i === 0 ? 'judul' : ''}`}>{teks}</p>
          {i === 0 && <span className="petunjuk">scroll pelan-pelan ya</span>}
        </section>
      ))}

      <section className="layar penutup">
        <p className="baris tampil kecil">lagi butuh semangat lagi?</p>
        <button className="tombol" onClick={klik}>
          Klik di sini
        </button>
        <p className="hasil" key={pesan} aria-live="polite">
          {pesan}
        </p>
        <p className="tanda">dari {DARI}, buat {NAMA}</p>
      </section>

      <div className="hujan" aria-hidden="true">
        {hati.map((h) => (
          <span
            key={h.id}
            style={{
              left: `${h.left}%`,
              fontSize: h.size,
              animationDelay: `${h.delay}s`,
              animationDuration: `${h.dur}s`,
            }}
          >
            {h.ikon}
          </span>
        ))}
      </div>
    </main>
  )
}
