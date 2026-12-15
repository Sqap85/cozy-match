# Cozy Match

Cozy Match, katmanlı tahta ve 7 kutulu tepsi mekaniğiyle React Native, Expo SDK 55 ve SQLite kullanılarak geliştirilmiş 6 bölümlük 3'lü eşleştirme mobil oyunudur.

## Özellikler

- Tek sprite sheet görselinden (`assets/items.png`) 9 farklı nesne çizimi
- Katmanlı oyun tahtası, yay animasyonu ve 7 kutulu tepsi eşleşme kuralı
- 6 aşamalı bölüm yapısı, seri (combo) puanlaması, yıldız ve altın ödülleri
- Özel güçler: Geri al, İpucu, Karıştır ve Mıknatıs
- Kaybedilen turda ödüllü devam hakkı simülasyonu
- `expo-sqlite` ile yarım kalan oyunu kaydetme/devam etme ve son 10 tur geçmişi
- `expo-audio` ve `expo-haptics` ile ses ve titreşim geri bildirimi (`AsyncStorage` ile tercih saklama)
- İsteğe bağlı Supabase anonim sınıf sıralaması (`.env` ayarlanmadığında çevrimdışı modda çalışır)

## Kurulum ve çalıştırma

```bash
npm ci
cp .env.example .env
npx expo start --go
```

## Doğrulama

```bash
npm test
npx expo export --platform android
```

Otomatik testler (`node --test test.cjs`) eşleşme ve 7. kutu kuralları, seri puanlaması, özel güçler, 6 bölümde 300 rastgele kurulum çözümü ve bellek içi SQLite kalıcılık kontrollerini kapsayan 18 test içerir.

## Proje yapısı

```text
App.js                  Ana uygulama, ses/titreşim ve oyun akışı
index.js                Expo giriş noktası
test.cjs                Otomatik oyun motoru ve SQLite testleri (18 test)
assets/                 Simge, sprite sheet (items.png) ve WAV ses dosyaları
src/
  Item.js               Sprite sheet nesne bileşeni
  engine.js             Oyun kuralları, 7 kutu, yıldız, altın ve güçler
  widgets.js            Ortak arayüz bileşenleri ve yay animasyonu
  Board.js              Katmanlı tahta ve 7'li tepsi görünümü
  store.js              SQLite profil ve tur geçmişi katmanı
  Home.js               Ana menü, bölüm seçimi ve günlük ödül
  Play.js               Oyun ekranı, güçler ve bölüm sonu paneli
  Scores.js             Son 10 tur geçmişi ve sınıf sıralaması
  rank.js               İsteğe bağlı Supabase sınıf sıralaması istemcisi
  reward.js             Ödüllü devam hakkı simülasyonu
```
