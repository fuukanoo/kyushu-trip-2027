/* 初期データ（シード）。共有ストアが読めないときはこれで描画する。
   編集対象のテキストデータのみ。座標・写真は places.js の場所ライブラリで解決する。 */
window.SEED = {
  v: 1,
  trip: {
    title: "卒業旅行 九州・離島",
    start: "2027-02-27",
    end: "2027-03-08",
    people: 2
  },
  hotels: [
    {
      id: "h1",
      name: "リッチモンドホテル鹿児島金生町",
      city: "鹿児島",
      area: "天文館",
      nights: 1,
      price: 0,
      fav: true,
      memo: "鹿児島市内の宿泊候補"
    },
    {
      id: "h2",
      name: "青島フィッシャーマンズ ビーチサイド ホステル&スパ",
      city: "宮崎",
      area: "青島",
      nights: 1,
      price: 0,
      fav: false,
      memo: "青島の宿泊候補"
    }
  ],
  spots: [
    { id: "s1", name: "熊本2980円", area: "熊本", memo: "熊本市内の格安スポット" },
    { id: "s2", name: "リッチモンドホテル鹿児島金生町", area: "天文館", memo: "天文館近くの便利なホテル" },
    { id: "s3", name: "熊本空港", area: "阿蘇", memo: "熊本の空の玄関口" },
    { id: "s4", name: "長部田海床路", area: "宇土", memo: "海へと続く電柱が美しい絶景スポット" },
    { id: "s5", name: "にこ展望所", area: "天草", memo: "天草諸島を一望できる絶景の展望台" },
    { id: "s6", name: "倉岳神社", area: "天草", memo: "天草最高峰の山頂に立つ天空の神社" },
    { id: "s7", name: "那覇空港", area: "沖縄", memo: "沖縄本島の空の玄関口" },
    { id: "s8", name: "奄美群島国立公園", area: "奄美", memo: "独自の生態系と自然が広がる国立公園" },
    { id: "s9", name: "種子島空港", area: "種子島", memo: "種子島の空の玄関口" },
    { id: "s10", name: "JAXA宇宙科学技術館", area: "種子島", memo: "ロケット開発や宇宙科学の展示施設" },
    { id: "s11", name: "縄文杉", area: "屋久島", memo: "屋久島を象徴する樹齢数千年の大杉" },
    { id: "s12", name: "屋久島空港", area: "屋久島", memo: "屋久島の空の玄関口" },
    { id: "s13", name: "焼酎の里 霧島ファクトリーガーデン", area: "都城", memo: "霧島酒造が運営する焼酎テーマパーク" },
    { id: "s14", name: "草千里ヶ浜", area: "阿蘇", memo: "阿蘇山カルデラ内に広がる大草原" },
    { id: "s15", name: "高千穂峡", area: "高千穂", memo: "柱状節理の断崖と滝が美しい渓谷" },
    { id: "s16", name: "青島神社", area: "青島", memo: "青島の中央に鎮座する縁結びの神社" },
    { id: "s17", name: "青島フィッシャーマンズ ビーチサイド ホステル&スパ", area: "青島", memo: "天然温泉を備えた青島近くの宿" },
    { id: "s18", name: "青島", area: "宮崎", memo: "鬼の洗濯板と呼ばれる奇岩に囲まれた島" },
    { id: "s19", name: "道の駅フェニックス", area: "宮崎", memo: "日南海岸の太平洋を一望できる道の駅" },
    { id: "s20", name: "サンメッセ日南", area: "日南", memo: "完全復元されたモアイ像が立つ公園" },
    { id: "s21", name: "鵜戸神宮", area: "日南", memo: "太平洋を望む洞窟内に本殿がある神社" },
    { id: "s22", name: "都井岬", area: "串間", memo: "野生の御崎馬が棲息する太平洋沿岸の岬" },
    { id: "s23", name: "砂むし会館砂楽", area: "指宿", memo: "海岸で体験できる指宿名物の砂むし温泉" },
    { id: "s24", name: "知覧特攻平和会館", area: "南九州", memo: "陸軍特別攻撃隊の遺品などを展示" },
    { id: "s25", name: "霧島神宮", area: "霧島", memo: "天孫降臨伝説にまつわる歴史ある神社" },
    { id: "s26", name: "仙巌園", area: "鹿児島", memo: "桜島を借景とする薩摩藩主島津家の別邸" },
    { id: "s27", name: "宮崎空港", area: "宮崎", memo: "宮崎の空の玄関口" }
  ],
  days: [
    { id: "d0227", date: "2027-02-27", city: "鹿児島", title: "最終決定版：羽田→鹿児島", items: [{ id: "i0227", time: "", name: "羽田→鹿児島", text: "最終決定版。JL651/653/655 空席あり（4,250マイル＋580円）", move: "飛行機", fare: "" }] },
    { id: "d0228", date: "2027-02-28", city: "鹿児島・宮崎", title: "最終決定版：鹿児島 or 宮崎", items: [] },
    { id: "d0301", date: "2027-03-01", city: "鹿児島・宮崎", title: "最終決定版：鹿児島 or 宮崎", items: [] },
    { id: "d0302", date: "2027-03-02", city: "奄美", title: "最終決定版：鹿児島→奄美", items: [{ id: "i0302", time: "12:30", name: "鹿児島→奄美", text: "JL3731 12:30／JL3735／JL3737 空席あり（3,250マイル）", move: "飛行機", fare: "" }] },
    { id: "d0303", date: "2027-03-03", city: "奄美", title: "最終決定版：奄美", items: [] },
    { id: "d0304", date: "2027-03-04", city: "与論", title: "最終決定版：奄美→与論", items: [{ id: "i0304", time: "11:15", name: "奄美→与論", text: "JL3861 11:15-12:00 残り9席（2,250マイル）", move: "飛行機", fare: "" }] },
    { id: "d0305", date: "2027-03-05", city: "与論", title: "最終決定版：与論", items: [] },
    { id: "d0306", date: "2027-03-06", city: "石垣", title: "最終決定版：与論→那覇→石垣", items: [{ id: "i0306a", time: "14:25", name: "与論→那覇", text: "NU816 14:25-15:00 残り9席（2,250マイル＋240円）。JL3866は満席", move: "飛行機", fare: "" }, { id: "i0306b", time: "17:30", name: "那覇→石垣", text: "NU621 17:30発／NU625 18:15発 乗り継ぎ可（3,250マイル＋240円）。NU617 14:50発は乗り継ぎ不可", move: "飛行機", fare: "" }] },
    { id: "d0307", date: "2027-03-07", city: "石垣", title: "最終決定版：石垣", items: [] },
    { id: "d0308", date: "2027-03-08", city: "東京", title: "最終決定版：石垣→羽田（普通席は全便満席）", items: [{ id: "i0308", time: "", name: "石垣→羽田", text: "普通席は直行・那覇経由とも全便満席で不成立。クラスJのみ那覇経由6,750マイル＋1,060円・残り2席（JTA600＋JL904／JL906）", move: "飛行機", fare: "" }] }
  ],
  flights: [],
  budget: [],
  walica: "https://walica.jp/group/01M9D8DXB38NENVA4P9JCVT83Z",
  picksBy: { natsuki: {}, yudai: {} },
  finalized: {},
  memoDoc: "https://docs.google.com/document/d/1XkG9ThMOthspjUcuqMqpzL4Poj-p31V0sMnGaCODEiI/edit?usp=sharing",
  memos: [
    { id: "memo-welcome", title: "なんでもメモ", body: "気づいたこと、調べたこと、決めたことをここに。書いたら自動で保存されて、2人に共有されます。", updatedAt: 0 },
    { id: "memo-shopping", title: "買い物・お土産", body: "", updatedAt: 0 }
  ]
};