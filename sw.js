const CACHE_NAME = 'bejauto-oczy-v26';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './jsQR.js',
  './zxing.min.js',
  './img/app_icon_192.png',
  './img/app_icon_512.png',
  './img/demontaz_alfa_giulia_3d.png',
  './img/demontaz_audi_a4_b9_3d.png',
  './img/demontaz_bmw_3d.png',
  './img/demontaz_ford_3d.png',
  './img/demontaz_gorne_sruby_3d.png',
  './img/demontaz_jeep_wk2_3d.png',
  './img/demontaz_kia_hyundai_3d.png',
  './img/demontaz_mazda_nissan_3d.png',
  './img/demontaz_mercedes_3d.png',
  './img/demontaz_opel_3d.png',
  './img/demontaz_opel_astra_k_3d.png',
  './img/demontaz_opel_corsa_3d.png',
  './img/demontaz_opel_mokka_3d.png',
  './img/demontaz_peugeot_citroen_3d.png',
  './img/demontaz_porsche_cayenne_3d.png',
  './img/demontaz_reflektora_q5_3d.png',
  './img/demontaz_renault_3d.png',
  './img/demontaz_sanki_3d.png',
  './img/demontaz_skoda_octavia_3d.png',
  './img/demontaz_tir_24v_3d.png',
  './img/demontaz_volvo_3d.png',
  './img/demontaz_zderzaka_kolejnosc_3d.png',
  './img/druk3d_ramki_retrofit_3d.png',
  './img/druk3d_uchwyty_bmw_audi_3d.png',
  './img/druk3d_uchwyty_mercedes_vag_3d.png',
  './img/druk3d_uchwyty_naprawcze_3d.png',
  './img/foto_audi_a3_8v.jpg',
  './img/foto_audi_a4_b8.jpg',
  './img/foto_audi_a5.jpg',
  './img/foto_audi_a6_c6.jpg',
  './img/foto_audi_a6_c7.jpg',
  './img/foto_audi_a6_c8.jpg',
  './img/foto_audi_a7.jpg',
  './img/foto_audi_q7_4m.jpg',
  './img/foto_bmw_f20.jpg',
  './img/foto_bmw_f30.jpg',
  './img/foto_bmw_seria4.jpg',
  './img/foto_bmw_x1.jpg',
  './img/foto_bmw_x3.jpg',
  './img/foto_bmw_x5.jpg',
  './img/foto_citroen_c4.jpg',
  './img/foto_dacia_duster.jpg',
  './img/foto_fiat_ducato.jpg',
  './img/foto_ford_kuga.jpg',
  './img/foto_ford_mondeo3.jpg',
  './img/foto_honda_civic.jpg',
  './img/foto_mb_gklasa.jpg',
  './img/foto_mb_gle.jpg',
  './img/foto_mb_w204.jpg',
  './img/foto_mb_w205.jpg',
  './img/foto_nissan_qashqai.jpg',
  './img/foto_peugeot_208.jpg',
  './img/foto_peugeot_3008.jpg',
  './img/foto_peugeot_308.jpg',
  './img/foto_peugeot_508.jpg',
  './img/foto_renault_trafic.jpg',
  './img/foto_vw_sharan2.jpg',
  './img/foto_citroen_c1.jpg',
  './img/foto_citroen_berlingo3.jpg',
  './img/foto_seat_leon3.jpg',
  './img/foto_skoda_kodiaq.jpg',
  './img/foto_skoda_superb3.jpg',
  './img/foto_tesla_model3.jpg',
  './img/foto_toyota_rav4.jpg',
  './img/foto_vw_passat_b7.jpg',
  './img/foto_vw_passat_b8.jpg',
  './img/foto_vw_tiguan.jpg',
  './img/foto_vw_touareg.jpg',
  './img/led_lutowanie_mcpcb_3d.png',
  './img/mod_afs_tms_3d.png',
  './img/mod_drl_motor_3d.png',
  './img/mod_hid_ballast_3d.png',
  './img/mod_led_matrix_3d.png',
  './img/narzedzia_spawanie_pp_3d.png',
  './img/przekroj_lampy_uszczelnienie_3d.png',
  './img/retrofit_soczewka_biled_3d.png',
  './img/schemat_stol_can_bench_3d.png',
  './img/test_szczelnosci_30_70_mbar_3d.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS).catch(() => {}))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (event.request.url.includes('status.json')) {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then(cached => cached || caches.match('./index.html')))
  );
});
