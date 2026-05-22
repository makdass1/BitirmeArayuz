import { useState, type ChangeEvent } from "react";
import heroImg from "./assets/hero.png";
import "./App.css";

type MediaType = "image" | "video";
type AnalysisResult = "idle" | "fall" | "safe";

function App() {
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<MediaType | null>(null);
  const [result, setResult] = useState<AnalysisResult>("idle");
  const [loading, setLoading] = useState(false);

  const handleMediaChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setMediaPreview(url);
    setMediaType(file.type.startsWith("video/") ? "video" : "image");
    setResult("idle");
  };

  const detectFall = () => {
    if (!mediaPreview) return;

    setLoading(true);
    setResult("idle");
    window.setTimeout(() => {
      const next = Math.random() > 0.4 ? "fall" : "safe";
      setResult(next);
      setLoading(false);
    }, 900);
  };

  return (
    <main className="app-shell">
      <div className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Bitirme Projesi</span>
          <h1>Düşme Tespit Arayüzü</h1>
          <p>
            Modelinize görüntü verdiğinizde kullanıcıya net bir sonuç
            gösterelim. Burada yüklenen görüntüye göre düşme algılanıp
            algılanmadığını görselleyebileceksiniz.
          </p>

          <div className="controls">
            <label className="file-upload">
              <input
                type="file"
                accept="image/*,video/*"
                onChange={handleMediaChange}
              />
              Medya Seç
            </label>
            <button
              type="button"
              className="primary-button"
              onClick={detectFall}
              disabled={!mediaPreview || loading}
            >
              {loading ? "Analiz ediliyor..." : "Düşme Tespiti"}
            </button>
          </div>

          <div className="status-card">
            <h2>Model Sonucu</h2>
            {result === "idle" && (
              <p>Yüklenen görüntü için tespit bekleniyor.</p>
            )}
            {result === "safe" && (
              <p className="status safe">Düşme tespit edilmedi.</p>
            )}
            {result === "fall" && (
              <p className="status fall">Düşme tespit edildi!</p>
            )}
          </div>
        </div>

        <div className="hero-visual">
          <img src={heroImg} alt="Düşme tespit görseli" />
          {/* <div className="info-box">
            <strong>Not:</strong> Bu arayüz, gerçek model çıktılarınızı
            göstermek için hazırlandı. Algoritma model entegrasyonu bu panelde
            kolayca eklenebilir.
          </div> */}
        </div>
      </div>

      {mediaPreview && (
        <section className="preview-panel">
          <h2>{mediaType === "video" ? "Seçilen Video" : "Seçilen Görüntü"}</h2>
          {mediaType === "video" ? (
            <video controls src={mediaPreview} />
          ) : (
            <img src={mediaPreview} alt="Yüklenen medya önizleme" />
          )}
        </section>
      )}
    </main>
  );
}

export default App;
