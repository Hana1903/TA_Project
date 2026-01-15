import { useState } from "react";
import "../styles/Chatbot.css";

// 🔥 ambil dari file data terpisah
import { LOKASI_LIST } from "../data/LokasiList";
import { GEJALA_BY_LOKASI } from "../data/GejalaByLokasi";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastDiagnosis, setLastDiagnosis] = useState(null);

  // state untuk mode pohon lokasi-gejala
  const [modeTree] = useState(true);
  const [lokasiDipilih, setLokasiDipilih] = useState(null);
  const [gejalaDipilih, setGejalaDipilih] = useState([]);
  const [showTree, setShowTree] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);

  const addBotMessage = (text) => {
    setChat((prev) => [...prev, { from: "bot", text }]);
  };

  const addUserMessage = (text) => {
    setChat((prev) => [...prev, { from: "user", text }]);
  };

  const handleOpen = () => {
    setOpen(true);

    if (chat.length === 0) {
      addBotMessage(
        "👋🏻 Hai! Selamat datang di MedicalChat.\n" +
          "Senang bertemu denganmu di sini 😊!\n\n" +
          "Ini dibuat untuk membantu memahami gejala yang dirasakan sebelum memutuskan langkah selanjutnya 🩺.\n\n" +
          "Mulailah dengan memilih lokasi tubuh yang bermasalah, lalu pilih gejala yang paling menggambarkan kondisi kesehatan 🧍‍♂️📍.\n\n" +
          "🔎 Setelah itu, chatbot akan melakukan analisis dan memberikan perkiraan penyakit yang mungkin terjadi 🧠📈.\n\n" +
          "Ayo, mulai konsultasinya ya 💬."
      );
    }
  };

  const handleClose = () => {
    setOpen(false);
    setChat([]);
    setMessage("");
    setLokasiDipilih(null);
    setGejalaDipilih([]);
    setLoading(false);
    setShowTree(false);   // ⬅️ supaya lokasi muncul lagi setelah user salam/hai
    setHasGreeted(false);
    setLastDiagnosis(null);
  };

  // ===========================
  //  HANDLE CHAT MANUAL
  // ===========================
  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userText = message.trim();
    const lower = userText.toLowerCase();

    addUserMessage(userText);
    setMessage("");
    setLoading(true);

    // ucapan terima kasih
    const thanksRegex =
      /\b(terima kasih|trimakasih|makasih|makasi|thank you|thanks)\b/;
    if (thanksRegex.test(lower)) {
      addBotMessage(
        "Sama-sama 😊 Semoga cepat membaik. Kalau butuh konsultasi lagi, tinggal buka ya."
      );
      setLoading(false);
      setTimeout(() => setOpen(false), 2000);
      return;
    }

    // salam
    if (/\b(assalamualaikum|assalamu'alaikum)\b/.test(lower)) {
      addBotMessage(
        "Waalaikumsalam 😊 Silakan ceritakan keluhanmu atau pilih lokasi keluhan di bawah ya."
      );
      setHasGreeted(true);
      setShowTree(true);
      setLokasiDipilih(null);
      setGejalaDipilih([]);
      setLoading(false);
      return;
    }

    // hai / halo
    if (/\b(hai|halo|hallo|hi)\b/.test(lower)) {
      addBotMessage(
        "Hai 👋🏻\n" +
        "Kamu bisa pilih lokasi keluhan lewat tombol di bawah."
      );
      setHasGreeted(true);
      setShowTree(true);
      setLokasiDipilih(null);
      setGejalaDipilih([]);
      setLoading(false);
      return;
    }

    // =============== DETEKSI INTENT: PENYEBAB / PENCEGAHAN / PENGOBATAN ===============
    let intent = null;

    if (lower.includes("penyebab")) {
      intent = "penyebab";
    } else if (lower.includes("pencegah") || lower.includes("mencegah")) {
      intent = "pencegahan";
    } else if (
      lower.includes("pengobat") ||
      lower.includes("mengobat") ||
      lower.includes("obat")
    ) {
      intent = "pengobatan";
    }

    try {
      const body = {
        message: userText, // kalimat asli user
      };

      // kalau sudah ada diagnosis & intent terdeteksi, kirim ke backend
      if (lastDiagnosis && intent) {
        body.intent = intent; // "penyebab" / "pencegahan" / "pengobatan"
        body.diagnosis = lastDiagnosis; // misalnya "Ambeien"
      }

      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      const cleanReply = data.reply.replace(/\*\*/g, "");

      addBotMessage(cleanReply);
    } catch (err) {
      console.error(err);
      addBotMessage("Maaf, server sedang bermasalah 😭");
    } finally {
      setLoading(false);
    }
  };

  // ===========================
  //  MODE TREE
  // ===========================
  const handleLokasiClick = (lokasiId) => {
    setLokasiDipilih(lokasiId);
    setGejalaDipilih([]);

    const label = GEJALA_BY_LOKASI[lokasiId]?.label || lokasiId;

    addBotMessage(
      `Baik, sekarang akan fokus pada area ${label.toLowerCase()} ya 😊. Silakan pilih gejala yang paling anda rasakan, supaya chatbot bisa membantu anda melakukan analisis lebih lanjut 🤖🔍`
    );
  };

  const toggleGejala = (lokasiId, gejalaId) => {
    setGejalaDipilih((prev) =>
      prev.includes(gejalaId)
        ? prev.filter((x) => x !== gejalaId)
        : [...prev, gejalaId]
    );
  };

  const kirimDiagnosaDariTree = async () => {
    if (!lokasiDipilih || gejalaDipilih.length === 0) {
      addBotMessage("Pilih minimal satu gejala ya 🙂");
      return;
    }

    const lokasiData = GEJALA_BY_LOKASI[lokasiDipilih];
    const selectedTexts = [];

    Object.values(lokasiData.subkategori).forEach((arr) =>
      arr.forEach((g) => {
        if (gejalaDipilih.includes(g.id)) selectedTexts.push(g.text);
      })
    );

    if (selectedTexts.length === 0) {
      addBotMessage("Pilih minimal satu gejala ya 🙂");
      return;
    }

    // buang duplikat di sisi frontend
    const uniqueTexts = [...new Set(selectedTexts)];
    const userText = uniqueTexts.join(", ");

    // tampilkan di bubble user (pink)
    addUserMessage(userText);
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gejala: uniqueTexts, // ⬅️ kirim array gejala ke backend
          // boleh kirim lokasi juga kalau mau dicatat
          // lokasi: lokasiDipilih,
        }),
      });

      const data = await res.json();
      const cleanReply = data.reply.replace(/\*\*/g, "");

      // backend-mu sudah mengembalikan "kartu" seperti:
      // 🧾 Hasil Analisis Gejala Anda ... Kemungkinan penyakit: 🧬 Ambeien ...
      addBotMessage(cleanReply);

      // ⬅️ coba ambil nama penyakit dari teks kartu:
      const match = cleanReply.match(/Kemungkinan penyakit:\s*🧬\s*(.+)/i);
      if (match) {
        // contoh: "Ambeien"
        const diagnosisName = match[1].trim();
        setLastDiagnosis(diagnosisName);
      } else {
        // kalau gagal parse, simpan teks penuh saja
        setLastDiagnosis(cleanReply);
      }
    } catch (err) {
      console.error(err);
      addBotMessage("Maaf, server sedang bermasalah 😭");
    } finally {
      setLoading(false);
      setGejalaDipilih([]);
      setShowTree(false);
    }
  };

  // ===========================
  //  RENDER
  // ===========================

  if (!open) {
    return (
      <button className="chatbot-toggle" onClick={handleOpen}>
        💬 Konsultasi Gejala
      </button>
    );
  }

  const lokasiDataAktif = lokasiDipilih
    ? GEJALA_BY_LOKASI[lokasiDipilih]
    : null;

  return (
    <div className="chatbot-popup">
      <div className="chatbot-header">
        <div>
          <div className="chatbot-header-title">MedicalChat Dokter</div>
          <div className="chatbot-header-subtitle">
            Konsultasi gejala awal secara cepat
          </div>
        </div>

        <button className="chatbot-close-btn" onClick={handleClose}>
          ✕
        </button>
      </div>

      <div className="chatbot-body">
        {chat.map((c, i) => (
          <div
            key={i}
            className={`chatbot-message-row ${
              c.from === "user" ? "user" : "bot"
            }`}
          >
            <div className={`chatbot-bubble ${c.from}`}>{c.text}</div>
          </div>
        ))}

        {loading && (
          <div className="chatbot-typing">
            Bot sedang menganalisis gejala...
          </div>
        )}

        {!showTree && hasGreeted && (
          <button
            className="tree-change-btn"
            onClick={() => {
              setLokasiDipilih(null);
              setGejalaDipilih([]);
              setShowTree(true);
            }}
          >
            Pilih lokasi & gejala lagi
          </button>
        )}

        {modeTree && showTree && (
          <div className="tree-wrapper">
            {!lokasiDipilih && (
              <>
                <p className="tree-title">Pilih lokasi keluhan utama:</p>
                <div className="tree-chip-list">
                  {LOKASI_LIST.map((loc) => (
                    <button
                      key={loc.id}
                      className="tree-chip"
                      onClick={() => handleLokasiClick(loc.id)}
                    >
                      {loc.label}
                    </button>
                  ))}
                </div>
              </>
            )}

            {lokasiDataAktif && (
              <>
                <div className="tree-lokasi-row">
                  <span className="tree-lokasi-label">
                    Lokasi: {lokasiDataAktif.label}
                  </span>

                  <button
                    className="tree-change-btn"
                    onClick={() => {
                      setLokasiDipilih(null);
                      setGejalaDipilih([]);
                    }}
                  >
                    Ganti lokasi
                  </button>
                </div>

                <p className="tree-title">
                  Pilih gejala yang kamu rasakan:
                </p>

                {Object.entries(lokasiDataAktif.subkategori).map(
                  ([namaSub, gejalaList]) => (
                    <div key={namaSub} className="tree-subgroup">
                      <div className="tree-subtitle">{namaSub}</div>

                      <div className="tree-chip-list">
                        {gejalaList.map((g) => (
                          <button
                            key={g.id}
                            className={
                              "tree-chip gejala" +
                              (gejalaDipilih.includes(g.id) ? " active" : "")
                            }
                            onClick={() => toggleGejala(lokasiDipilih, g.id)}
                          >
                            {g.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                )}

                <button
                  className="tree-submit-btn"
                  onClick={kirimDiagnosaDariTree}
                  disabled={loading}
                >
                  Lihat Hasil Analisis
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <form className="chatbot-input-area" onSubmit={handleSend}>
        <input
          className="chatbot-input"
          placeholder="Atau tulis pertanyaan..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button className="chatbot-send-btn" disabled={loading}>
          Kirim
        </button>
      </form>
    </div>
  );
}

export default Chatbot;
