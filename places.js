/* 場所ライブラリ（静的アセット）。名前の一部一致で座標・写真・エリアを引く。 */
window.PLACES = [
  { k: "kumamoto-airport", names: ["熊本空港", "阿蘇くまもと空港"], q: "Kumamoto Airport", lat: 32.83722, lng: 130.85472, area: "", ph: "kumamoto-airport" },
  { k: "kusasenri", names: ["草千里ヶ浜", "草千里"], q: "Kusasenri-ga-hama", lat: 32.88583, lng: 131.05278, area: "aso", ph: "kusasenri" },
  { k: "nagabuta-kaishoro", names: ["長部田海床路", "海床路"], q: "Nagabuta Seabed Road", lat: 32.69333, lng: 130.60694, area: "kumamoto", ph: "nagabuta-kaishoro" },
  { k: "kuratake-shrine", names: ["倉岳神社", "倉岳"], q: "Kuratake Shrine", lat: 32.41611, lng: 130.34694, area: "kumamoto" },
  { k: "niko-tenbosho", names: ["にこ展望所", "天草にこ展望所"], q: "Niko Viewpoint Amakusa", lat: 32.49389, lng: 130.40389, area: "kumamoto", ph: "niko-tenbosho" },
  { k: "kumamoto-city", names: ["熊本市内", "熊本2980円"], q: "Kumamoto City Center", lat: 32.80318, lng: 130.70789, area: "kumamoto", ph: "kumamoto-city" },
  { k: "takachiho-gorge", names: ["高千穂峡", "高千穂"], q: "Takachiho Gorge", lat: 32.71028, lng: 131.30056, area: "takachiho", ph: "takachiho-gorge" },
  { k: "miyazaki-airport", names: ["宮崎空港", "宮崎ブーゲンビリア空港"], q: "Miyazaki Airport", lat: 31.87722, lng: 131.44861, area: "", ph: "miyazaki-airport" },
  { k: "aoshima-shrine", names: ["青島神社"], q: "Aoshima Shrine", lat: 31.80528, lng: 131.47278, area: "miyazaki", ph: "aoshima-shrine" },
  { k: "aoshima", names: ["青島", "鬼の洗濯板"], q: "Aoshima Island Miyazaki", lat: 31.80361, lng: 131.47056, area: "miyazaki", ph: "aoshima" },
  { k: "michinoeki-phoenix", names: ["道の駅フェニックス", "フェニックス"], q: "Michi-no-Eki Phoenix", lat: 31.76750, lng: 131.47444, area: "miyazaki", ph: "michinoeki-phoenix" },
  { k: "sunmesse-nichinan", names: ["サンメッセ日南", "モアイ像"], q: "Sun Messe Nichinan", lat: 31.65222, lng: 131.46417, area: "miyazaki", ph: "sunmesse-nichinan" },
  { k: "udo-jingu", names: ["鵜戸神宮", "鵜戸さん"], q: "Udo Jingu", lat: 31.65083, lng: 131.46639, area: "miyazaki", ph: "udo-jingu" },
  { k: "toi-misaki", names: ["都井岬", "野生馬"], q: "Toi Misaki Cape Toi", lat: 31.36861, lng: 131.34111, area: "miyazaki", ph: "toi-misaki" },
  { k: "kirishima-jingu", names: ["霧島神宮"], q: "Kirishima Jingu", lat: 31.85778, lng: 130.86944, area: "kirishima", ph: "kirishima-jingu" },
  { k: "kirishima-factory-garden", names: ["焼酎の里 霧島ファクトリーガーデン", "霧島ファクトリーガーデン", "黒霧島"], q: "Kirishima Factory Garden", lat: 31.73750, lng: 131.04750, area: "kirishima", ph: "kirishima-factory-garden" },
  { k: "sengan-en", names: ["仙巌園", "磯庭園"], q: "Sengan-en", lat: 31.61778, lng: 130.57722, area: "kagoshima", ph: "sengan-en" },
  { k: "kagoshima-city", names: ["鹿児島市内", "天文館", "リッチモンドホテル鹿児島金生町"], q: "Tenmonkan Kagoshima", lat: 31.59167, lng: 130.55722, area: "kagoshima", ph: "kagoshima-city" },
  { k: "chiran-peace-museum", names: ["知覧特攻平和会館", "知覧"], q: "Chiran Peace Museum", lat: 31.37806, lng: 130.43500, area: "kagoshima", ph: "chiran-peace-museum" },
  { k: "saraku", names: ["砂むし会館砂楽", "砂楽", "指宿砂むし温泉"], q: "Ibusuki Sunamushi Onsen Saraku", lat: 31.23389, lng: 130.64306, area: "kagoshima", ph: "saraku" },
  { k: "kagoshima-airport", names: ["鹿児島空港"], q: "Kagoshima Airport", lat: 31.80333, lng: 130.71944, area: "", ph: "kagoshima-airport" },
  { k: "tanegashima-airport", names: ["種子島空港", "コスモポート種子島"], q: "Tanegashima Airport", lat: 30.60944, lng: 130.95944, area: "", ph: "tanegashima-airport" },
  { k: "jaxa-space-center", names: ["JAXA宇宙科学技術館", "種子島宇宙センター"], q: "Tanegashima Space Center JAXA", lat: 30.37528, lng: 130.95750, area: "", ph: "jaxa-space-center" },
  { k: "yakushima-airport", names: ["屋久島空港"], q: "Yakushima Airport", lat: 30.38556, lng: 130.65917, area: "", ph: "yakushima-airport" },
  { k: "jomon-sugi", names: ["縄文杉", "荒川登山口"], q: "Jomon Sugi Yakushima", lat: 30.31667, lng: 130.53194, area: "yakushima", ph: "jomon-sugi" },
  { k: "amami-airport", names: ["奄美空港"], q: "Amami Airport", lat: 28.43056, lng: 129.71250, area: "", ph: "amami-airport" },
  { k: "amami-park", names: ["奄美群島国立公園", "奄美大島"], q: "Amami Gunto National Park", lat: 28.26750, lng: 129.35500, area: "amami", ph: "amami-park" },
  { k: "naha-airport", names: ["那覇空港"], q: "Naha Airport", lat: 26.19583, lng: 127.64583, area: "", ph: "naha-airport" },
  { k: "haneda-airport", names: ["羽田空港", "東京国際空港"], q: "Haneda Airport", lat: 35.54944, lng: 139.77972, area: "", ph: "haneda-airport" }
];

/* にぎわいエリア（点線で囲う）。vibe = 通りの性格を2語で */
window.AREAS = {
  kumamoto: { name: "熊本・宇土", vibe: "城下町・海路", lat: 32.78983, lng: 130.68940, r: 15000, color: "#3D5BA9" },
  aso: { name: "阿蘇", vibe: "草原・火口", lat: 32.88417, lng: 131.05056, r: 20000, color: "#2B8C83" },
  takachiho: { name: "高千穂", vibe: "神話・渓谷", lat: 32.71186, lng: 131.30600, r: 8000, color: "#8D4E85" },
  miyazaki: { name: "宮崎・日南", vibe: "海岸・南国", lat: 31.70000, lng: 131.45000, r: 35000, color: "#D8432B" },
  kirishima: { name: "霧島・都城", vibe: "火山・焼酎", lat: 31.85000, lng: 130.90000, r: 25000, color: "#C49A3A" },
  kagoshima: { name: "鹿児島・指宿", vibe: "桜島・砂むし", lat: 31.45000, lng: 130.55000, r: 40000, color: "#9A7420" },
  yakushima: { name: "屋久島", vibe: "巨木・太古", lat: 30.34000, lng: 130.52000, r: 25000, color: "#2B8C83" },
  amami: { name: "奄美", vibe: "原生林・海", lat: 28.28000, lng: 129.36000, r: 45000, color: "#3D5BA9" }
};