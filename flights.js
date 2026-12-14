/* 特典航空券の空席・マイル データ
   navi = JALカードnavi割引（ログイン状態で確認した実数）
   standard = 標準特典での実測（参考表示）
   空席・必要マイルは確認時点のもの。更新はMuseがJAL公式で再確認して反映する。 */
window.FLIGHTS = {
  updatedAt: "2026-12-09 20:55",
  budget: 22000,
  people: 2,
  /* 日程パターン比較用データ
     legs の要素: { legId: "区間ID", pick: "推奨便名（省略可・省略時は空席あり最安便）" }
     新しい区間（legs）を追加したら、ここに新パターンを足すだけで比較カードが増える。 */
  patterns: [
    {
      id: "A",
      name: "パターンA：本命（与論2泊・那覇1泊）",
      desc: "鹿児島4泊・奄美1泊・与論2泊・那覇1泊",
      legs: [
        { legId: "hnd-koj", pick: "JL641" },
        { legId: "koj-asj" },
        { legId: "asj-ron" },
        { legId: "ron-oka-38" },
        { legId: "oka-hnd-39", pick: "JL902" }
      ]
    },
    {
      id: "B",
      name: "パターンB：与論2泊・3/8那覇泊なし帰着検討",
      desc: "鹿児島4泊・奄美1泊・与論2泊・那覇0泊（同日帰着検討）",
      legs: [
        { legId: "hnd-koj", pick: "JL641" },
        { legId: "koj-asj" },
        { legId: "asj-ron" },
        { legId: "ron-oka-38" },
        { legId: "oka-hnd" }
      ]
    },
    {
      id: "C",
      name: "パターンC：与論日帰り通過・早帰り",
      desc: "鹿児島4泊・奄美1泊・与論日帰り・那覇2泊",
      legs: [
        { legId: "hnd-koj", pick: "JL641" },
        { legId: "koj-asj" },
        { legId: "asj-ron" },
        { legId: "ron-oka" },
        { legId: "oka-hnd" }
      ]
    }
  ],
  legs: [
    {
      id: "hnd-koj", kind: "navi", status: "checked",
      date: "2027-03-01", dow: "月", from: "羽田", fromCode: "HND", to: "鹿児島", toCode: "KOJ",
      note: "navi割引の実測（2026-12-09確認）。日中の4便（JL643/645/647/649）は満席でした。",
      flights: [
        { no: "JL641", dep: "06:25", arr: "08:15", miles: 4250, cash: 580, seats: "残り8席" },
        { no: "JL651", dep: "16:25", arr: "18:20", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL653", dep: "18:25", arr: "20:20", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL655", dep: "19:30", arr: "21:25", miles: 4250, cash: 580, seats: "あり" }
      ]
    },
    {
      id: "koj-asj", kind: "navi", status: "checked",
      date: "2027-03-05", dow: "金", from: "鹿児島", fromCode: "KOJ", to: "奄美大島", toCode: "ASJ",
      note: "navi割引の実測（2026-12-09確認）。3/3も同マイルで空席あり。朝の3便とJL3735は満席でした。",
      flights: [
        { no: "JL3731", dep: "12:30", arr: "13:25", miles: 3250, cash: 0, seats: "残り9席" },
        { no: "JL3735", dep: "16:55", arr: "17:50", miles: 3250, cash: 0, seats: "あり" },
        { no: "JL3737", dep: "17:10", arr: "18:25", miles: 3250, cash: 0, seats: "あり" }
      ]
    },
    {
      id: "asj-ron", kind: "navi", status: "checked",
      date: "2027-03-06", dow: "土", from: "奄美大島", fromCode: "ASJ", to: "与論島", toCode: "RNJ",
      note: "3/6・3/7とも空席あり（2026-12-09確認）。3/5は満席で、鹿児島経由も同日は移動不可でした。1日1便のみ。",
      flights: [
        { no: "JL3861", dep: "11:15", arr: "12:00", miles: 2250, cash: 0, seats: "残り9席" }
      ]
    },
    {
      id: "ron-oka", kind: "navi", status: "checked",
      date: "2027-03-06", dow: "土", from: "与論島", fromCode: "RNJ", to: "那覇", toCode: "OKA",
      note: "navi割引の実測（2026-12-09確認）。日付は仮。JL3866（12:30発）は満席でした。",
      flights: [
        { no: "NU816", dep: "14:25", arr: "15:00", miles: 2250, cash: 240, seats: "残り9席" }
      ]
    },
    {
      id: "ron-oka-37", kind: "navi", status: "checked",
      date: "2027-03-07", dow: "日", from: "与論島", fromCode: "RNJ", to: "那覇", toCode: "OKA",
      note: "3/7は全便満席でした（2026-12-09確認）。与論の滞在は3/8発に延ばす案が本命です（下の区間）。",
      flights: [
        { no: "JL3866", dep: "12:30", arr: "13:10", miles: 2250, cash: 240, seats: "満席" },
        { no: "NU816", dep: "14:25", arr: "15:00", miles: 2250, cash: 240, seats: "満席" }
      ]
    },
    {
      id: "ron-oka-38", kind: "navi", status: "checked",
      date: "2027-03-08", dow: "月", from: "与論島", fromCode: "RNJ", to: "那覇", toCode: "OKA",
      note: "本命の日。NU816に空席あり（残り3席、2026-12-09確認）。与論に2泊できる組み立てです。",
      flights: [
        { no: "JL3866", dep: "12:30", arr: "13:10", miles: 2250, cash: 240, seats: "満席" },
        { no: "NU816", dep: "14:25", arr: "15:00", miles: 2250, cash: 240, seats: "残り3席" }
      ]
    },
    {
      id: "oka-hnd", kind: "navi", status: "checked",
      date: "2027-03-08", dow: "月", from: "那覇", fromCode: "OKA", to: "羽田", toCode: "HND",
      note: "3/8の直行便は普通席が全14便満席でした（2026-12-09確認）。空席があるのは福岡経由のみ。クラスJなら直行JL900（5,750マイル+¥820、残り8席）もありました。帰着を3/9にする案も含めて要調整。",
      flights: [
        { no: "NU50＋JL306", dep: "07:10", arr: "11:35", miles: 4750, cash: 1040, seats: "あり", via: "福岡経由" }
      ]
    },
    {
      id: "oka-hnd-39", kind: "navi", status: "checked",
      date: "2027-03-09", dow: "火", from: "那覇", fromCode: "OKA", to: "羽田", toCode: "HND",
      note: "帰着リミットの日。直行はJL902のみ空席あり（残り2席）。福岡経由も選べます（2026-12-09確認）。",
      flights: [
        { no: "JL902", dep: "10:20", arr: "12:35", miles: 4750, cash: 820, seats: "残り2席" },
        { no: "NU50＋JL308", dep: "07:10", arr: "11:35", miles: 4750, cash: 1040, seats: "残り9席", via: "福岡経由" },
        { no: "NU60＋JL388", dep: "18:20", arr: "22:25", miles: 4750, cash: 1040, seats: "残り9席", via: "福岡経由" }
      ]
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
