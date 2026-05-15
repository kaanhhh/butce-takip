# 💰 Kişisel Bütçe Takip Sistemi (Budget Tracker)

Bu proje, kullanıcıların gelir ve giderlerini anlık olarak kaydedip, bütçelerini yönetebilecekleri **Vanilla JavaScript** ile geliştirilmiş dinamik bir web uygulamasıdır. 

## 🚀 Özellikler
- **Anlık Hesaplama:** Girilen miktara göre Toplam Gelir, Toplam Gider ve Net Kalan bütçe anında güncellenir.
- **Kalıcı Veri (Local Storage):** Sayfa yenilense veya tarayıcı kapatılsa bile veriler kaybolmaz.
- **Dinamik DOM Yönetimi:** Kullanıcı arayüz üzerinden işlem ekleyebilir veya silebilir.

## 🛠️ Teknik Detaylar (Kod Kalitesi)
Projede modern JavaScript (ES6+) standartları kullanılmış olup özellikle şu yapılara odaklanılmıştır:
- Verilerin filtrelenmesi ve matematiksel hesaplamalar için **`Array.prototype.filter()`** ve **`Array.prototype.reduce()`** fonksiyonları efektif şekilde kullanılmıştır.
- Tarayıcı hafızası yönetimi için **`localStorage`** API entegrasyonu yapılmıştır.
- Temiz ve okunabilir (Clean Code) isimlendirme kurallarına özen gösterilmiştir.

## 📦 Kurulum
Projenin çalışması için herhangi bir paket kurulumuna (`npm install`) ihtiyaç yoktur. `index.html` dosyasını tarayıcınızda çift tıklayarak doğrudan çalıştırabilirsiniz.
