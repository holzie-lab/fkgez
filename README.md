# Çanakkale Gezi Rehberi — MVP

Mobil öncelikli, GitHub Pages üzerinde yayınlanabilen PWA gezi rehberi prototipi.

## Özellikler

- Ana sayfa ve kategori keşfi
- Hazır gezi rotaları
- OpenStreetMap / Leaflet haritası
- Konum gösterme
- Yer ve rota detay pencereleri
- Favoriler (localStorage)
- Türkçe / İngilizce arayüz düğmesi
- Telefona yüklenebilir PWA
- Temel çevrimdışı uygulama kabuğu

## Yerelde çalıştırma

Service Worker ve konum özelliği için projeyi bir web sunucusu üzerinden açın:

```bash
python -m http.server 8080
```

Ardından `http://localhost:8080` adresini açın.

## GitHub Pages'e yayınlama

1. Bu klasördeki dosyaları yeni bir GitHub deposuna yükleyin.
2. **Settings → Pages** bölümüne girin.
3. **Deploy from a branch** seçin.
4. `main` dalı ve `/root` klasörünü seçip kaydedin.
5. Birkaç dakika sonra GitHub Pages bağlantınız oluşur.

## Not

Bu sürüm ürünün arayüz ve kullanıcı akışı prototipidir. Yer açıklamaları, koordinatlar ve rota süreleri yayın öncesinde resmi kaynaklarla doğrulanmalıdır. Canlı feribot saatleri, yönetim paneli, sesli rehber ve kullanıcı hesabı sonraki sürüme eklenebilir.


## Sürüm notu

- Mobil harita yüksekliği cihaz ekranına göre sabitlendi.
- Harita sürüklenirken sayfanın kayması ve ölçeğinin değişmesi engellendi.
- Ekran döndürme ve tarayıcı görünüm yüksekliği değişikliklerinde harita otomatik yenileniyor.
