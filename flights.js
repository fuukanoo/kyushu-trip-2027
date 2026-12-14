/* 特典航空券の空席・マイル データ
   navi = JALカードnavi割引（ログイン状態で確認した実数・普通席・大人1名）
   空席・必要マイルは確認時点のもの。更新はMuseがJAL公式で再確認して反映する。
   記入ルール:
   - 時刻を照会していない便は dep / arr を空文字にする（表示は「時刻未照会」）
   - 現金分を照会していない便は cash: null（表示は「＋現金分未照会」）。現金分の記載がない区間は cash: 0
   - 残席数が分からない便は seats: "あり"。空席がない日は seats: "満席" の行を残す
   - マイル未記載の満席便は miles: null（表示は「—」）。照会済みで便設定なし・旅程表示なしの区間は status: "checked"・flights: []
   - 今回照会していない区間は status: "unchecked"（要再照会） */
window.FLIGHTS = {
  updatedAt: "2026-12-14 22:30（パターンZ全区間 予約・発券済み）",
  budget: 22000,
  people: 2,
  /* 日程パターン比較用データ
     legs の要素: { legId: "区間ID", pick: "推奨便名（省略可・省略時は空席あり最安便）" }
     新しい区間（legs）を追加したら、ここに新パターンを足すだけで比較カードが増える。 */
  patterns: [
    {
      id: "FINAL-J",
      name: "★パターンZ（最終決定版・全区間予約・発券済み）",
      desc: "2/27羽田→鹿児島／2/28・3/1鹿児島or宮崎／3/2鹿児島→奄美／3/3奄美／3/4奄美→与論／3/5与論／3/6与論→那覇→石垣／3/7石垣／3/8石垣→羽田。2026-12-14に全6予約（7レグ）発券済み（本人1名分・座席指定済み）。3/8帰路はクラスJ那覇経由（JTA600＋JL904）。普通席成立分15,250マイル＋クラスJ帰路6,750マイル＝合計22,000マイル（現金2,120円）",
      legs: [
        { legId: "hnd-koj-0227", pick: "JL651" },
        { legId: "koj-asj-0302", pick: "JL3731" },
        { legId: "asj-ron-0304", pick: "JL3861" },
        { legId: "ron-oka-0306", pick: "NU816" },
        { legId: "oka-isg-0306", pick: "NU621" },
        { legId: "isg-hnd-0308", pick: "JTA600＋JL904" }
      ]
    },
    {
      id: "FINAL-普通席",
      name: "★パターンZ（最終決定版）・普通席（3/8帰路が全便満席で不成立）",
      desc: "パターンZ（最終決定版）の日程を普通席で組んだ場合。2/27〜3/6の5区間は空席ありで成立（15,250マイル＋現金1,060円）だが、3/8石垣→羽田は普通席が直行・那覇経由とも全便満席のため、このままでは帰れない。代替案：クラスJ那覇経由（残り2席・上のカード）／3/7または3/9帰着への変更（未照会）",
      legs: [
        { legId: "hnd-koj-0227", pick: "JL651" },
        { legId: "koj-asj-0302", pick: "JL3731" },
        { legId: "asj-ron-0304", pick: "JL3861" },
        { legId: "ron-oka-0306", pick: "NU816" },
        { legId: "oka-isg-0306", pick: "NU621" },
        { legId: "isg-hnd-0308", pick: "普通席（全便満席）" }
      ]
    },
    {
      id: "A",
      name: "パターンA：屋久島入り全部入り（与論3泊・3/10帰着）",
      desc: "鹿児島2泊・屋久島1泊・奄美2泊・与論3泊・那覇1泊（3/10帰着の可否は要判断）",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-kum-0303", pick: "JL3759" },
        { legId: "kum-koj-0304", pick: "JL3740" },
        { legId: "koj-asj-0304", pick: "JL3731" },
        { legId: "asj-ron-0306" },
        { legId: "ron-oka-0309", pick: "NU816" },
        { legId: "oka-hnd-0310", pick: "JL900" }
      ]
    },
    {
      id: "B",
      name: "パターンB：屋久島なし（与論3泊・3/10帰着）",
      desc: "鹿児島4泊・奄美1泊・与論3泊・那覇1泊（3/10帰着の可否は要判断）",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-asj-0305", pick: "JL3731" },
        { legId: "asj-ron-0306" },
        { legId: "ron-oka-0309", pick: "NU816" },
        { legId: "oka-hnd-0310", pick: "JL900" }
      ]
    },
    {
      id: "C",
      name: "パターンC：後ろ倒し（与論2泊・3/10帰着）",
      desc: "鹿児島4泊・奄美1泊・与論2泊・那覇1泊（3/2出発・3/10帰着の可否は要判断）",
      legs: [
        { legId: "hnd-koj-0302", pick: "JL641" },
        { legId: "koj-asj-0306", pick: "JL3731" },
        { legId: "asj-ron-0307" },
        { legId: "ron-oka-0309", pick: "NU816" },
        { legId: "oka-hnd-0310", pick: "JL900" }
      ]
    },
    {
      id: "D",
      name: "パターンD：3/9帰着死守（与論日帰り通過・要再照会）",
      desc: "鹿児島4泊・奄美1泊・与論日帰り（12:00着→14:25発）・那覇3泊",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-asj-0305", pick: "JL3731" },
        { legId: "asj-ron-0306" },
        { legId: "ron-oka-0306", pick: "NU816" },
        { legId: "oka-hnd-0309", pick: "JL902" }
      ]
    },
    {
      id: "E",
      name: "パターンE：旧本命（3/8与論→那覇・不成立）",
      desc: "鹿児島4泊・奄美1泊・与論2泊・那覇1泊（3/8与論→那覇が空席なしになり不成立）",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-asj-0305", pick: "JL3731" },
        { legId: "asj-ron-0306" },
        { legId: "ron-oka-0308", pick: "NU816" },
        { legId: "oka-hnd-0309", pick: "JL902" }
      ]
    },
    {
      id: "F",
      name: "パターンF：3/3奄美前倒し（奄美3泊・与論3泊・3/10帰着）",
      desc: "鹿児島2泊・奄美3泊・与論3泊・那覇1泊（3/3鹿児島→奄美大島3,250マイルで空席あり。屋久島なしで奄美滞在を3泊に増やせる／3/10帰着の可否は要判断）",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-asj-0303", pick: "JL3731" },
        { legId: "asj-ron-0306" },
        { legId: "ron-oka-0309", pick: "NU816" },
        { legId: "oka-hnd-0310", pick: "JL900" }
      ]
    },
    {
      id: "G",
      name: "パターンG：3/3鹿児島→与論直行（不成立・満席）",
      desc: "鹿児島2泊のあと3/3に与論へ直行する案。直行JL3825（11:10-12:45）が満席・空席なし（経由表示なし）のため不成立（与論→那覇は3/7・3/8も満席のため最短3/9想定で参考表示）",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-ron-0303", pick: "JL3825" },
        { legId: "ron-oka-0309", pick: "NU816" },
        { legId: "oka-hnd-0310", pick: "JL900" }
      ]
    },
    {
      id: "H",
      name: "パターンH：3/3鹿児島→石垣（不成立・便設定なし）",
      desc: "鹿児島2泊のあと3/3に石垣へ飛ぶ案。3/3鹿児島→石垣は空席・便設定なし（旅程表示なし）のため不成立（以後の石垣発区間は未照会のため未設定）",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-isg-0303" }
      ]
    },
    {
      id: "I",
      name: "パターンI：3/2奄美最速前倒し（奄美4泊・与論3泊・3/10帰着）",
      desc: "鹿児島1泊・奄美4泊・与論3泊・那覇1泊（3/2鹿児島→奄美大島3,250マイルで空席あり。奄美滞在を4泊まで増やせる／3/10帰着の可否は要判断）",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-asj-0302", pick: "JL3731" },
        { legId: "asj-ron-0306" },
        { legId: "ron-oka-0309", pick: "NU816" },
        { legId: "oka-hnd-0310", pick: "JL900" }
      ]
    },
    {
      id: "J",
      name: "パターンJ：3/2鹿児島→与論直行（与論7泊・3/10帰着）",
      desc: "鹿児島1泊・与論7泊・那覇1泊（3/2直行JL3825・3,750マイルで空席あり。与論→那覇は3/7・3/8満席のため3/9那覇入り前提で、与論滞在が7泊と長くなる／3/10帰着の可否は要判断）",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-ron-0302", pick: "JL3825" },
        { legId: "ron-oka-0309", pick: "NU816" },
        { legId: "oka-hnd-0310", pick: "JL900" }
      ]
    },
    {
      id: "K",
      name: "パターンK：3/4鹿児島→与論直行（与論5泊・3/10帰着）",
      desc: "鹿児島3泊・与論5泊・那覇1泊（3/4直行JL3825・3,750マイルで空席あり。奄美を経由しない分マイルが安い／3/10帰着の可否は要判断）",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-ron-0304", pick: "JL3825" },
        { legId: "ron-oka-0309", pick: "NU816" },
        { legId: "oka-hnd-0310", pick: "JL900" }
      ]
    },
    {
      id: "L",
      name: "パターンL：3/4奄美入り・屋久島なし（奄美2泊・与論3泊・3/10帰着）",
      desc: "鹿児島3泊・奄美2泊・与論3泊・那覇1泊（3/4鹿児島→奄美大島3,250マイルで空席あり。屋久島なしで奄美2泊／3/10帰着の可否は要判断）",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-asj-0304", pick: "JL3731" },
        { legId: "asj-ron-0306" },
        { legId: "ron-oka-0309", pick: "NU816" },
        { legId: "oka-hnd-0310", pick: "JL900" }
      ]
    },
    {
      id: "M",
      name: "パターンM：3/2・3/4鹿児島→石垣（不成立・便設定なし）",
      desc: "鹿児島から石垣へ飛ぶ案。3/2・3/4とも空席・便設定なし（旅程表示なし）で、3/3も同様だったため不成立（以後の石垣発区間は未照会のため未設定）",
      legs: [
        { legId: "hnd-koj-0301", pick: "JL641" },
        { legId: "koj-isg-0302" }
      ]
    }
  ],
  legs: [
    /* ---- 羽田 → 鹿児島（4,250マイル＋580円） ---- */
    {
      id: "hnd-koj-0227", kind: "navi", status: "checked",
      date: "2027-02-27", dow: "土", from: "羽田", fromCode: "HND", to: "鹿児島", toCode: "KOJ",
      note: "2026-12-14最終決定版照会（navi割引・普通席・大人1名）。JL651・JL653・JL655に空席あり（4,250マイル＋580円）。",
      flights: [
        { no: "JL651", dep: "16:25", arr: "18:20", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL653", dep: "18:25", arr: "20:20", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL655", dep: "19:30", arr: "21:25", miles: 4250, cash: 580, seats: "あり" }
      ]
    },
    {
      id: "hnd-koj-0228", kind: "navi", status: "checked",
      date: "2027-02-28", dow: "日", from: "羽田", fromCode: "HND", to: "鹿児島", toCode: "KOJ",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL641・JL649・JL651・JL655に空席あり。JL649の時刻は未照会です。",
      flights: [
        { no: "JL641", dep: "06:25", arr: "08:15", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL649", dep: "", arr: "", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL651", dep: "16:25", arr: "18:20", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL655", dep: "19:30", arr: "21:25", miles: 4250, cash: 580, seats: "あり" }
      ]
    },
    {
      id: "hnd-koj-0301", kind: "navi", status: "checked",
      date: "2027-03-01", dow: "月", from: "羽田", fromCode: "HND", to: "鹿児島", toCode: "KOJ",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL641・JL651・JL653・JL655に空席あり。",
      flights: [
        { no: "JL641", dep: "06:25", arr: "08:15", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL651", dep: "16:25", arr: "18:20", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL653", dep: "18:25", arr: "20:20", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL655", dep: "19:30", arr: "21:25", miles: 4250, cash: 580, seats: "あり" }
      ]
    },
    {
      id: "hnd-koj-0302", kind: "navi", status: "checked",
      date: "2027-03-02", dow: "火", from: "羽田", fromCode: "HND", to: "鹿児島", toCode: "KOJ",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL641・JL649・JL651・JL653・JL655に空席あり。JL649の時刻は未照会です。",
      flights: [
        { no: "JL641", dep: "06:25", arr: "08:15", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL649", dep: "", arr: "", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL651", dep: "16:25", arr: "18:20", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL653", dep: "18:25", arr: "20:20", miles: 4250, cash: 580, seats: "あり" },
        { no: "JL655", dep: "19:30", arr: "21:25", miles: 4250, cash: 580, seats: "あり" }
      ]
    },
    /* ---- 鹿児島 → 屋久島（2,250マイル） ---- */
    {
      id: "koj-kum-0302", kind: "navi", status: "checked",
      date: "2027-03-02", dow: "火", from: "鹿児島", fromCode: "KOJ", to: "屋久島", toCode: "KUM",
      note: "2026-12-14 17:46–18:00照会（navi割引）。この日は空席なしでした。",
      flights: [
        { no: "空席なし", dep: "", arr: "", miles: 2250, cash: 0, seats: "満席" }
      ]
    },
    {
      id: "koj-kum-0303", kind: "navi", status: "checked",
      date: "2027-03-03", dow: "水", from: "鹿児島", fromCode: "KOJ", to: "屋久島", toCode: "KUM",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL3759に空席あり（残り4席）。JL3759の時刻は未照会です。",
      flights: [
        { no: "JL3759", dep: "", arr: "", miles: 2250, cash: 0, seats: "残り4席" }
      ]
    },
    {
      id: "koj-kum-0304", kind: "navi", status: "checked",
      date: "2027-03-04", dow: "木", from: "鹿児島", fromCode: "KOJ", to: "屋久島", toCode: "KUM",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL3759に空席あり（残り7席）。JL3759の時刻は未照会です。",
      flights: [
        { no: "JL3759", dep: "", arr: "", miles: 2250, cash: 0, seats: "残り7席" }
      ]
    },
    /* ---- 屋久島 → 鹿児島（2,250マイル） ---- */
    {
      id: "kum-koj-0302", kind: "navi", status: "checked",
      date: "2027-03-02", dow: "火", from: "屋久島", fromCode: "KUM", to: "鹿児島", toCode: "KOJ",
      note: "2026-12-14 17:46–18:00照会（navi割引）。この日は満席で空席なしでした。",
      flights: [
        { no: "空席なし", dep: "", arr: "", miles: 2250, cash: 0, seats: "満席" }
      ]
    },
    {
      id: "kum-koj-0303", kind: "navi", status: "checked",
      date: "2027-03-03", dow: "水", from: "屋久島", fromCode: "KUM", to: "鹿児島", toCode: "KOJ",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL3756に空席あり。",
      flights: [
        { no: "JL3756", dep: "19:00", arr: "19:35", miles: 2250, cash: 0, seats: "あり" }
      ]
    },
    {
      id: "kum-koj-0304", kind: "navi", status: "checked",
      date: "2027-03-04", dow: "木", from: "屋久島", fromCode: "KUM", to: "鹿児島", toCode: "KOJ",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL3740・JL3756（残り8席）に空席あり。",
      flights: [
        { no: "JL3740", dep: "10:00", arr: "10:35", miles: 2250, cash: 0, seats: "あり" },
        { no: "JL3756", dep: "19:00", arr: "19:35", miles: 2250, cash: 0, seats: "残り8席" }
      ]
    },
    /* ---- 鹿児島 → 奄美大島（3,250マイル） ---- */
    {
      id: "koj-asj-0302", kind: "navi", status: "checked",
      date: "2027-03-02", dow: "火", from: "鹿児島", fromCode: "KOJ", to: "奄美大島", toCode: "ASJ",
      note: "2026-12-14照会（2027-03-02／navi割引・普通席・大人1名）。JL3731・JL3735・JL3737に空席あり（3,250マイル）。午前3便（JL3721・JL3727・JL3729）は満席（時刻未照会）。",
      flights: [
        { no: "JL3721", dep: "", arr: "", miles: 3250, cash: 0, seats: "満席" },
        { no: "JL3727", dep: "", arr: "", miles: 3250, cash: 0, seats: "満席" },
        { no: "JL3729", dep: "", arr: "", miles: 3250, cash: 0, seats: "満席" },
        { no: "JL3731", dep: "12:30", arr: "13:25", miles: 3250, cash: 0, seats: "あり" },
        { no: "JL3735", dep: "16:55", arr: "17:50", miles: 3250, cash: 0, seats: "あり" },
        { no: "JL3737", dep: "17:10", arr: "18:25", miles: 3250, cash: 0, seats: "あり" }
      ]
    },
    {
      id: "koj-asj-0303", kind: "navi", status: "checked",
      date: "2027-03-03", dow: "水", from: "鹿児島", fromCode: "KOJ", to: "奄美大島", toCode: "ASJ",
      note: "2026-12-14照会（2027-03-03／navi割引・普通席・大人1名）。JL3731・JL3735・JL3737に空席あり（3,250マイル）。JL3721・JL3727・JL3729は満席（時刻未照会）。",
      flights: [
        { no: "JL3721", dep: "", arr: "", miles: 3250, cash: 0, seats: "満席" },
        { no: "JL3727", dep: "", arr: "", miles: 3250, cash: 0, seats: "満席" },
        { no: "JL3729", dep: "", arr: "", miles: 3250, cash: 0, seats: "満席" },
        { no: "JL3731", dep: "12:30", arr: "13:25", miles: 3250, cash: 0, seats: "あり" },
        { no: "JL3735", dep: "16:55", arr: "17:50", miles: 3250, cash: 0, seats: "あり" },
        { no: "JL3737", dep: "17:10", arr: "18:25", miles: 3250, cash: 0, seats: "あり" }
      ]
    },
    {
      id: "koj-asj-0304", kind: "navi", status: "checked",
      date: "2027-03-04", dow: "木", from: "鹿児島", fromCode: "KOJ", to: "奄美大島", toCode: "ASJ",
      note: "2026-12-14照会（2027-03-04／navi割引・普通席・大人1名）。JL3731・JL3735・JL3737に空席あり（3,250マイル）。午前3便（JL3721・JL3727・JL3729）は満席（時刻未照会）。",
      flights: [
        { no: "JL3721", dep: "", arr: "", miles: 3250, cash: 0, seats: "満席" },
        { no: "JL3727", dep: "", arr: "", miles: 3250, cash: 0, seats: "満席" },
        { no: "JL3729", dep: "", arr: "", miles: 3250, cash: 0, seats: "満席" },
        { no: "JL3731", dep: "12:30", arr: "13:25", miles: 3250, cash: 0, seats: "あり" },
        { no: "JL3735", dep: "16:55", arr: "17:50", miles: 3250, cash: 0, seats: "あり" },
        { no: "JL3737", dep: "17:10", arr: "18:25", miles: 3250, cash: 0, seats: "あり" }
      ]
    },
    {
      id: "koj-asj-0305", kind: "navi", status: "checked",
      date: "2027-03-05", dow: "金", from: "鹿児島", fromCode: "KOJ", to: "奄美大島", toCode: "ASJ",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL3731・JL3737に空席あり。",
      flights: [
        { no: "JL3731", dep: "12:30", arr: "13:25", miles: 3250, cash: 0, seats: "あり" },
        { no: "JL3737", dep: "17:10", arr: "18:25", miles: 3250, cash: 0, seats: "あり" }
      ]
    },
    {
      id: "koj-asj-0306", kind: "navi", status: "checked",
      date: "2027-03-06", dow: "土", from: "鹿児島", fromCode: "KOJ", to: "奄美大島", toCode: "ASJ",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL3721・JL3731・JL3737に空席あり。JL3721の時刻は未照会です。",
      flights: [
        { no: "JL3721", dep: "", arr: "", miles: 3250, cash: 0, seats: "あり" },
        { no: "JL3731", dep: "12:30", arr: "13:25", miles: 3250, cash: 0, seats: "あり" },
        { no: "JL3737", dep: "17:10", arr: "18:25", miles: 3250, cash: 0, seats: "あり" }
      ]
    },
    /* ---- 鹿児島 → 与論島（直行3,750マイル） ---- */
    {
      id: "koj-ron-0302", kind: "navi", status: "checked",
      date: "2027-03-02", dow: "火", from: "鹿児島", fromCode: "KOJ", to: "与論島", toCode: "RNJ",
      note: "2026-12-14照会（2027-03-02／navi割引・普通席・大人1名）。直行JL3825（11:10-12:45）に空席あり（3,750マイル）。",
      flights: [
        { no: "JL3825", dep: "11:10", arr: "12:45", miles: 3750, cash: 0, seats: "あり" }
      ]
    },
    {
      id: "koj-ron-0303", kind: "navi", status: "checked",
      date: "2027-03-03", dow: "水", from: "鹿児島", fromCode: "KOJ", to: "与論島", toCode: "RNJ",
      note: "2026-12-14照会（2027-03-03／navi割引・普通席・大人1名）。直行JL3825（11:10-12:45）は満席。空席なし・経由表示なし。",
      flights: [
        { no: "JL3825", dep: "11:10", arr: "12:45", miles: null, cash: null, seats: "満席" }
      ]
    },
    {
      id: "koj-ron-0304", kind: "navi", status: "checked",
      date: "2027-03-04", dow: "木", from: "鹿児島", fromCode: "KOJ", to: "与論島", toCode: "RNJ",
      note: "2026-12-14照会（2027-03-04／navi割引・普通席・大人1名）。直行JL3825（11:10-12:45）に空席あり（3,750マイル）。",
      flights: [
        { no: "JL3825", dep: "11:10", arr: "12:45", miles: 3750, cash: 0, seats: "あり" }
      ]
    },
    /* ---- 鹿児島 → 石垣 ---- */
    {
      id: "koj-isg-0302", kind: "navi", status: "checked",
      date: "2027-03-02", dow: "火", from: "鹿児島", fromCode: "KOJ", to: "石垣", toCode: "ISG",
      note: "2026-12-14照会（2027-03-02／navi割引・普通席・大人1名）。空席・便設定なし、旅程表示なし。",
      flights: []
    },
    {
      id: "koj-isg-0303", kind: "navi", status: "checked",
      date: "2027-03-03", dow: "水", from: "鹿児島", fromCode: "KOJ", to: "石垣", toCode: "ISG",
      note: "2026-12-14照会（2027-03-03／navi割引・普通席・大人1名）。空席・便設定なし、旅程表示なし。",
      flights: []
    },
    {
      id: "koj-isg-0304", kind: "navi", status: "checked",
      date: "2027-03-04", dow: "木", from: "鹿児島", fromCode: "KOJ", to: "石垣", toCode: "ISG",
      note: "2026-12-14照会（2027-03-04／navi割引・普通席・大人1名）。空席・便設定なし、旅程表示なし。",
      flights: []
    },
    /* ---- 奄美大島 → 与論島（2,250マイル・1日1便） ---- */
    {
      id: "asj-ron-0305", kind: "navi", status: "checked",
      date: "2027-03-05", dow: "金", from: "奄美大島", fromCode: "ASJ", to: "与論島", toCode: "RNJ",
      note: "2026-12-14 17:46–18:00照会（navi割引）。この日のJL3861は満席でした。",
      flights: [
        { no: "JL3861", dep: "11:15", arr: "12:00", miles: 2250, cash: 0, seats: "満席" }
      ]
    },
    {
      id: "asj-ron-0306", kind: "navi", status: "checked",
      date: "2027-03-06", dow: "土", from: "奄美大島", fromCode: "ASJ", to: "与論島", toCode: "RNJ",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL3861（11:15発）に空席あり。",
      flights: [
        { no: "JL3861", dep: "11:15", arr: "12:00", miles: 2250, cash: 0, seats: "あり" }
      ]
    },
    {
      id: "asj-ron-0307", kind: "navi", status: "checked",
      date: "2027-03-07", dow: "日", from: "奄美大島", fromCode: "ASJ", to: "与論島", toCode: "RNJ",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL3861（11:15発）に空席あり。",
      flights: [
        { no: "JL3861", dep: "11:15", arr: "12:00", miles: 2250, cash: 0, seats: "あり" }
      ]
    },
    /* ---- 与論島 → 那覇（2,250マイル＋240円） ---- */
    {
      id: "ron-oka-0306", kind: "navi", status: "checked",
      date: "2027-03-06", dow: "土", from: "与論島", fromCode: "RNJ", to: "那覇", toCode: "OKA",
      note: "2026-12-14最終決定版照会（navi割引・普通席・大人1名）。NU816 14:25-15:00が残り9席（2,250マイル＋240円）、JL3866は満席。",
      flights: [
        { no: "JL3866", dep: "12:30", arr: "13:10", miles: 2250, cash: 240, seats: "満席" },
        { no: "NU816", dep: "14:25", arr: "15:00", miles: 2250, cash: 240, seats: "残り9席" }
      ]
    },
    {
      id: "ron-oka-0307", kind: "navi", status: "checked",
      date: "2027-03-07", dow: "日", from: "与論島", fromCode: "RNJ", to: "那覇", toCode: "OKA",
      note: "2026-12-14 17:46–18:00照会（navi割引）。この日は空席なしでした。",
      flights: [
        { no: "JL3866", dep: "12:30", arr: "13:10", miles: 2250, cash: 240, seats: "満席" },
        { no: "NU816", dep: "14:25", arr: "15:00", miles: 2250, cash: 240, seats: "満席" }
      ]
    },
    {
      id: "ron-oka-0308", kind: "navi", status: "checked",
      date: "2027-03-08", dow: "月", from: "与論島", fromCode: "RNJ", to: "那覇", toCode: "OKA",
      note: "2026-12-14 17:46–18:00照会（navi割引）。この日は空席なしでした（前回12/9はNU816に空席あり）。",
      flights: [
        { no: "JL3866", dep: "12:30", arr: "13:10", miles: 2250, cash: 240, seats: "満席" },
        { no: "NU816", dep: "14:25", arr: "15:00", miles: 2250, cash: 240, seats: "満席" }
      ]
    },
    {
      id: "ron-oka-0309", kind: "navi", status: "checked",
      date: "2027-03-09", dow: "火", from: "与論島", fromCode: "RNJ", to: "那覇", toCode: "OKA",
      note: "2026-12-14 17:46–18:00照会（navi割引）。空席があるのはNU816（14:25発）のみでした。",
      flights: [
        { no: "NU816", dep: "14:25", arr: "15:00", miles: 2250, cash: 240, seats: "あり" }
      ]
    },
    {
      id: "ron-oka-0310", kind: "navi", status: "checked",
      date: "2027-03-10", dow: "水", from: "与論島", fromCode: "RNJ", to: "那覇", toCode: "OKA",
      note: "2026-12-14 17:46–18:00照会（navi割引）。空席があるのはNU816（14:25発）のみでした。",
      flights: [
        { no: "NU816", dep: "14:25", arr: "15:00", miles: 2250, cash: 240, seats: "あり" }
      ]
    },
    /* ---- 奄美大島 → 与論島 3/4（最終決定版） ---- */
    {
      id: "asj-ron-0304", kind: "navi", status: "checked",
      date: "2027-03-04", dow: "木", from: "奄美大島", fromCode: "ASJ", to: "与論島", toCode: "RNJ",
      note: "2026-12-14最終決定版照会（navi割引・普通席・大人1名）。JL3861 11:15-12:00が残り9席（2,250マイル）。",
      flights: [
        { no: "JL3861", dep: "11:15", arr: "12:00", miles: 2250, cash: 0, seats: "残り9席" }
      ]
    },
    /* ---- 那覇 → 石垣 3/6（最終決定版） ---- */
    {
      id: "oka-isg-0306", kind: "navi", status: "checked",
      date: "2027-03-06", dow: "土", from: "那覇", fromCode: "OKA", to: "石垣", toCode: "ISG",
      note: "2026-12-14最終決定版照会（navi割引・普通席・大人1名）。3,250マイル＋240円。NU621 17:30-18:30が残り9席、NU625 18:15発も可（到着時刻未照会）。どちらも与論→那覇NU816（15:00着）から乗り継ぎ可。",
      flights: [
        { no: "NU621", dep: "17:30", arr: "18:30", miles: 3250, cash: 240, seats: "残り9席" },
        { no: "NU625", dep: "", arr: "", miles: 3250, cash: 240, seats: "あり", via: "18:15発も可・到着時刻未照会" }
      ]
    },
    /* ---- 石垣 → 羽田 3/8（最終決定版・普通席全便満席） ---- */
    {
      id: "isg-hnd-0308", kind: "navi", status: "checked",
      date: "2027-03-08", dow: "月", from: "石垣", fromCode: "ISG", to: "羽田", toCode: "HND",
      note: "⚠2026-12-14最終決定版照会：普通席は直行・那覇経由とも全便満席で不成立。クラスJのみ那覇経由6,750マイル＋1,060円・残り2席（JTA600＋JL904／JTA600＋JL906、時刻未照会）。代替案の3/7・3/9帰着は未照会です。",
      flights: [
        { no: "普通席（全便満席）", dep: "", arr: "", miles: null, cash: null, seats: "満席", via: "直行・那覇経由とも" },
        { no: "JTA600＋JL904", dep: "", arr: "", miles: 6750, cash: 1060, seats: "残り2席", via: "那覇経由・クラスJ" },
        { no: "JTA600＋JL906", dep: "", arr: "", miles: 6750, cash: 1060, seats: "残り2席", via: "那覇経由・クラスJ" }
      ]
    },
    /* ---- 那覇 → 羽田（4,750マイル） ---- */
    {
      id: "oka-hnd-0308", kind: "navi", status: "checked",
      date: "2027-03-08", dow: "月", from: "那覇", fromCode: "OKA", to: "羽田", toCode: "HND",
      note: "2026-12-14 17:46–18:00照会（navi割引）。直行便は満席で、空席があるのは福岡経由のみでした。今回確認できたのはここまでで、下の便名・時刻・現金分1,040円は前回（2026-12-09）の確認値です。",
      flights: [
        { no: "NU50＋JL306", dep: "07:10", arr: "11:35", miles: 4750, cash: 1040, seats: "あり", via: "福岡経由" }
      ]
    },
    {
      id: "oka-hnd-0309", kind: "navi", status: "checked",
      date: "2027-03-09", dow: "火", from: "那覇", fromCode: "OKA", to: "羽田", toCode: "HND",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL902（10:20発）に空席あり。現金分820円は前回（2026-12-09）の確認値です。",
      flights: [
        { no: "JL902", dep: "10:20", arr: "12:35", miles: 4750, cash: 820, seats: "あり" }
      ]
    },
    {
      id: "oka-hnd-0310", kind: "navi", status: "checked",
      date: "2027-03-10", dow: "水", from: "那覇", fromCode: "OKA", to: "羽田", toCode: "HND",
      note: "2026-12-14 17:46–18:00照会（navi割引）。JL900・JL906に空席あり。2便とも時刻と現金分は未照会です。",
      flights: [
        { no: "JL900", dep: "", arr: "", miles: 4750, cash: null, seats: "あり" },
        { no: "JL906", dep: "", arr: "", miles: 4750, cash: null, seats: "あり" }
      ]
    }
  ]
};
