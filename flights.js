/* 特典航空券の空席・マイル データ
   navi = JALカードnavi割引（ログイン状態で確認した実数）
   standard = 標準特典での実測（参考表示）
   空席・必要マイルは確認時点のもの。更新はMuseがJAL公式で再確認して反映する。 */
window.FLIGHTS = {
  updatedAt: "2026-12-09 18:51",
  budget: 22000,
  people: 2,
  legs: [
    {
      id: "hnd-koj", kind: "navi", status: "unchecked",
      date: "2027-03-01", dow: "月", from: "羽田", fromCode: "HND", to: "鹿児島", toCode: "KOJ",
      note: "叩き台ルートの第1区間。navi割引の必要マイルはJALログイン後に確認します。",
      flights: []
    },
    {
      id: "koj-asj", kind: "navi", status: "unchecked",
      date: "2027-03-03", dow: "水", from: "鹿児島", fromCode: "KOJ", to: "奄美大島", toCode: "ASJ",
      note: "日付は仮（プランv4で確定）。JAC運航の離島路線。",
      flights: []
    },
    {
      id: "asj-ron", kind: "navi", status: "unchecked",
      date: "2027-03-05", dow: "金", from: "奄美大島", fromCode: "ASJ", to: "与論島", toCode: "RNJ",
      note: "日付は仮。直行便の有無を含めて確認します。",
      flights: []
    },
    {
      id: "ron-oka", kind: "navi", status: "unchecked",
      date: "2027-03-06", dow: "土", from: "与論島", fromCode: "RNJ", to: "那覇", toCode: "OKA",
      note: "日付は仮。RAC運航の離島路線。",
      flights: []
    },
    {
      id: "oka-hnd", kind: "navi", status: "unchecked",
      date: "2027-03-08", dow: "月", from: "那覇", fromCode: "OKA", to: "羽田", toCode: "HND",
      note: "帰着は3/9でも可。日付は仮。",
      flights: []
    },
    {
      id: "hnd-kmj", kind: "standard", status: "checked",
      date: "2027-03-01", dow: "月", from: "羽田", fromCode: "HND", to: "熊本", toCode: "KMJ",
      note: "標準特典での実測（2026-12-09確認）。navi割引はこれより下がります。旧プランAの入国区間。",
      flights: [
        { no: "JL623", dep: "06:30", arr: "08:20", miles: 8500, cash: 900, seats: "あり" },
        { no: "JL625", dep: "08:05", arr: "09:55", miles: 10000, cash: 900, seats: "あり" },
        { no: "JL627", dep: "10:00", arr: "11:50", miles: 14000, cash: 900, seats: "残り2席" },
        { no: "JL629", dep: "11:20", arr: "13:15", miles: 9300, cash: 900, seats: "あり" },
        { no: "JL631", dep: "12:55", arr: "14:45", miles: 8500, cash: 900, seats: "あり" },
        { no: "JL633", dep: "15:05", arr: "16:55", miles: 9300, cash: 900, seats: "あり" },
        { no: "JL637", dep: "17:35", arr: "19:30", miles: 9300, cash: 900, seats: "残り5席" },
        { no: "JL639", dep: "18:55", arr: "20:45", miles: 8900, cash: 900, seats: "あり" }
      ]
    },
    {
      id: "yak-koj", kind: "standard", status: "checked",
      date: "2027-03-08", dow: "月", from: "屋久島", fromCode: "KUM", to: "鹿児島", toCode: "KOJ",
      note: "標準特典での実測（2026-12-09確認）。JAC運航。",
      flights: [
        { no: "JL3740", dep: "10:00", arr: "10:35", miles: 14500, cash: 0, seats: "あり" },
        { no: "JL3744", dep: "11:45", arr: "12:20", miles: 14500, cash: 0, seats: "あり" },
        { no: "JL3746", dep: "13:45", arr: "14:20", miles: 14500, cash: 0, seats: "あり" },
        { no: "JL3752", dep: "16:30", arr: "17:10", miles: 14500, cash: 0, seats: "あり" },
        { no: "JL3756", dep: "19:00", arr: "19:35", miles: 8300, cash: 0, seats: "残り3席" }
      ]
    },
    {
      id: "koj-hnd", kind: "standard", status: "checked",
      date: "2027-03-09", dow: "火", from: "鹿児島", fromCode: "KOJ", to: "羽田", toCode: "HND",
      note: "標準特典での実測（2026-12-09確認）。帰着リミットの日の全便。",
      flights: [
        { no: "JL640", dep: "07:35", arr: "09:15", miles: 8500, cash: 580, seats: "あり" },
        { no: "JL642", dep: "09:00", arr: "10:35", miles: 8500, cash: 580, seats: "あり" },
        { no: "JL644", dep: "11:00", arr: "12:35", miles: 8500, cash: 580, seats: "あり" },
        { no: "JL646", dep: "12:45", arr: "14:20", miles: 8800, cash: 580, seats: "あり" },
        { no: "JL648", dep: "14:20", arr: "16:00", miles: 8800, cash: 580, seats: "あり" },
        { no: "JL650", dep: "17:00", arr: "18:45", miles: 13100, cash: 580, seats: "あり" },
        { no: "JL652", dep: "19:05", arr: "20:40", miles: 13100, cash: 580, seats: "あり" },
        { no: "JL654", dep: "21:00", arr: "22:40", miles: 8800, cash: 580, seats: "あり" }
      ]
    }
  ]
};
