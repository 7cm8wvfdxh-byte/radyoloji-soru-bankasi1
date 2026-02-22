# 🩻 Radyoloji Yeterlilik Sınavı - İnteraktif Soru Bankası

Türk Radyoloji Derneği (TRD) Yeterlilik Sınavı'na hazırlanan asistanlar ve uzmanlar için geliştirilmiş, kapsamlı ve modern bir çalışma aracıdır.

![Ekran Görüntüsü](https://raw.githubusercontent.com/tugcesonmez/radyoloji-soru-bankasi1/main/screenshot.png)
*(Not: Ekran görüntüsü dosyasını repo'ya yüklerseniz burada görünür)*

## 🌟 Özellikler

*   **226+ Soru**: 10 farklı modülde, özenle seçilmiş sorular.
*   **Gerçekçi Sınav Simülasyonu**: 40 soru, 60 dakika, tıpkı gerçek sınav gibi.
*   **Akıllı Filtreleme**: Zorluk seviyesi (Kolay/Orta/Zor) ve Uzmanlık Yılına (1-4. Yıl) göre soruları filtreleyin.
*   **Detaylı Açıklamalar**: Her soru için doğru ve yanlış şıkların nedenlerini anlatan öğretici açıklamalar.
*   **Modül Takibi**: Nöroradyoloji, Toraks, Abdomen vb. modüllerdeki ilerlemenizi ayrı ayrı görün.
*   **Responsive Tasarım**: Telefondan, tabletten veya bilgisayardan sorunsuz çalışır.
*   **Portable (Taşınabilir) Mod**: Tek bir HTML dosyası ile internet gerekmeden çalışabilme.

## 🚀 Kurulum ve Kullanım

Bu proje tamamen **istemci taraflı (client-side)** çalışır. Herhangi bir sunucu kurulumu gerektirmez.

### Seçenek 1: Portable Sürüm (Önerilen)
`radyoloji-soru-bankasi-portable.html` dosyasını indirin ve çift tıklayarak tarayıcınızda açın. Hepsi bu kadar!

### Seçenek 2: Kaynak Kodları İle
1. Bu repoyu indirin (Code -> Download ZIP).
2. Klasör içindeki `index.html` dosyasını tarayıcınızda açın.

### Portable Dosyayı Yeniden Üretme
Portable sürümü güncel kaynaklardan yeniden oluşturmak için:

```bash
python3 build_bundle.py
```

Komut, repo kökünde `radyoloji-soru-bankasi-portable.html` dosyasını üretir.

## 📂 Proje Yapısı

*   `index.html`: Ana uygulama sayfası.
*   `style.css`: Tüm stil ve tasarımlar.
*   `app.js`: Uygulama mantığı, filtreleme ve DOM yönetimi.
*   `questions_*.js`: Soru veritabanı dosyaları (Parçalar halinde).
*   `questions_meta.js`: Sorulara zorluk ve yıl meta verilerini ekleyen script.

## 🤝 Katkıda Bulunma

Sorularda hata fark ederseniz veya yeni soru eklemek isterseniz, lütfen bir **Issue** açın veya **Pull Request** gönderin.

## 📄 Lisans

Bu proje eğitim amaçlı hazırlanmıştır. 
