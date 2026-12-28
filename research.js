/* 検討候補（v1: 行きたい場所リストと評価から生成） */
window.CANDS = [
  {
    "id": "kumamoto-city",
    "cat": "spot",
    "city": "熊本",
    "name": "熊本2980円",
    "placeKey": "kumamoto-city",
    "q": "熊本2980円",
    "origins": ["list"],
    "verdict": "×",
    "verdictLine": "観光目的地ではなく今回のルートでは除外",
    "fit": ["安価に滞在費を抑えたい", "ディープな雰囲気を探訪したい"],
    "cautions": ["観光名所ではない", "明確な目的がないと楽しみづらい"],
    "time": "所要 約30分"
  },
  {
    "id": "kagoshima-city",
    "cat": "hotel",
    "city": "鹿児島",
    "name": "リッチモンドホテル鹿児島金生町",
    "placeKey": "kagoshima-city",
    "q": "リッチモンドホテル鹿児島金生町",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "繁華街や観光拠点へのアクセスが良い便利なホテル",
    "fit": ["アクセス良好な拠点確保", "夜の繁華街散策や食事を楽しみたい", "観光・ビジネス利用"],
    "cautions": ["駐車場利用時は事前確認が望ましい"],
    "time": "滞在"
  ,
 "ratings": [{"count": 3068, "score": 4.4, "src": "じゃらん"}, {"count": 5819, "score": 4.36, "src": "楽天トラベル"}],
 "voices": [{"src": "rakuten-richmond", "text": "贅沢な朝食で大変満足出来ました。"}]
},
  {
    "id": "kumamoto-airport",
    "cat": "move",
    "city": "熊本",
    "name": "熊本空港",
    "placeKey": "kumamoto-airport",
    "q": "阿蘇くまもと空港",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "阿蘇・熊本エリアへの快適な空の玄関口",
    "fit": ["熊本エリアへの迅速な移動", "レンタカーの手配・出発拠点", "お土産の購入"],
    "cautions": ["市内中心部まで移動時間がかかる"],
    "time": "所要 約45分"
  },
  {
    "id": "nagabeta",
    "cat": "spot",
    "city": "熊本",
    "name": "長部田海床路",
    "placeKey": "nagabeta",
    "q": "長部田海床路",
    "origins": ["list"],
    "verdict": "△",
    "verdictLine": "海の中に電柱が続く絶景だが満干潮のタイミング依存",
    "fit": ["SNS映えする風景を撮影したい", "ドライブ途中の立ち寄り"],
    "cautions": ["事前に潮汐表の確認が必須", "満潮・干潮時刻に合わせる必要がある"],
    "time": "所要 約30分"
  ,
 "ratings": [{"count": 83, "score": 4.2, "src": "じゃらん"}, {"count": 34, "score": 3.38, "src": "フォートラベル"}],
 "voices": [{"src": "4travel-nagabeta", "text": "海中に続く道と電柱という幻想的な光景が見れるスポットです。"}]
},
  {
    "id": "niko-tenbo",
    "cat": "spot",
    "city": "熊本",
    "name": "にこ展望所",
    "placeKey": "niko-tenbo",
    "q": "にこ展望所",
    "origins": ["list"],
    "verdict": "×",
    "verdictLine": "天草エリア奥深くに位置し移動のタイムロスが大きい",
    "fit": ["混雑を避けて静かな景色を眺めたい", "天草ドライブを楽しむ"],
    "cautions": ["移動ルートが長く時間がかかる"],
    "time": "所要 約30分"
  },
  {
    "id": "kuratake",
    "cat": "spot",
    "city": "熊本",
    "name": "倉岳神社",
    "placeKey": "kuratake",
    "q": "倉岳神社",
    "origins": ["list", "tiktok"],
    "sources": ["tk-kuratake"],
    "verdict": "×",
    "verdictLine": "天草最高峰の絶景だが山頂への移動負担が過大",
    "fit": ["天空の鳥居と海の大パノラマを撮影したい", "秘境感のある神社参拝"],
    "cautions": ["道幅が非常に狭い山道運転が必要", "往復の移動時間が長い"],
    "time": "所要 約1時間"
  ,
 "ratings": [{"count": 4, "score": 4.0, "src": "じゃらん"}, {"count": 853, "score": 4.6, "src": "Googleマップ"}],
 "voices": [{"src": "jalan-kuratake-rvw", "text": "天空だけあって雲も手を伸ばすと捕まえられそうで爽快です。360°見渡せる美しい眺望は最高でした。"}]
},
  {
    "id": "naha-airport",
    "cat": "move",
    "city": "沖縄",
    "name": "那覇空港",
    "placeKey": "naha-airport",
    "q": "那覇空港",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "九州離島への乗り継ぎや経由拠点",
    "fit": ["離島フライトへの乗り継ぎ", "空港内での買い物やグルメ"],
    "cautions": ["混雑しやすいため乗り継ぎ時間に余裕が必要"],
    "time": "所要 約1時間"
  },
  {
    "id": "amami-park",
    "cat": "spot",
    "city": "奄美",
    "name": "奄美群島国立公園",
    "placeKey": "amami-park",
    "q": "奄美群島国立公園",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "太古の自然と独自の生態系が残る世界自然遺産",
    "fit": ["雄大なネイチャーツアー体験", "写真撮影やハイキング", "豊かな生態系観察"],
    "cautions": ["エリアが広大なため移動手段の確保が必要"],
    "time": "所要 約3時間"
  ,
 "ratings": [{"count": 181, "score": 4.0, "src": "じゃらん"}],
 "voices": [{"src": "jalan-amami-park-rvw", "text": "「奄美の郷」「田中一村記念美術館」と、館内は見どころがたくさんで、3時間くらいあっという間でした"}]
},
  {
    "id": "tanegashima-airport",
    "cat": "move",
    "city": "種子島",
    "name": "種子島空港",
    "placeKey": "tanegashima-airport",
    "q": "種子島空港",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "種子島観光の空路アクセス拠点",
    "fit": ["種子島への最短移動", "島内レンタカーの拠点"],
    "cautions": ["発着便数が限定されているため運行便の確認が必要"],
    "time": "所要 約30分"
  },
  {
    "id": "jaxa",
    "cat": "spot",
    "city": "種子島",
    "name": "JAXA宇宙科学技術館",
    "placeKey": "jaxa",
    "q": "JAXA 種子島宇宙センター 宇宙科学技術館",
    "origins": ["list"],
    "verdict": "△",
    "verdictLine": "日本の宇宙開発のスケールを体験できるが離島移動の負担あり",
    "fit": ["宇宙開発や科学技術への興味関心", "大型ロケット実物大模型の見学"],
    "cautions": ["天候による船・航空便の欠航リスク", "島内移動の手段確保が必要"],
    "time": "所要 約2時間"
  ,
 "ratings": [{"count": 7, "score": 4.8, "src": "じゃらん"}, {"count": 1243, "score": 4.5, "src": "Googleマップ"}],
 "voices": [{"src": "jalan-jaxa-rvw", "text": "施設案内ツアーに予約して参加しました。普段入れないロケット展示の場所も見学できるのでオススメです。"}]
},
  {
    "id": "jomon-sugi",
    "cat": "spot",
    "city": "屋久島",
    "name": "縄文杉",
    "placeKey": "jomon-sugi",
    "q": "縄文杉",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "樹齢数千年を誇る屋久島象徴の神木",
    "fit": ["本格的なトレッキング体験", "神秘的な原生林と生命力を感じる"],
    "cautions": ["早朝出発と往復10時間以上の長距離歩行が必要", "十分な登山装備と体力が必須"],
    "time": "所要 約10時間"
  ,
 "ratings": [{"count": 380, "score": 4.4, "src": "じゃらん"}],
 "voices": [{"src": "jalan-jomon-rvw", "text": "視界も良く幻想的な景色を見ることが出来ました。他のツァーの方達も、皆んな笑顔になっていました。達成感120%でした"}]
},
  {
    "id": "yakushima-airport",
    "cat": "move",
    "city": "屋久島",
    "name": "屋久島空港",
    "placeKey": "yakushima-airport",
    "q": "屋久島空港",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "世界遺産の島への空路アクセス拠点",
    "fit": ["屋久島への迅速な移動", "登山・観光の起点"],
    "cautions": ["気象条件による引き返しや欠航が発生しやすい"],
    "time": "所要 約30分"
  },
  {
    "id": "kirishima-factory",
    "cat": "spot",
    "city": "宮崎",
    "name": "焼酎の里 霧島ファクトリーガーデン",
    "placeKey": "kirishima-factory",
    "q": "焼酎の里 霧島ファクトリーガーデン",
    "origins": ["list"],
    "verdict": "△",
    "verdictLine": "施設や食事が充実しているがドライバーは試飲不可",
    "fit": ["焼酎の醸造工程や文化に触れたい", "敷地内での食事・お土産購入"],
    "cautions": ["運転手は酒類の試飲不可", "試飲メインの場合は公共交通やタクシーが必要"],
    "time": "所要 約1.5時間"
  ,
 "ratings": [{"count": 85, "score": 4.2, "src": "じゃらん"}],
 "voices": [{"src": "jalan-kirishima-factory-rvw", "text": "焼酎のできる過程を学び、芋の試食や焼酎の試飲もできてお酒好きにはたまらない場所だと思います。"}]
},
  {
    "id": "kusasenri",
    "cat": "spot",
    "city": "熊本",
    "name": "草千里ヶ浜",
    "placeKey": "kusasenri",
    "q": "草千里ヶ浜",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "阿蘇山を背景に大草原が広がる代表的景勝地",
    "fit": ["大自然のパノラマ絶景を楽しみたい", "散策や乗馬体験", "ドライブの途中寄り道"],
    "cautions": ["火山ガス規制や濃霧により視界が制限される場合がある"],
    "time": "所要 約1.5時間"
  ,
 "ratings": [{"count": 612, "score": 4.2, "src": "じゃらん"}],
 "voices": [{"src": "jalan-kusasenri-rvw", "text": "阿蘇山の噴火口と草千里ヶ浜を一緒に見れて、草原が綺麗で絶景でした"}]
},
  {
    "id": "takachiho",
    "cat": "spot",
    "city": "宮崎",
    "name": "高千穂峡",
    "placeKey": "takachiho",
    "q": "高千穂峡",
    "origins": ["list", "tiktok"],
    "sources": ["tk-takachiho-1", "tk-takachiho-2", "tk-takachiho-3"],
    "verdict": "○",
    "verdictLine": "柱状節理の断崖と真名井の滝が美しい神話の渓谷",
    "fit": ["貸しボートからの絶景鑑賞", "神話と神秘的な雰囲気に浸りたい", "遊歩道散策"],
    "cautions": ["ボートは事前予約が必要", "周辺駐車場の混雑に注意", "ボートは1隻4,000〜5,000円（30分・3人まで）。当日受付で混雑時は待ち時間あり"],
    "time": "所要 約2時間"
  ,
 "ratings": [{"count": 1653, "score": 4.4, "src": "じゃらん"}],
 "voices": [{"src": "jalan-takachiho-rvw", "text": "ボートの漕ぎ方も乗る際に説明して下さり思った以上スムーズにボートで進む事ができました"}]
},
  {
    "id": "aoshima-jinja",
    "cat": "spot",
    "city": "宮崎",
    "name": "青島神社",
    "placeKey": "aoshima-jinja",
    "q": "青島神社",
    "origins": ["list", "tiktok"],
    "sources": ["tk-aoshima-jinja"],
    "verdict": "○",
    "verdictLine": "波状岩「鬼の洗濯板」に囲まれた南国情趣漂う神社",
    "fit": ["縁結び・和合の祈願", "南国風情あふれる境内散策", "奇岩の景観鑑賞"],
    "cautions": ["砂浜や石畳を歩くため歩きやすい靴が推奨される"],
    "time": "所要 約1時間"
  ,
 "ratings": [{"count": 973, "score": 4.3, "src": "じゃらん"}],
 "voices": [{"src": "jalan-aoshima-jinja-rvw", "text": "巨人の選手達が春季キャンプ中に必勝祈願に訪れることでも有名な神社です"}]
},
  {
    "id": "aoshima-hostel",
    "cat": "hotel",
    "city": "宮崎",
    "name": "青島フィッシャーマンズ ビーチサイド ホステル&スパ",
    "placeKey": "aoshima-hostel",
    "q": "青島フィッシャーマンズ ビーチサイド ホステル&スパ",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "天然温泉と海鮮料理が魅力のアクティブな旅向け宿",
    "fit": ["宿泊費用を抑えたい", "温泉施設と食事を近場で済ませたい", "青島海岸へのアクセス重視"],
    "cautions": ["ドミトリータイプと個室タイプがあるため部屋種別の確認が必要"],
    "time": "滞在"
  ,
 "ratings": [{"count": 449, "score": 4.2, "src": "じゃらん"}],
 "voices": [{"src": "jalan-aoshima-hostel", "text": "海が見えてきれいな部屋でした。お風呂がツルツルでとても気持ち良かったです。3回入りました。"}]
},
  {
    "id": "aoshima",
    "cat": "spot",
    "city": "宮崎",
    "name": "青島",
    "placeKey": "aoshima",
    "q": "青島",
    "origins": ["list", "tiktok"],
    "sources": ["tk-oni"],
    "verdict": "○",
    "verdictLine": "亜熱帯植物と波状岩で覆われた南国の島",
    "fit": ["海辺の散策とリゾート気分を味わう", "特有の地質や植物の観察"],
    "cautions": ["日差しを遮る場所が少ないため日よけ対策が必要"],
    "time": "所要 約1.5時間"
  ,
 "ratings": [{"count": 1410, "score": 4.3, "src": "じゃらん"}],
 "voices": [{"src": "jalan-aoshima-rvw", "text": "海に浮かぶ美しい島「青島」を神様が選んでお住まいになったんだと実感できる場所でした"}]
},
  {
    "id": "phoenix",
    "cat": "spot",
    "city": "宮崎",
    "name": "道の駅フェニックス",
    "placeKey": "phoenix",
    "q": "道の駅フェニックス",
    "origins": ["list"],
    "verdict": "△",
    "verdictLine": "太平洋を見下ろす好立地だがドライブの立ち寄り向き",
    "fit": ["日南海岸のドライブ休憩", "展望デッキからの景色とソフトクリーム"],
    "cautions": ["休日や昼前後は駐車場が混雑しやすい"],
    "time": "所要 約30分"
  ,
 "ratings": [{"count": 724, "score": 4.0, "src": "じゃらん"}],
 "voices": [{"src": "jalan-phoenix-rvw", "text": "景色絶景、お土産あり、ご当地アイスあり アイスを食べながら絶景見て写真撮ったり出来ていいよ^_^"}]
},
  {
    "id": "sunmesse",
    "cat": "spot",
    "city": "宮崎",
    "name": "サンメッセ日南",
    "placeKey": "sunmesse",
    "q": "サンメッセ日南",
    "origins": ["list"],
    "verdict": "△",
    "verdictLine": "太平洋を背景に立つモアイ像が有名だが傾斜地の移動あり",
    "fit": ["モアイ像との写真撮影", "青い海を見下ろす景観を楽しむ"],
    "cautions": ["入園料が必要", "園内は坂道や階段が多いため散策時の足元に留意"],
    "time": "所要 約1.5時間"
  ,
 "ratings": [{"count": 902, "score": 4.0, "src": "じゃらん"}],
 "voices": [{"src": "jalan-sunmesse-rvw", "text": "ずっと行ってみたかったサンメッセ日南にやっと行けました！海と空とモアイのコラボレーションが最高でした！"}]
},
  {
    "id": "udo-jingu",
    "cat": "spot",
    "city": "宮崎",
    "name": "鵜戸神宮",
    "placeKey": "udo-jingu",
    "q": "鵜戸神宮",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "太平洋に面した岩洞の中に本殿が立つ稀有な神社",
    "fit": ["「運玉」投げの祈願体験", "絶壁と荒波のダイナミックな景観", "縁結び・安産祈願"],
    "cautions": ["参道に長い石段の昇り降りがあるため注意が必要"],
    "time": "所要 約1.5時間"
  ,
 "ratings": [{"count": 1955, "score": 4.4, "src": "じゃらん"}],
 "voices": [{"src": "jalan-udo-rvw", "text": "青い空に青い海。そこに映える赤い鳥居や建物がとても美しかったです"}]
},
  {
    "id": "toimisaki",
    "cat": "spot",
    "city": "宮崎",
    "name": "都井岬",
    "placeKey": "toimisaki",
    "q": "都井岬",
    "origins": ["list"],
    "verdict": "△",
    "verdictLine": "野生の御崎馬が暮らす絶景の岬だがアクセス移動が長い",
    "fit": ["自然の中で暮らす野生馬の観察", "岬からの圧倒的な太平洋の眺望"],
    "cautions": ["宮崎中心部からの移動距離が長い", "馬の背後に近づかないなど安全上の注意が必要"],
    "time": "所要 約1.5時間"
  ,
 "ratings": [{"count": 558, "score": 4.2, "src": "じゃらん"}],
 "voices": [{"src": "jalan-toimisaki-rvw", "text": "野生の馬があんなにのびのびといて良かったです"}]
},
  {
    "id": "saraku",
    "cat": "spot",
    "city": "鹿児島",
    "name": "砂むし会館砂楽",
    "placeKey": "saraku",
    "q": "砂むし会館砂楽",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "海岸で温かい波音を聞きながら体験する指宿名物の砂むし温泉",
    "fit": ["指宿ならではの砂むし体感", "波音を聴きながらのデトックス・リフレッシュ"],
    "cautions": ["満潮時や悪天候時は全天候型砂むし場への案内となる"],
    "time": "所要 約1.5時間"
  ,
 "ratings": [{"count": 1493, "score": 4.3, "src": "じゃらん"}],
 "voices": [{"src": "jalan-saraku-rvw", "text": "すぐに汗が出てきて、体全体がぽかぽかして砂の重さが運転の疲れをほぐしてくれて、十分満喫できました"}]
},
  {
    "id": "chiran",
    "cat": "spot",
    "city": "鹿児島",
    "name": "知覧特攻平和会館",
    "placeKey": "chiran",
    "q": "知覧特攻平和会館",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "太平洋戦争末期の特攻隊の歴史と生命の尊さを伝える施設",
    "fit": ["歴史的資料や遺書を通じた平和学習", "じっくりと時間をかけた鑑賞"],
    "cautions": ["精神的に深い重みを持つ展示内容のため静かな見学が推奨される"],
    "time": "所要 約2時間"
  ,
 "ratings": [{"count": 411, "score": 3.9, "src": "じゃらん"}],
 "voices": [{"src": "jalan-chiran-rvw", "text": "知覧特攻会館を訪ねた後だったので、ひっそりと静かで心落ち着く事ができた"}]
},
  {
    "id": "kirishima-jingu",
    "cat": "spot",
    "city": "鹿児島",
    "name": "霧島神宮",
    "placeKey": "kirishima-jingu",
    "q": "霧島神宮",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "深い森に包まれた絢爛豪華な国宝社殿",
    "fit": ["格調高い建築と国宝社殿の参拝", "森の静寂の中でのパワースポット巡り"],
    "cautions": ["行楽シーズンは周辺道路および駐車場が混雑する"],
    "time": "所要 約1時間"
  ,
 "ratings": [{"count": 1952, "score": 4.3, "src": "じゃらん"}],
 "voices": [{"src": "jalan-kirishima-rvw", "text": "駐車場や売店トイレの場所からほんの少し境内に近付くと本当に心が洗われる感じの素晴らしい神社です"}]
},
  {
    "id": "senganen",
    "cat": "spot",
    "city": "鹿児島",
    "name": "仙巌園",
    "placeKey": "senganen",
    "q": "仙巌園",
    "origins": ["list", "tiktok"],
    "sources": ["tk-senganen-1", "tk-senganen-2", "tk-senganen-3"],
    "verdict": "○",
    "verdictLine": "桜島と錦江湾を借景とする島津家別邸の雄大な大名庭園",
    "fit": ["桜島を望むスケールの大きな景観", "薩摩藩の歴史や伝統工芸の鑑賞", "名物名産品の食体験"],
    "cautions": ["敷地が広大で散策経路が長いため歩きやすい靴が必要"],
    "time": "所要 約2時間"
  ,
 "ratings": [{"count": 1314, "score": 4.3, "src": "じゃらん"}],
 "voices": [{"src": "jalan-senganen-rvw", "text": "桜島の景色と庭園が織りなすコンビネーションは抜群で偽りなしに涙が出てきました"}]
},
  {
    "id": "miyazaki-airport",
    "cat": "move",
    "city": "宮崎",
    "name": "宮崎空港",
    "placeKey": "miyazaki-airport",
    "q": "宮崎ブーゲンビリア空港",
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "市街地・周辺観光地への移動に優れた利便性の高い空港",
    "fit": ["宮崎エリアへの迅速な着発", "空港内での名物料理や特産品購入"],
    "cautions": ["混雑時間帯は駐車場や搭乗手続きに時間を要する"],
    "time": "所要 約45分"
  ,
 "ratings": [{"count": 328, "score": 4.04, "src": "フォートラベル"}, {"count": 3451, "score": 4.1, "src": "Googleマップ"}],
 "voices": [{"src": "4travel-miyazaki-airport", "text": "小じんまりとしたローカル空港ゆえに迷わない！"}]
},
  {
    "id": "ogura",
    "cat": "food",
    "city": "宮崎",
    "name": "味のおぐら",
    "q": "味のおぐら チキン南蛮",
    "lat": 31.911,
    "lng": 131.421,
    "origins": [
      "tiktok",
      "classic"
    ],
    "verdict": "◎",
    "verdictLine": "チキン南蛮の元祖。本場の味は宮崎で押さえたい",
    "fit": [
      "チキン南蛮の元祖を食べたい",
      "宮崎市内の昼の定番"
    ],
    "cautions": [
      "人気店で昼は行列",
      "店舗が複数あるので行き先の確認を"
    ],
    "time": "所要 約1時間",
    "sources": [
      "tk-ogura-1",
      "tk-ogura-2"
    ],
    "photo": "ogura"
  ,
 "ratings": [{"count": 2320, "score": 3.51, "src": "食べログ"}],
 "voices": [{"src": "tabelog-ogura-rvw", "text": "「これが本当のチキン南蛮か！」と感動するほど、これまで食べたことのない最高に美味しい一皿でした"}]
},
  {
    "id": "karamen",
    "cat": "food",
    "city": "宮崎",
    "name": "辛麺屋 桝元",
    "q": "桝元 辛麺 宮崎",
    "lat": 31.916,
    "lng": 131.431,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "宮崎発祥の辛麺。夜の締めにちょうどいい",
    "fit": [
      "辛いもの好き",
      "ニシタチの夜の締め"
    ],
    "cautions": [
      "全国展開もあるチェーン",
      "辛さ選びで満足度が変わる"
    ],
    "time": "所要 約45分",
    "sources": [
      "tk-karamen"
    ],
    "photo": "karamen"
  ,
 "ratings": [{"count": 255, "score": 3.16, "src": "食べログ"}]
},
  {
    "id": "jidori-sumibi",
    "cat": "food",
    "city": "宮崎",
    "name": "名前のない炭火焼",
    "q": "名前のない炭火焼 宮崎 地鶏",
    "lat": 31.913,
    "lng": 131.424,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "宮崎の地鶏炭火焼。男2人でつまむのに最適",
    "fit": [
      "地鶏の炭火焼を食べたい",
      "夜の繁華街で飲みたい"
    ],
    "cautions": [
      "店名どおり看板が目立たない可能性",
      "営業時間の事前確認を"
    ],
    "time": "所要 約1.5時間",
    "sources": [
      "tk-jidori"
    ],
    "photo": "jidori"
  },
  {
    "id": "sogen",
    "cat": "food",
    "city": "宮崎",
    "name": "炭火串処 そうげん",
    "q": "炭火串処 そうげん 宮崎",
    "lat": 31.914,
    "lng": 131.426,
    "origins": [
      "tiktok"
    ],
    "verdict": "△",
    "verdictLine": "宮崎牛イチボ炙りが名物。情報は少なめ",
    "fit": [
      "宮崎牛を少しだけ味わいたい",
      "串と酒の夜"
    ],
    "cautions": [
      "TikTokでの言及は1件のみ",
      "価格帯は未確認"
    ],
    "time": "所要 約1.5時間",
    "sources": [
      "tk-sogen"
    ],
    "photo": "yakitori"
  ,
 "ratings": [{"count": 103, "score": 3.52, "src": "食べログ"}, {"count": 19, "score": 4.01, "src": "Yahoo!マップ"}],
 "voices": [{"src": "tabelog-sogen-rvw", "text": "焼鳥最高です。是非レバーを食べてみて下さい。"}]
},
  {
    "id": "naokichan",
    "cat": "food",
    "city": "延岡",
    "name": "直ちゃん",
    "q": "直ちゃん 延岡 鶏のたたき",
    "lat": 32.582,
    "lng": 131.665,
    "origins": [
      "tiktok"
    ],
    "verdict": "△",
    "verdictLine": "鶏のたたきの行列店。ただし延岡はルートから遠い",
    "fit": [
      "鶏のたたきを極めたい",
      "限定セット狙い"
    ],
    "cautions": [
      "延岡は宮崎市内から片道約1.5時間",
      "限定60セットは開店1時間で完売とも"
    ],
    "time": "所要 約1時間",
    "sources": [
      "tk-naokichan"
    ],
    "photo": "nobeoka"
  ,
 "ratings": [{"count": 953, "score": 3.72, "src": "食べログ"}],
 "voices": [{"src": "tabelog-naokichan", "text": "元祖チキン南蛮のお店という事でぜひ立寄りして食べようと思い、延岡へ立寄りました。"}]
},
  {
    "id": "komurasaki",
    "cat": "food",
    "city": "鹿児島",
    "name": "こむらさき 天文館店",
    "q": "こむらさき 天文館 鹿児島ラーメン",
    "lat": 31.59,
    "lng": 130.555,
    "origins": [
      "tiktok",
      "classic"
    ],
    "verdict": "◎",
    "verdictLine": "鹿児島ラーメンの老舗。天文館の夜の締めに",
    "fit": [
      "鹿児島ラーメンを食べたい",
      "天文館に泊まる夜"
    ],
    "cautions": [
      "人気店で並ぶことがある"
    ],
    "time": "所要 約45分",
    "sources": [
      "tk-komurasaki"
    ],
    "photo": "komurasaki-ramen"
  ,
 "ratings": [{"count": 714, "score": 3.56, "src": "食べログ"}],
 "voices": [{"src": "tabelog-komurasaki-rvw", "text": "透き通ったスープは豚骨ベースながら重たさがなく、あっさりとした優しい味わい"}]
},
  {
    "id": "seraku",
    "cat": "food",
    "city": "鹿児島",
    "name": "世楽（天文館）",
    "q": "世楽 鹿児島 黒豚 しゃぶしゃぶ",
    "lat": 31.589,
    "lng": 130.556,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "黒豚の知覧茶しゃぶしゃぶ。鹿児島らしい夜ごはん",
    "fit": [
      "黒豚をしっかり食べたい",
      "少し良い夜ごはん"
    ],
    "cautions": [
      "しゃぶしゃぶは単価が上がりやすい"
    ],
    "time": "所要 約2時間",
    "sources": [
      "tk-seraku"
    ],
    "photo": "kurobuta-shabu"
  ,
 "ratings": [{"count": 18, "score": 3.17, "src": "食べログ"}, {"count": 10, "score": 4.4, "src": "ホットペッパーグルメ"}, {"count": 52, "score": 4.5, "src": "Googleマップ"}],
 "voices": [{"src": "hotpepper-seraku-rvw", "text": "接客から食事まで本当に良かったです！"}]
},
  {
    "id": "kura-ramen",
    "cat": "food",
    "city": "霧島",
    "name": "黒豚ラーメン 蔵",
    "q": "黒豚ラーメン 蔵 霧島",
    "lat": 31.989,
    "lng": 130.763,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "霧島の黒豚ラーメン。霧島神宮参拝とセットで",
    "fit": [
      "霧島での昼ごはん",
      "黒豚づくしにしたい"
    ],
    "cautions": [
      "霧島エリアの営業時間確認を"
    ],
    "time": "所要 約45分",
    "sources": [
      "tk-kura"
    ],
    "photo": "kirishima-ramen"
  ,
 "ratings": [{"count": 30, "score": 3.53, "src": "Yahoo!マップ"}, {"count": 323, "score": 3.5, "src": "Googleマップ"}],
 "voices": [{"src": "yahoo-kura-ramen", "text": "黒豚という看板に期待して、チャーシューに救われた一杯"}]
},
  {
    "id": "dondon",
    "cat": "food",
    "city": "日置",
    "name": "どんどんラーメン",
    "q": "どんどんラーメン 伊集院",
    "lat": 31.632,
    "lng": 130.404,
    "origins": [
      "tiktok"
    ],
    "verdict": "△",
    "verdictLine": "チャーシューめん900円のコスパ店。伊集院は寄り道になる",
    "fit": [
      "安くて多いラーメン",
      "鹿児島ラーメンの食べ比べ"
    ],
    "cautions": [
      "日置市伊集院はルートから少し外れる"
    ],
    "time": "所要 約45分",
    "costs": [
      {
        "label": "チャーシューめん",
        "jpy": 900
      }
    ],
    "sources": [
      "tk-dondon"
    ],
    "photo": "ijuuin-ramen"
  ,
 "ratings": [{"count": 8, "score": 3.03, "src": "Yahoo!マップ"}],
 "voices": [{"src": "yahoo-dondon", "text": "ドライブイン的なラーメン屋さんのいで立ち。行かない選択は無い。"}]
},
  {
    "id": "kokoro-amami",
    "cat": "food",
    "city": "奄美",
    "name": "島料理 こころ",
    "q": "島料理 こころ 奄美 鶏飯",
    "lat": 28.377,
    "lng": 129.494,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "鶏飯御膳1,300円。奄美空港の近くで島料理入門",
    "fit": [
      "奄美着いてすぐ島料理",
      "鶏飯を食べたい"
    ],
    "cautions": [
      "空港近くの立地。市街地からは距離あり"
    ],
    "time": "所要 約1時間",
    "costs": [
      {
        "label": "鶏飯御膳",
        "jpy": 1300
      }
    ],
    "sources": [
      "tk-kokoro"
    ],
    "photo": "amami-food"
  ,
 "ratings": [{"count": 96, "score": 4.6, "src": "Googleマップ"}, {"count": 10, "score": 3.37, "src": "Yahoo!マップ"}],
 "voices": [{"src": "yahoo-kokoro-amami", "text": "奄美大島に着いて、一軒目のお店でお邪魔しました。鶏飯屋さんで、お出汁がとても美味しくて"}]
},
  {
    "id": "minatoya",
    "cat": "food",
    "city": "奄美",
    "name": "元祖鶏飯 みなとや",
    "q": "みなとや 鶏飯 奄美",
    "lat": 28.284,
    "lng": 129.362,
    "origins": [
      "tiktok",
      "classic"
    ],
    "verdict": "◎",
    "verdictLine": "鶏飯の元祖とされる店。奄美の昼の本命",
    "fit": [
      "鶏飯の元祖を食べたい",
      "名瀬での昼ごはん"
    ],
    "cautions": [
      "人気店で売り切れ注意"
    ],
    "time": "所要 約1時間",
    "sources": [
      "tk-minatoya"
    ],
    "photo": "keihan"
  ,
 "ratings": [{"count": 46, "score": 4.2, "src": "Yahoo!マップ"}, {"count": 42, "score": 3.39, "src": "フォートラベル"}],
 "voices": [{"src": "4travel-minatoya", "text": "コクのある濃い目のスープをかけていただく鶏飯は、もちろん美味しかったですが、鶏皮炙りがとっても美味しかったです"}]
},
  {
    "id": "ayamaru",
    "cat": "spot",
    "city": "奄美",
    "name": "あやまる岬",
    "q": "あやまる岬 奄美",
    "lat": 28.481,
    "lng": 129.714,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "奄美北部の絶景岬。空港からのドライブで寄れる",
    "fit": [
      "奄美の海を一望したい",
      "ドライブの寄り道"
    ],
    "cautions": [
      "天候で印象が大きく変わる"
    ],
    "time": "所要 約40分",
    "sources": [
      "tk-ayamaru"
    ],
    "photo": "ayamaru"
  ,
 "ratings": [{"count": 391, "score": 4.2, "src": "じゃらん"}],
 "voices": [{"src": "jalan-ayamaru-rank", "text": "素晴らしい景色で 感動しました。 心が洗われました。 親にも見せたいので また行きたいです"}]
},
  {
    "id": "yurigahama",
    "cat": "spot",
    "city": "与論",
    "name": "百合ヶ浜",
    "q": "百合ヶ浜 与論島",
    "lat": 27.035,
    "lng": 128.425,
    "origins": [
      "tiktok",
      "classic"
    ],
    "verdict": "◎",
    "verdictLine": "干潮だけ現れる幻の浜。与論のハイライト",
    "fit": [
      "一生に一度の絶景",
      "与論で一番の写真"
    ],
    "cautions": [
      "現れる日・時間は干潮しだい",
      "ツアー予約が前提"
    ],
    "time": "所要 約2時間",
    "sources": ["tk-yuri-1", "tk-yuri-2", "tk-yoron", "tk-yuri-snorkel", "tk-yuri-3"],
    "photo": "yurigahama"
  ,
 "ratings": [{"count": 123, "score": 4.6, "src": "じゃらん"}],
 "voices": [{"src": "jalan-yurigahama-rvw", "text": "今までで一番のパウダービーチに海の透明度"}]
},
  {
    "id": "kokusai-dori",
    "cat": "spot",
    "city": "那覇",
    "name": "国際通り",
    "q": "国際通り 那覇",
    "lat": 26.215,
    "lng": 127.684,
    "origins": [
      "tiktok",
      "classic"
    ],
    "verdict": "○",
    "verdictLine": "那覇の夜はここ。食べ歩きと土産を一気に",
    "fit": [
      "那覇の夜の過ごし方",
      "土産集め"
    ],
    "cautions": [
      "観光地価格の店も混じる"
    ],
    "time": "所要 約2時間",
    "sources": [
      "tk-kokusai-1",
      "tk-kokusai-2",
      "tk-kokusai-3"
    ],
    "photo": "kokusai-dori"
  ,
 "ratings": [{"count": 5057, "score": 4.1, "src": "じゃらん"}, {"count": 1434, "score": 4.2, "src": "Googleマップ"}],
 "voices": [{"src": "jalan-kokusai-rvw", "text": "沖縄市内の一番有名かつ大きな通りです。お土産物屋さんや、雑貨屋さん、飲食店など、ここに来れば大体のものが揃います。"}]
},
  {
    "id": "nakachaya",
    "cat": "spot",
    "city": "鹿児島",
    "name": "中茶屋公園（桜島）",
    "q": "中茶屋公園 桜島",
    "lat": 31.583,
    "lng": 130.627,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "桜島を間近に望める展望公園。仙巌園とセットで",
    "fit": [
      "桜島を近くで見たい",
      "写真スポット"
    ],
    "cautions": [
      "桜島フェリーか陸路の移動が要る"
    ],
    "time": "所要 約40分",
    "sources": ["tk-nakachaya", "tk-sakurajima-fun"],
    "photo": "sakurajima-view"
  ,
 "voices": [{"src": "4travel-nakachaya", "text": "霧島市福山町にある展望公園で、桜島の景色が一望できます。鹿児島湾と桜島の景色が美しく、晴れた日にはお勧めの絶景スポットです。"}]
},
  {
    "id": "plarail-gh",
    "cat": "hotel",
    "city": "宮崎",
    "name": "プラレールゲストハウス宮崎",
    "q": "プラレールゲストハウス宮崎",
    "lat": 31.907,
    "lng": 131.416,
    "origins": [
      "tiktok"
    ],
    "verdict": "◎",
    "verdictLine": "夕食（宮崎牛ステーキ）付き1泊5,000円と紹介された破格の宿",
    "fit": [
      "宿費を極限まで抑えたい",
      "ゲストハウスの交流も楽しみたい"
    ],
    "cautions": [
      "料金は動画時点の情報。予約前に公式で再確認を",
      "人気で埋まりやすい可能性"
    ],
    "time": "滞在",
    "costs": [
      {
        "label": "1泊・夕食付き",
        "jpy": 5000
      }
    ],
    "sources": [
      "tk-plarail"
    ],
    "photo": "miyazaki-city-night"
  ,
 "ratings": [{"count": 249, "score": 8.3, "src": "Agoda"}, {"count": 206, "score": 7.8, "src": "Expedia"}]
},
  {
    "id": "tsutaya-ryokan",
    "cat": "hotel",
    "city": "鹿児島",
    "name": "つたや旅館",
    "q": "つたや旅館 鹿児島",
    "lat": 31.56,
    "lng": 130.558,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "海辺の隠れ家的な旅館。鹿児島の夜の静かな選択肢",
    "fit": [
      "旅館の雰囲気を味わいたい",
      "海の近くの宿"
    ],
    "cautions": [
      "料金・空室は要確認"
    ],
    "time": "滞在",
    "sources": [
      "tk-tsutaya"
    ],
    "photo": "ryokan-room"
  },
  {
    "id": "kai-kirishima",
    "cat": "hotel",
    "city": "霧島",
    "name": "界 霧島",
    "q": "界 霧島 星野リゾート",
    "lat": 31.923,
    "lng": 130.763,
    "origins": [
      "tiktok"
    ],
    "verdict": "△",
    "verdictLine": "霧島の人気温泉宿。ただし高価格帯でコスパ方針とは逆",
    "fit": [
      "1泊だけ奮発したい",
      "温泉宿らしい体験"
    ],
    "cautions": [
      "星野リゾートの高価格帯",
      "今回は見送り寄り"
    ],
    "time": "滞在",
    "sources": [
      "tk-kai-1",
      "tk-kai-2"
    ],
    "photo": "kirishima-onsen"
  ,
 "ratings": [{"count": 525, "score": 4.4, "src": "じゃらん"}],
 "voices": [{"src": "jalan-kai-kirishima", "text": "特に良かった点は、部屋から噴煙が上がる桜島が見えること。宿泊した４日間、見飽きることがなかったです。"}]
},
  {
    "id": "balinokaze",
    "cat": "hotel",
    "city": "日南",
    "name": "バリの風（一棟貸し）",
    "q": "バリの風 日南 ヴィラ",
    "lat": 31.628,
    "lng": 131.376,
    "origins": [
      "tiktok"
    ],
    "verdict": "△",
    "verdictLine": "平日5万円で最大10名の一棟貸し。2人だと割高",
    "fit": [
      "大人数なら割安",
      "ヴィラ貸し切り体験"
    ],
    "cautions": [
      "2人利用では1人25,000円計算",
      "今回は人数が合わない"
    ],
    "time": "滞在",
    "costs": [
      {
        "label": "1棟（平日）",
        "jpy": 50000
      }
    ],
    "sources": [
      "tk-balinokaze"
    ],
    "photo": "nichinan-coast"
  ,
 "ratings": [{"count": 52, "score": 4.71, "src": "Airbnb"}, {"count": 55, "score": 9.2, "src": "Agoda"}]
},
  {
    "id": "areaone",
    "cat": "hotel",
    "city": "宮崎",
    "name": "ホテルエリアワン宮崎",
    "q": "ホテルエリアワン宮崎",
    "lat": 31.916,
    "lng": 131.434,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "宮崎駅前でフリードリンク付き。駅近コスパ枠",
    "fit": [
      "駅近で移動が楽",
      "宿費を抑えたい"
    ],
    "cautions": [
      "料金は日程で変動"
    ],
    "time": "滞在",
    "sources": [
      "tk-areaone"
    ],
    "photo": "miyazaki-station"
  ,
 "ratings": [{"count": 69, "score": 4.1, "src": "じゃらん"}, {"count": 1436, "score": 4.08, "src": "楽天トラベル"}],
 "voices": [{"src": "jalan-areaone", "text": "繁華街から少し離れていて周囲は静かです。離れているといっても歩いて飲みに行ける距離です。"}]
},
  {
    "id": "green-hotel-miyazaki",
    "cat": "hotel",
    "city": "宮崎",
    "name": "宮崎グリーンホテル",
    "q": "宮崎グリーンホテル",
    "lat": 31.912,
    "lng": 131.423,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "駐車代込み6,000円で泊まれたと紹介。車旅と相性が良い",
    "fit": [
      "レンタカー旅の拠点",
      "駐車場込みで安い"
    ],
    "cautions": [
      "料金は動画時点の情報"
    ],
    "time": "滞在",
    "costs": [
      {
        "label": "1泊（駐車代込み）",
        "jpy": 6000
      }
    ],
    "sources": [
      "tk-green-hotel"
    ],
    "photo": "hotel-room"
  ,
 "ratings": [{"count": 159, "score": 4.3, "src": "じゃらん"}],
 "voices": [{"src": "jalan-green-miyazaki", "text": "ただ寝るだけだと思ってとにかく安いところを探していました。そしたらすごく広いお部屋にびっくりしました！"}]
},
  {
    "id": "mango-hotel",
    "cat": "hotel",
    "city": "宮崎",
    "name": "マンゴーホテル宮崎",
    "q": "マンゴーホテル宮崎",
    "lat": 31.908,
    "lng": 131.419,
    "origins": [
      "tiktok"
    ],
    "verdict": "△",
    "verdictLine": "無人ホテルで子供向け設備が売り。男2人旅には合いにくい",
    "fit": [
      "とにかく安く泊まりたい"
    ],
    "cautions": [
      "ファミリー向けの設備が中心"
    ],
    "time": "滞在",
    "sources": [
      "tk-mango-hotel"
    ],
    "photo": "hotel-room"
  ,
 "ratings": [{"count": 183, "score": 4.13, "src": "楽天トラベル"}, {"count": 87, "score": 4.0, "src": "じゃらん"}],
 "voices": [{"src": "rakuten-mango", "text": "お部屋も清潔で一番良かったのは、靴を脱いで部屋にあがるので大変清潔だと思いました"}]
},
  {
    "id": "koko-hotel",
    "cat": "hotel",
    "city": "鹿児島",
    "name": "KOKO HOTEL 鹿児島天文館",
    "q": "KOKO HOTEL 鹿児島天文館",
    "lat": 31.59,
    "lng": 130.554,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "天文館の新しめホテル。立地は文句なし",
    "fit": [
      "天文館の夜を楽しみたい",
      "新しいホテルがいい"
    ],
    "cautions": [
      "紹介動画はPR"
    ],
    "time": "滞在",
    "sources": [
      "tk-koko"
    ],
    "photo": "tenmonkan"
  ,
 "ratings": [{"count": 705, "score": 4.1, "src": "じゃらん"}],
 "voices": [{"src": "jalan-koko", "text": "繁華街の真ん中なので食事には困らない所です"}, {"src": "jalan-koko", "text": "新しく綺麗で、立地もよいホテルで、このお値段で泊まれたので満足度です。"}]
},
  {
    "id": "art-hotel-kagoshima",
    "cat": "hotel",
    "city": "鹿児島",
    "name": "アートホテル鹿児島",
    "q": "アートホテル鹿児島",
    "lat": 31.575,
    "lng": 130.548,
    "origins": [
      "tiktok"
    ],
    "verdict": "◎",
    "verdictLine": "「バグレートかも」と話題のコスパ穴場。保存数も多い",
    "fit": [
      "安くて広い部屋",
      "桜島ビュー"
    ],
    "cautions": [
      "天文館からは少し歩く"
    ],
    "time": "滞在",
    "sources": [
      "tk-art-hotel"
    ],
    "photo": "hotel-room"
  ,
 "ratings": [{"count": 150, "score": 4.0, "src": "じゃらん"}, {"count": 3304, "score": 4.15, "src": "楽天トラベル"}],
 "voices": [{"src": "jalan-art-kagoshima", "text": "各部屋の大きな窓から何時でも見える桜島と錦江湾のロケーションは最高！"}]
},
  {
    "id": "plaza-tenmonkan",
    "cat": "hotel",
    "city": "鹿児島",
    "name": "鹿児島プラザホテル天文館",
    "q": "鹿児島プラザホテル天文館",
    "lat": 31.591,
    "lng": 130.556,
    "origins": [
      "tiktok"
    ],
    "verdict": "◎",
    "verdictLine": "立地最強で安いと評判。アイス・乳酸菌飲料が無料",
    "fit": [
      "天文館ど真ん中",
      "夜の飲食に全振りしたい"
    ],
    "cautions": [
      "人気で埋まりやすい"
    ],
    "time": "滞在",
    "sources": [
      "tk-plaza-tenmonkan"
    ],
    "photo": "tenmonkan"
  ,
 "ratings": [{"count": 3858, "score": 4.5, "src": "じゃらん"}],
 "voices": [{"src": "jalan-plaza-tenmonkan", "text": "夜カレーも嬉しく、朝食が充実していて部屋もゆっくりでき、近隣店舗も多く、非常に満足度の高いホテルです。"}]
},
  {
    "id": "kokoro-ibusuki",
    "cat": "hotel",
    "city": "指宿",
    "name": "指宿こころの宿",
    "q": "指宿こころの宿",
    "lat": 31.237,
    "lng": 130.646,
    "origins": [
      "tiktok"
    ],
    "verdict": "◎",
    "verdictLine": "素泊まり1万円以下と紹介された指宿のコスパ宿",
    "fit": [
      "指宿に泊まりたい",
      "砂むしとセット"
    ],
    "cautions": [
      "素泊まりプランの話。食事は別"
    ],
    "time": "滞在",
    "sources": [
      "tk-kokoro-ibusuki"
    ],
    "photo": "ibusuki-town"
  ,
 "ratings": [{"count": 1499, "score": 4.1, "src": "じゃらん"}],
 "voices": [{"src": "jalan-kokoro-ibusuki", "text": "食事も、料理がとても丁寧な仕事だと感じさせてくれる物ばかりで感動しました。"}]
},
  {
    "id": "ibusuki-seaside",
    "cat": "hotel",
    "city": "指宿",
    "name": "指宿シーサイドホテル",
    "q": "指宿シーサイドホテル",
    "lat": 31.245,
    "lng": 130.655,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "海沿いのホテル。砂むし温泉も近い",
    "fit": [
      "海の見える宿",
      "指宿らしい滞在"
    ],
    "cautions": [
      "紹介は公式アカウントの動画"
    ],
    "time": "滞在",
    "sources": [
      "tk-ibusuki-seaside"
    ],
    "photo": "ibusuki-town"
  ,
 "ratings": [{"count": 1025, "score": 3.8, "src": "じゃらん"}],
 "voices": [{"src": "jalan-ibusuki-seaside", "text": "部屋からみられる日の出が最高!!!"}]
},
  {
    "id": "kirishima-hotel",
    "cat": "hotel",
    "city": "霧島",
    "name": "霧島ホテル",
    "q": "霧島ホテル 硫黄谷",
    "lat": 31.982,
    "lng": 130.763,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "硫黄谷庭園大浴場が名物。霧島温泉らしい大きな宿",
    "fit": [
      "温泉らしい温泉に入りたい",
      "朝食バイキング"
    ],
    "cautions": [
      "紹介動画はPR表記あり",
      "大きな老舗ホテルで価格は中程度"
    ],
    "time": "滞在",
    "sources": [
      "tk-kirishima-hotel"
    ],
    "photo": "kirishima-onsen"
  ,
 "ratings": [{"count": 2522, "score": 4.5, "src": "じゃらん"}],
 "voices": [{"src": "jalan-kirishima-hotel", "text": "温泉は特に庭園露天風呂が硫黄の香りのする白濁の湯で最高でした"}]
},
  {
    "id": "longbeach-amami",
    "cat": "hotel",
    "city": "奄美",
    "name": "ゲストハウス奄美ロングビーチⅡ",
    "q": "奄美ロングビーチ ゲストハウス",
    "lat": 28.327,
    "lng": 129.383,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "大浜海浜公園の近く。夕陽と星空のゲストハウス",
    "fit": [
      "安く泊まりたい",
      "海の近くの宿"
    ],
    "cautions": [
      "ゲストハウス形式（相部屋の可能性）"
    ],
    "time": "滞在",
    "sources": [
      "tk-longbeach"
    ],
    "photo": "amami-beach"
  ,
 "ratings": [{"count": 28, "score": 4.75, "src": "楽天トラベル"}],
 "voices": [{"src": "rakuten-longbeach", "text": "朝食も手作りパンに手作りジャム 全て美味しく最高でした"}]
},
  {
    "id": "en-hostel",
    "cat": "hotel",
    "city": "奄美",
    "name": "en- Hostel & Café bar（奄美）",
    "q": "en- Hostel 奄美",
    "lat": 28.283,
    "lng": 129.361,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "名瀬のドミトリー。奄美で一番安く泊まれるクラス",
    "fit": [
      "宿費を最小化したい",
      "旅人と交流したい"
    ],
    "cautions": [
      "ドミトリー（相部屋）"
    ],
    "time": "滞在",
    "sources": [
      "tk-en-hostel"
    ],
    "photo": "dormitory"
  ,
 "ratings": [{"count": 308, "score": 8.4, "src": "トリバゴ"}],
 "voices": [{"src": "4travel-en", "text": "奄美の名瀬の中心地にあるホステル、カフェです。モーニングがホットサンド、ドリンクで600円でおすすめです。"}]
},
  {
    "id": "namine",
    "cat": "hotel",
    "city": "奄美",
    "name": "波音（はね）",
    "q": "波音 龍郷町 宿 奄美",
    "lat": 28.318,
    "lng": 129.352,
    "origins": [
      "tiktok"
    ],
    "verdict": "◎",
    "verdictLine": "ご飯が美味しすぎると評判の宿。手作りの朝食が名物",
    "fit": [
      "食事で宿を選びたい",
      "静かな集落の滞在"
    ],
    "cautions": [
      "龍郷町芦徳。名瀬からは車で約20分"
    ],
    "time": "滞在",
    "sources": [
      "tk-namine"
    ],
    "photo": "amami-beach"
  ,
 "ratings": [{"count": 127, "score": 9.1, "src": "Booking.com"}],
 "voices": [{"src": "rakuten-namine", "text": "まず歩いてビーチまで50mくらいです。内海で静かな海ですぐ泳げます。"}]
},
  {
    "id": "shima-hotel",
    "cat": "hotel",
    "city": "与論",
    "name": "Shima Hotel（与論）",
    "q": "Shima Hotel 与論島",
    "lat": 27.045,
    "lng": 128.415,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "与論の春を感じる宿として紹介されたホテル",
    "fit": [
      "与論でちゃんとしたホテル",
      "島内観光の拠点"
    ],
    "cautions": [
      "料金は要確認"
    ],
    "time": "滞在",
    "sources": [
      "tk-shima-hotel"
    ],
    "photo": "yuri-beach"
  ,
 "ratings": [{"count": 2, "score": 5.0, "src": "Airbnb"}],
 "voices": [{"src": "gurucomi-shima", "text": "とても広い建物ながら内部は全て清潔で素晴らしかったです。"}]
},
  {
    "id": "pricia-yoron",
    "cat": "hotel",
    "city": "与論",
    "name": "プリシアリゾートヨロン",
    "q": "プリシアリゾートヨロン",
    "lat": 27.057,
    "lng": 128.402,
    "origins": [
      "tiktok"
    ],
    "verdict": "△",
    "verdictLine": "与論を代表するリゾートホテル。人気だが価格帯は高め",
    "fit": [
      "リゾートらしい滞在",
      "ビーチ目の前"
    ],
    "cautions": [
      "コスパ方針では奮発枠"
    ],
    "time": "滞在",
    "sources": [
      "tk-pricia"
    ],
    "photo": "resort-pool"
  ,
 "ratings": [{"count": 8, "score": 3.7, "src": "じゃらん"}, {"count": 223, "score": 4.43, "src": "楽天トラベル"}],
 "voices": [{"src": "jalan-pricia", "text": "朝食が、種類も多くてとても豪華で大満足でした。とても癒されました。"}]
},
  {
    "id": "amada-yoron",
    "cat": "hotel",
    "city": "与論",
    "name": "AMADA YORON",
    "q": "AMADA YORON ヴィラ",
    "lat": 27.038,
    "lng": 128.438,
    "origins": [
      "tiktok"
    ],
    "verdict": "△",
    "verdictLine": "プール付きプライベートヴィラ。おしゃれだが高価格帯",
    "fit": [
      "ヴィラ貸し切り体験"
    ],
    "cautions": [
      "2人では割高になりやすい"
    ],
    "time": "滞在",
    "sources": [
      "tk-amada"
    ],
    "photo": "resort-pool"
  ,
 "ratings": [{"count": 14, "score": 4.5, "src": "Googleマップ"}],
 "voices": [{"src": "lemon8-amada", "text": "AMADAで過ごす時間は、非日常の中での至福の時間。"}]
},
  {
    "id": "mangrove-canoe",
    "cat": "spot",
    "city": "奄美",
    "name": "黒潮の森 マングローブカヌー",
    "q": "マングローブカヌー 奄美 住用",
    "lat": 28.267,
    "lng": 129.386,
    "origins": [
      "tiktok"
    ],
    "verdict": "◎",
    "verdictLine": "世界遺産の原生林をカヌーで進む。奄美の体験の本命",
    "fit": [
      "男2人で漕ぐ体験",
      "世界遺産の森"
    ],
    "cautions": [
      "ツアー予約が前提",
      "干満で時間帯が決まる"
    ],
    "time": "所要 約2時間",
    "sources": [
      "tk-mangrove"
    ],
    "photo": "mangrove-canoe"
  ,
 "ratings": [{"count": 198, "score": 4.4, "src": "じゃらん"}, {"count": 275, "score": 4.58, "src": "VELTRA"}],
 "voices": [{"src": "jalan-mangrove-chaya-rvw", "text": "川下りとマングローブカヌーの両方を楽しむことができ、奄美を満喫できました。ガイドさんも親切でした"}]
},
  {
    "id": "umigame-snorkel",
    "cat": "spot",
    "city": "奄美",
    "name": "海亀シュノーケリング（奄美）",
    "q": "奄美 シュノーケリング 海亀 ツアー",
    "lat": 28.43,
    "lng": 129.69,
    "origins": [
      "tiktok"
    ],
    "verdict": "◎",
    "verdictLine": "ウミガメと泳げるツアー。泳げない人でも安心と紹介",
    "fit": [
      "海亀と泳ぎたい",
      "奄美の海を満喫"
    ],
    "cautions": [
      "ツアー予約が前提",
      "3月はウェットスーツ着用"
    ],
    "time": "所要 約2.5時間",
    "sources": [
      "tk-umigame"
    ],
    "photo": "sea-turtle"
  ,
 "ratings": [{"count": 25, "score": 4.8, "src": "奄美ツアーズ"}, {"count": 13, "score": 4.7, "src": "じゃらん"}],
 "voices": [{"src": "jalan-yoron-bbc-rvw", "text": "ちゃんとウミガメのお食事を間近で見れることができました"}]
},
  {
    "id": "skindive-yoron",
    "cat": "spot",
    "city": "与論",
    "name": "スキンダイブ与論",
    "q": "スキンダイブ 与論 シュノーケリング",
    "lat": 27.04,
    "lng": 128.43,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "与論の海でのスキンダイビング・シュノーケリング体験",
    "fit": [
      "与論の海に潜りたい",
      "百合ヶ浜とセット"
    ],
    "cautions": [
      "体験メニューと料金は要確認"
    ],
    "time": "所要 約2時間",
    "sources": [
      "tk-skindive"
    ],
    "photo": "sea-turtle"
  ,
 "ratings": [{"count": 3, "score": 5.0, "src": "Googleマップ"}],
 "voices": [{"src": "apese-skindive", "text": "与論島最終日にて午前中、海中神殿のツアーをお願いしました。結論とても楽しくとても有意義な時間でした！！"}]
},
  {
    "id": "surf-miyazaki",
    "cat": "spot",
    "city": "宮崎",
    "name": "サーフィン体験（宮崎）",
    "q": "宮崎 サーフィン 体験 レッスン",
    "lat": 31.83,
    "lng": 131.47,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "サーフの聖地・宮崎で体験レッスン。青島エリアとセットで",
    "fit": [
      "サーフィン初挑戦",
      "体を動かす体験"
    ],
    "cautions": [
      "3月はウェットスーツ必須",
      "波の状況しだい"
    ],
    "time": "所要 約2.5時間",
    "sources": [
      "tk-surf-1",
      "tk-surf-2"
    ],
    "photo": "surfing-miyazaki"
  },
  {
    "id": "aso-buggy",
    "cat": "spot",
    "city": "阿蘇",
    "name": "阿蘇ネイチャーランド バギー体験",
    "q": "阿蘇ネイチャーランド バギー",
    "lat": 32.952,
    "lng": 131.082,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "免許不要のアドベンチャーバギー。男2人に刺さる体験",
    "fit": [
      "バギーで走りたい",
      "阿蘇の大自然"
    ],
    "cautions": [
      "阿蘇は今回のルート外。熊本入りの場合のみ"
    ],
    "time": "所要 約1時間",
    "sources": [
      "tk-buggy"
    ],
    "photo": "atv-buggy"
  ,
 "ratings": [{"count": 150, "score": 4.2, "src": "じゃらん"}],
 "voices": [{"src": "jalan-aso-buggy-rvw", "text": "阿蘇の大自然をバキーで走るなんて行って乗って風を感じる経験。ワオーの連続でした。"}]
},
  {
    "id": "forest-adv",
    "cat": "spot",
    "city": "鹿児島",
    "name": "フォレストアドベンチャー吹上浜（モバイルコース）",
    "q": "フォレストアドベンチャー 吹上浜 イオンモール鹿児島",
    "lat": 31.538,
    "lng": 130.523,
    "origins": [
      "tiktok"
    ],
    "verdict": "△",
    "verdictLine": "イオンモール鹿児島のジップライン系コース。ついで枠",
    "fit": [
      "空き時間の体験",
      "桜島を望みながら"
    ],
    "cautions": [
      "本格体験というより手軽な枠"
    ],
    "time": "所要 約1時間",
    "sources": [
      "tk-forest-adv"
    ],
    "photo": "zipline"
  ,
 "ratings": [{"count": 52, "score": 4.8, "src": "Googleマップ"}],
 "voices": [{"src": "apese-forest-adv", "text": "8歳の息子と来ました☺️自然の中で親子して汗を流しました💦スタッフも丁寧に教えてくれるので心配無く楽しめました✨"}]
},
  {
    "id": "sakurajima-guide",
    "cat": "spot",
    "city": "鹿児島",
    "name": "桜島（フェリーで渡る）",
    "q": "桜島 フェリー 観光",
    "lat": 31.583,
    "lng": 130.6,
    "origins": [
      "tiktok"
    ],
    "verdict": "○",
    "verdictLine": "フェリー15分で活火山の島へ。中茶屋公園とセットで",
    "fit": [
      "活火山を間近に",
      "半日の寄り道"
    ],
    "cautions": [
      "降灰の状況で体験が変わる"
    ],
    "time": "所要 約3時間",
    "sources": [
      "tk-sakurajima-fun"
    ],
    "photo": "sakurajima-ferry"
  ,
 "ratings": [{"count": 2312, "score": 4.3, "src": "じゃらん"}],
 "voices": [{"src": "jalan-sakurajima-rvw", "text": "フェリーですぐに桜島に到着。徒歩圏で行きやすいスポットとして、桜島ビジターセンターでは、火山の成り立ちや防災を学べるし"}]
}
,
{
 "id": "shimasoba",
 "cat": "food",
 "city": "那覇",
 "name": "島そば一番地（那覇店）",
 "q": "島そば一番地 那覇 のうれんプラザ",
 "lat": 26.2139,
 "lng": 127.6873,
 "origins": [
    "tiktok",
    "natsuki"
   ],
 "verdict": "○",
 "verdictLine": "八重山そばの名店。石垣の人気店の味を那覇で食べられる",
 "fit": [
  "八重山そばを手頃に（〜¥1,000）",
  "のうれんプラザ（県民の台所）ついでに"
 ],
 "cautions": [
  "那覇店は17:00閉店・金曜定休。3/9は10:20の便に間に合わないので、3/8の那覇着後が現実的",
  "写真の立派な店構えは石垣本店（今回はルート外）。那覇店はのうれんプラザ2F"
 ],
 "time": "食事 約40分",
 "costLine": "島そば 〜¥1,000",
 "costs": [
  {
   "label": "食事1回",
   "jpy": 1000
  }
 ],
 "sources": [
  "web-shimasoba-official",
  "web-shimasoba-tabelog"
 ],
 "photo": "shimasoba"
,
 "ratings": [{"count": 75, "score": 4.2, "src": "Googleマップ"}, {"count": 20, "score": 4.24, "src": "Yahoo!マップ"}],
 "voices": [{"src": "yahoo-shimasoba", "text": "初めてお邪魔しました。沖縄そばと違って細麺でコシのある八重山そば。豚骨が強めですがさっぱり味のお出汁、とても美味しかったです。"}]
}
,
{
 "id": "tamatorizaki",
 "cat": "spot",
 "city": "石垣島",
 "name": "玉取崎展望台",
 "q": "玉取崎展望台 石垣島",
 "lat": 24.4292,
 "lng": 124.2128,
 "origins": [
  "tiktok",
  "natsuki",
  "classic"
 ],
 "verdict": "○",
 "verdictLine": "石垣島随一のパノラマ。平久保半島とサンゴ礁の海を一望できる",
 "fit": [
  "入場も駐車場も無料",
  "動画ではレンタカー店員のおすすめで急遽立ち寄っていた"
 ],
 "cautions": [
  "石垣島は今回のルート外。石垣を組み込む場合の候補",
  "石垣空港から車で約20分、市街地からは約30分。駐車場から遊歩道10分"
 ],
 "time": "滞在 約30分",
 "costLine": "無料",
 "costs": [
  {
   "label": "入場",
   "jpy": 0
  }
 ],
 "sources": [
  "web-tamatorizaki-okinawastory"
 ],
 "photo": "tamatorizaki"
,
 "ratings": [{"count": 846, "score": 4.3, "src": "じゃらん"}],
 "voices": [{"src": "jalan-tamatorizaki-rvw", "text": "海の碧さ、空の蒼さ、ハイビスカスの紅、もう南国です"}]
}
,
{
 "id": "mekkemon",
 "cat": "food",
 "city": "鹿児島",
 "name": "廻る寿司めっけもん（ドルフィンポート店）",
 "q": "めっけもん ドルフィンポート 鹿児島",
 "lat": 31.589,
 "lng": 130.5635,
 "origins": [
  "natsuki",
  "classic"
 ],
 "verdict": "◎",
 "verdictLine": "鹿児島発の人気回転寿司。地魚が安くてうまいと評判の店",
 "fit": [
  "鹿児島の地魚を手頃に（1皿154円〜）",
  "予算は1人¥2,000〜3,000ほど"
 ],
 "cautions": [
  "人気店で昼は行列・待ち時間あり",
  "昼15:00まで・夜17:00からの中休み制",
  "中央駅店・城西店など市内に複数店舗あり"
 ],
 "time": "食事 約1時間",
 "costLine": "1人 ¥2,000〜3,000",
 "costs": [
  {
   "label": "食事1回",
   "jpy": 2500
  }
 ],
 "sources": [
  "web-mekkemon-official",
  "web-mekkemon-tabelog"
 ],
 "photo": "mekkemon"
,
 "ratings": [{"count": 275, "score": 3.63, "src": "食べログ"}, {"count": 2381, "score": 4.5, "src": "Googleマップ"}],
 "voices": [{"src": "tabelog-mekkemon-rvw", "text": "平日夜だったが40分は待ったと思う。待っただけあって聞いたことのない魚がたくさん食べられた"}]
}
,
{
 "id": "yabukin",
 "cat": "food",
 "city": "桜島",
 "name": "やぶ金（桜島フェリー船内）",
 "q": "やぶ金 桜島フェリー",
 "lat": 31.5905,
 "lng": 130.5617,
 "origins": [
  "natsuki",
  "classic"
 ],
 "verdict": "◎",
 "verdictLine": "桜島フェリー名物のうどん。15分の船旅で食べ切る、鹿児島のソウルフード",
 "fit": [
  "乗ったらすぐ注文すれば提供は数分。桜島を眺めながら食べられる",
  "やぶ金うどん¥500・ごぼ天¥750と安い"
 ],
 "cautions": [
  "営業は夕方まで（鹿児島港発 平日〜16:40／桜島港発 〜17:05）。夜の便では食べられない",
  "支払いは現金のみ",
  "桜島（フェリーで渡る）とセットの体験"
 ],
 "time": "乗船中 約15分",
 "costLine": "1人 ¥500〜1,000",
 "costs": [
  {
   "label": "うどん1杯",
   "jpy": 750
  }
 ],
 "sources": [
  "web-yabukin-portal",
  "web-yabukin-tabelog"
 ]
,
 "ratings": [{"count": 66, "score": 3.45, "src": "フォートラベル"}, {"count": 87, "score": 3.94, "src": "Yahoo!マップ"}],
 "voices": [{"src": "4travel-yabukin", "text": "柔らかめのうどんに透き通った黄金色のつゆは優しい味わい。きっと旅の思い出になりますよ"}]
}
,
{
 "id": "nishitachi",
 "cat": "spot",
 "city": "宮崎",
 "name": "ニシタチ（西橘通）",
 "q": "ニシタチ 宮崎",
 "lat": 31.9147,
 "lng": 131.4188,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "九州有数の歓楽街。ネオンと昭和レトロなスナックが並ぶ、ディープな飲み屋街",
 "tags": [
  "歓楽街",
  "ニシタチ",
  "ネオン街",
  "昭和レトロ",
  "ディープ"
 ],
 "fit": [
  "宮崎の夜はここ。スナックは90分3,500円前後から",
  "地元の夜の中心で、はしご酒がしやすい"
 ],
 "cautions": [
  "店ごとに料金体系が違うので入店前に確認",
  "人気店は週末混む"
 ],
 "time": "夜 2〜3時間",
 "costLine": "スナック90分 ¥3,500前後",
 "costs": [
  {
   "label": "スナック90分",
   "jpy": 3500
  }
 ],
 "voices": [
  {
   "text": "九州有数の歓楽街です。昭和レトロな雰囲気が漂うディープな飲み屋街",
   "src": "tk-nishitachi-walk"
  }
 ],
 "sources": [
  "tk-nishitachi-walk"
 ]
},
{
 "id": "snack-ramsey",
 "cat": "spot",
 "city": "宮崎",
 "name": "スナックRamsey（ニシタチ）",
 "q": "スナック Ramsey ニシタチ 宮崎",
 "lat": 31.915,
 "lng": 131.419,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "ニシタチのスナック。90分3,500円・フリータイム3,500円の明朗会計",
 "tags": [
  "スナック",
  "ニシタチ",
  "飲み放題",
  "地元の飲み屋"
 ],
 "fit": [
  "料金がはっきりしていて入りやすい（90分¥3,500）",
  "21:00〜LAST、歌い放題・飲み放題"
 ],
 "cautions": [
  "フリータイム3,500円は花火大会の日の記載。現在の料金は現地で確認",
  "週末は5人体制とあるが混雑時は待つかも"
 ],
 "time": "夜 90分〜",
 "costLine": "90分 ¥3,500",
 "costs": [
  {
   "label": "90分セット",
   "jpy": 3500
  }
 ],
 "sources": [
  "tk-ramsey"
 ]
},
{
 "id": "tenmonkan-night",
 "cat": "spot",
 "city": "天文館",
 "name": "天文館の夜（屋台村・文化通り）",
 "q": "天文館 屋台村 鹿児島",
 "lat": 31.5914,
 "lng": 130.5575,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "鹿児島最大の繁華街の夜。屋台村のせんべろからはしご酒",
 "tags": [
  "天文館",
  "せんべろ",
  "屋台村",
  "地元の飲み屋街",
  "はしご酒"
 ],
 "fit": [
  "せんべろ（1,000円前後）で気軽に始められる",
  "地元の人の日常の飲み歩きエリア"
 ],
 "cautions": [
  "屋台村は人気で週末は混む",
  "店の入れ替わりがあるので現地で確認"
 ],
 "time": "夜 2〜3時間",
 "costLine": "せんべろ ¥1,000前後〜",
 "costs": [
  {
   "label": "せんべろ1軒",
   "jpy": 1000
  }
 ],
 "voices": [
  {
   "text": "せんべろで飲み足りなくて最近ハマってる（鹿児島在住の投稿者）",
   "src": "tk-tenmonkan-yatai"
  }
 ],
 "sources": [
  "tk-tenmonkan-yatai"
 ]
},
{
 "id": "area13",
 "cat": "spot",
 "city": "天文館",
 "name": "アミューズメントバー エリア13鹿児島店",
 "q": "エリア13 鹿児島 天文館 バー",
 "lat": 31.5895,
 "lng": 130.5545,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "天文館・千日町の深夜バー。20:00〜朝5:00まで",
 "tags": [
  "天文館",
  "深夜営業",
  "バー",
  "朝まで飲める"
 ],
 "fit": [
  "朝5:00まで営業。終電後の受け皿になる",
  "千日町13-24 B1F"
 ],
 "cautions": [
  "「3,000円で時間無制限飲み放題」は期間限定キャンペーンの記載。現在の料金は要確認"
 ],
 "time": "夜〜深夜",
 "costLine": "飲み放題 ¥3,000〜（要確認）",
 "costs": [
  {
   "label": "飲み放題",
   "jpy": 3000
  }
 ],
 "sources": [
  "tk-area13"
 ]
,
 "ratings": [{"count": 27, "score": 4.8, "src": "Googleマップ"}],
 "voices": [{"src": "apese-area13", "text": "広くて大人数入れるから貸切にはオススメ。50人〜70人は余裕で入る。ダーツ、カラオケ、ゲームもできるのは盛り上がる。"}]
},
{
 "id": "matsuyama-naha",
 "cat": "spot",
 "city": "那覇",
 "name": "松山エリア（那覇の歓楽街）",
 "q": "松山 那覇 歓楽街",
 "lat": 26.2217,
 "lng": 127.6778,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "国際通りから続く那覇最大の歓楽街。三線とネオンの夜",
 "tags": [
  "歓楽街",
  "松山",
  "那覇の夜",
  "ネオン街",
  "はしご酒"
 ],
 "fit": [
  "那覇の夜の中心。居酒屋・バーが密集",
  "国際通りから歩いて行ける"
 ],
 "cautions": [
  "客引きに注意。料金は入店前に確認",
  "店の入れ替わりが激しい"
 ],
 "time": "夜 2〜3時間",
 "costLine": "1軒 ¥2,000〜5,000",
 "costs": [
  {
   "label": "居酒屋・バー1軒",
   "jpy": 3000
  }
 ],
 "voices": [
  {
   "text": "国際通りから続く繁華街の魅力を散策。三線とネオン輝く夜",
   "src": "tk-matsuyama-walk"
  }
 ],
 "sources": [
  "tk-matsuyama-walk"
 ]
},
{
 "id": "sakaemachi",
 "cat": "spot",
 "city": "那覇",
 "name": "栄町市場",
 "q": "栄町市場 那覇",
 "lat": 26.2163,
 "lng": 127.6948,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "地元の飲んべえが集まる市場。立ち飲みとはしご酒の聖地",
 "tags": [
  "栄町市場",
  "立ち飲み",
  "せんべろ",
  "地元の飲み屋街",
  "はしご酒"
 ],
 "fit": [
  "せんべろ〜2,000円ではしご酒ができる",
  "観光地化されていない地元の空気"
 ],
 "cautions": [
  "店は小さいところが多く、満席も多い",
  "現金のみの店が多い"
 ],
 "time": "夜 2時間",
 "costLine": "せんべろ ¥1,000〜",
 "costs": [
  {
   "label": "せんべろ1軒",
   "jpy": 1000
  }
 ],
 "sources": [
  "tk-umami"
 ]
,
 "voices": [{"src": "4travel-sakaemachi", "text": "いや～ノスタルジー漂っていてとってもいい雰囲気。市場内の狭い路地には気楽に入れる屋台のような店がずらり"}]
},
{
 "id": "stand-umami",
 "cat": "food",
 "city": "那覇",
 "name": "麻婆ホルモン スタンドUMAMI＋",
 "q": "スタンドUMAMI 那覇 栄町",
 "lat": 26.2166,
 "lng": 127.6955,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "栄町市場の立ち飲み中華。麻婆ホルモンが名物",
 "tags": [
  "栄町市場",
  "立ち飲み",
  "せんべろ",
  "地元の飲み屋街",
  "はしご酒"
 ],
 "fit": [
  "安里379、18:00〜24:00。栄町のはしご酒に組み込みやすい",
  "立ち飲み価格帯で安い"
 ],
 "cautions": [
  "立ち飲みなので長居向きではない",
  "人気で満席のことも"
 ],
 "time": "食事 45分",
 "costLine": "立ち飲み ¥1,500前後",
 "costs": [
  {
   "label": "立ち飲み1軒",
   "jpy": 1500
  }
 ],
 "voices": [
  {
   "text": "那覇栄町の隠れ家！立ち飲み中華。栄町で人気の立ち飲み中華、はしご酒おすすめ",
   "src": "tk-umami"
  }
 ],
 "sources": [
  "tk-umami"
 ]
,
 "ratings": [{"count": 78, "score": 4.2, "src": "Googleマップ"}]
},
{
 "id": "choji-matsuyama",
 "cat": "food",
 "city": "那覇",
 "name": "めしト肴や ちょうじ 松山店",
 "q": "ちょうじ 松山店 那覇",
 "lat": 26.221,
 "lng": 127.6785,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "松山の居酒屋。ぶり出汁しゃぶが名物で、平日でも賑わう店",
 "tags": [
  "松山",
  "歓楽街",
  "居酒屋",
  "地元の飲み屋",
  "はしご酒"
 ],
 "fit": [
  "ぶりだししゃぶ1人前¥2,280、釜炊きごはん0円（お供注文時）",
  "17:00〜翌0:00"
 ],
 "cautions": [
  "人気店で平日でも混む。予約が無難",
  "釜炊きごはん0円は条件付き"
 ],
 "time": "食事 1.5時間",
 "costLine": "1人 ¥3,000〜5,000",
 "costs": [
  {
   "label": "食事と酒",
   "jpy": 4000
  }
 ],
 "voices": [
  {
   "text": "平日でも賑わってる人気のお店。名物のぶりしゃぶは、これ目当てと言ってもいいほど",
   "src": "tk-choji"
  }
 ],
 "sources": [
  "tk-choji"
 ]
},
{
 "id": "ocean-good-table",
 "cat": "food",
 "city": "那覇",
 "name": "Ocean Good Table（久茂地）",
 "q": "Ocean Good Table 那覇",
 "lat": 26.2205,
 "lng": 127.6745,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "久茂地の裏通りの牡蠣ビストロ。生牡蠣1個299円、金・土は翌2時まで",
 "tags": [
  "久茂地",
  "深夜営業",
  "ビストロ",
  "隠れ家",
  "地元の飲み屋"
 ],
 "fit": [
  "国産生牡蠣1個¥299と安い",
  "金・土は17:00〜翌2:00の深夜営業"
 ],
 "cautions": [
  "生牡蠣199円は19時までの条件付き記載あり",
  "裏通りで場所が分かりにくい"
 ],
 "time": "食事 1.5時間",
 "costLine": "1人 ¥3,000前後",
 "costs": [
  {
   "label": "食事と酒",
   "jpy": 3000
  }
 ],
 "sources": [
  "tk-ocean"
 ]
,
 "ratings": [{"count": 27, "score": 3.22, "src": "食べログ"}, {"count": 1174, "score": 4.6, "src": "Googleマップ"}],
 "voices": [{"src": "tabelog-ocean-rvw", "text": "久茂地の隠れ家ビストロ。新鮮な生牡蠣は濃厚でクリーミー"}]
},
{
 "id": "bar-blossom",
 "cat": "spot",
 "city": "那覇",
 "name": "Bar BLOSSOM（桜坂）",
 "q": "Bar BLOSSOM 那覇 桜坂",
 "lat": 26.2148,
 "lng": 127.6868,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "桜坂のバー。寿司が食べられて日本酒が豊富、19:00〜3:00",
 "tags": [
  "桜坂",
  "バー",
  "深夜営業",
  "日本酒",
  "地元の飲み屋"
 ],
 "fit": [
  "牧志3-8-33。深夜3:00まで",
  "バーで寿司が食べられる変わり種"
 ],
 "cautions": [
  "料金の記載なし。入店前に確認"
 ],
 "time": "夜 1〜2時間",
 "costLine": "1人 ¥3,000前後",
 "costs": [
  {
   "label": "バー1軒",
   "jpy": 3000
  }
 ],
 "sources": [
  "tk-blossom"
 ]
,
 "ratings": [{"count": 48, "score": 4.9, "src": "Googleマップ"}],
 "voices": [{"src": "blog-blossom", "text": "シャリが小ぶりで好きなタイプのお寿司だな。"}]
},
{
 "id": "shimodori",
 "cat": "spot",
 "city": "熊本",
 "name": "下通・上通エリア（熊本の繁華街）",
 "q": "下通 熊本 繁華街",
 "lat": 32.801,
 "lng": 130.7065,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "熊本最大の繁華街。路地裏に地元の知る人ぞ知る店が潜む",
 "tags": [
  "下通",
  "繁華街",
  "歓楽街",
  "熊本の夜",
  "街歩き"
 ],
 "fit": [
  "熊本の夜の中心。路地裏歩きが楽しい",
  "サクラマチから続く賑わい"
 ],
 "cautions": [
  "熊本は提案ルートでは素通り気味。寄るなら日程調整が要る"
 ],
 "time": "夜 2時間",
 "costLine": "1軒 ¥2,000〜5,000",
 "costs": [
  {
   "label": "居酒屋・バー1軒",
   "jpy": 3000
  }
 ],
 "voices": [
  {
   "text": "熊本最大の歓楽街。サクラマチから賑わう街並み",
   "src": "tk-shimodori"
  }
 ],
 "sources": [
  "tk-shimodori"
 ]
}
,
{
 "id": "senberoya",
 "cat": "food",
 "city": "宮崎",
 "name": "串カツ酒場せんべろ屋",
 "q": "せんべろ屋 宮崎 中央通",
 "lat": 31.9155,
 "lng": 131.4205,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "せんべろセット1,100円（ドリンク3杯＋一品）。ニシタチ近くの串カツ酒場",
 "tags": [
  "せんべろ",
  "激安",
  "串カツ",
  "ニシタチ",
  "コスパ最強"
 ],
 "fit": [
  "せんべろセット¥1,100と明朗",
  "ニシタチのはしご酒の起点に"
 ],
 "cautions": [
  "人気で混む時間帯あり"
 ],
 "time": "食事 1時間",
 "costLine": "せんべろセット ¥1,100",
 "costs": [
  {
   "label": "せんべろセット",
   "jpy": 1100
  }
 ],
 "sources": [
  "tk-senberoya"
 ]
,
 "ratings": [{"count": 7, "score": 3.31, "src": "食べログ"}, {"count": 7, "score": 4.7, "src": "Googleマップ"}],
 "voices": [{"src": "yahoo-senberoya", "text": "これぞ完璧なるせんべろ。お酒3杯とアテ一品"}]
},
{
 "id": "shochu-roka",
 "cat": "food",
 "city": "宮崎",
 "name": "焼酎Barろ過（中央通り）",
 "q": "焼酎Bar ろ過 宮崎",
 "lat": 31.9158,
 "lng": 131.421,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "県内38蔵元の焼酎が揃う、ガラス張りの立ち飲み焼酎Bar",
 "tags": [
  "立ち飲み",
  "焼酎",
  "下町",
  "地元民御用達",
  "ディープ"
 ],
 "fit": [
  "宮崎の焼酎文化を地元価格で",
  "立ち飲みでサクッと寄れる"
 ],
 "cautions": [
  "価格は動画に記載なし。金額は目安"
 ],
 "time": "1軒 45分",
 "costLine": "立ち飲み ¥1,500前後（目安）",
 "costs": [
  {
   "label": "立ち飲み1軒",
   "jpy": 1500
  }
 ],
 "sources": [
  "tk-roka"
 ],
 "voices": [
  {
   "text": "宮崎県産の焼酎専門と言うだけあって、宮崎県内の38の蔵元の中から選べる",
   "src": "tk-roka"
  }
 ]
},
{
 "id": "chiyo",
 "cat": "food",
 "city": "宮崎",
 "name": "お食事処ちよ（清武町）",
 "q": "お食事処ちよ 宮崎 清武",
 "lat": 31.852,
 "lng": 131.391,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "昼の4時間だけ営業。開店前から車が集まる、地元のチキン南蛮名店",
 "tags": [
  "チキン南蛮",
  "ソウルフード",
  "地元民御用達",
  "行列のできる店",
  "定食"
 ],
 "fit": [
  "チキン南蛮定食¥1,150",
  "昔ながらの定食屋の空気"
 ],
 "cautions": [
  "昼のみ営業（4時間）。開店前から並ぶ",
  "清武町は市街から少し離れる"
 ],
 "time": "食事 45分",
 "costLine": "チキン南蛮定食 ¥1,150",
 "costs": [
  {
   "label": "チキン南蛮定食",
   "jpy": 1150
  }
 ],
 "sources": [
  "tk-chiyo"
 ],
 "voices": [
  {
   "text": "昼の4時間だけ営業の昔ながらの定食屋。開店前から車が集まる、地元のチキン南蛮名店",
   "src": "tk-chiyo"
  }
 ]
,
 "ratings": [{"count": 29, "score": 4.03, "src": "Yahoo!マップ"}]
},
{
 "id": "sanpei",
 "cat": "food",
 "city": "宮崎",
 "name": "お食事処三平（花ケ島）",
 "q": "お食事処三平 宮崎",
 "lat": 31.928,
 "lng": 131.435,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "昭和の食堂。定食は600円台から、チキンカツ定食720円",
 "tags": [
  "昭和レトロ",
  "定食",
  "激安",
  "地元民御用達",
  "ソウルフード"
 ],
 "fit": [
  "定食¥600台〜と激安",
  "地元で愛され続ける昭和の食堂"
 ],
 "cautions": [
  "価格は動画に記載なし。金額は目安"
 ],
 "time": "食事 45分",
 "costLine": "定食 ¥600台〜",
 "costs": [
  {
   "label": "チキンカツ定食",
   "jpy": 720
  }
 ],
 "sources": [
  "tk-sanpei"
 ],
 "voices": [
  {
   "text": "昭和の雰囲気が残る食堂。600円台から定食が選べて、地元で愛されているお店",
   "src": "tk-sanpei"
  }
 ]
,
 "ratings": [{"count": 274, "score": 4.3, "src": "Googleマップ"}, {"count": 27, "score": 4.26, "src": "Yahoo!マップ"}]
},
{
 "id": "odashin",
 "cat": "food",
 "city": "宮崎",
 "name": "釜揚うどん織田薪本店",
 "q": "織田薪本店 宮崎 うどん",
 "lat": 31.938,
 "lng": 131.432,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "宮崎で長く愛される釜揚うどんの老舗",
 "tags": [
  "うどん",
  "ソウルフード",
  "地元民御用達",
  "老舗",
  "下町"
 ],
 "fit": [
  "宮崎名物・釜揚うどんの代表格",
  "地元民の日常の味"
 ],
 "cautions": [
  "価格は動画に記載なし。金額は目安"
 ],
 "time": "食事 30分",
 "costLine": "うどん ¥800前後（目安）",
 "costs": [
  {
   "label": "釜揚うどん",
   "jpy": 800
  }
 ],
 "sources": [
  "tk-odashin"
 ],
 "voices": [
  {
   "text": "宮崎で長く愛される店。地元で愛され続ける理由がわかりました",
   "src": "tk-odashin"
  }
 ]
},
{
 "id": "ramen-sada",
 "cat": "food",
 "city": "宮崎",
 "name": "ラーメン定（国富町）",
 "q": "ラーメン定 国富町",
 "lat": 32.008,
 "lng": 131.32,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "長年受け継がれるスープと麺。地元の人の懐かしい味",
 "tags": [
  "ラーメン",
  "ソウルフード",
  "地元民御用達",
  "懐かしい味",
  "下町"
 ],
 "fit": [
  "観光地化されていない地元のラーメン",
  "国富町は宮崎市から車で約30分"
 ],
 "cautions": [
  "価格は動画に記載なし。金額は目安",
  "宮崎市街からは少し足を伸ばす"
 ],
 "time": "食事 40分",
 "costLine": "ラーメン ¥900前後（目安）",
 "costs": [
  {
   "label": "ラーメン1杯",
   "jpy": 900
  }
 ],
 "sources": [
  "tk-sada"
 ],
 "voices": [
  {
   "text": "長年受け継がれてきたスープと麺のバランスは、地元の人にとって懐かしい味として定着している",
   "src": "tk-sada"
  }
 ]
},
{
 "id": "minato-hare",
 "cat": "food",
 "city": "日南",
 "name": "みなと晴れ（日南）",
 "q": "みなと晴れ 日南 ランチ",
 "lat": 31.605,
 "lng": 131.395,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "地元テレビ局が紹介する、日南の海鮮とチキン南蛮のボリュームランチ",
 "tags": [
  "チキン南蛮",
  "海鮮",
  "日南",
  "ソウルフード",
  "地元民御用達"
 ],
 "fit": [
  "日南ドライブの昼にちょうどいい",
  "地元メディアの紹介する店"
 ],
 "cautions": [
  "価格は動画に記載なし。金額は目安"
 ],
 "time": "食事 1時間",
 "costLine": "ランチ ¥1,500前後（目安）",
 "costs": [
  {
   "label": "ランチ",
   "jpy": 1500
  }
 ],
 "sources": [
  "tk-minatohare"
 ]
,
 "ratings": [{"count": 47, "score": 4.4, "src": "Googleマップ"}],
 "voices": [{"src": "hotpepper-minatohare", "text": "海鮮丼はお魚が新鮮で美味しかったですが個人的には酢飯が好みなので"}]
},
{
 "id": "michishirube",
 "cat": "food",
 "city": "天文館",
 "name": "ミチシルベ（天文館）",
 "q": "ミチシルベ 鹿児島 天文館",
 "lat": 31.5905,
 "lng": 130.556,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "「天文館で最安値」1杯99円・料理199円の居酒屋",
 "tags": [
  "せんべろ",
  "激安",
  "天文館",
  "コスパ最強",
  "下町"
 ],
 "fit": [
  "ドリンク1杯¥99、料理¥199",
  "天文館のはしご酒の起点に"
 ],
 "cautions": [
  "価格は動画時点のもの。現地で再確認",
  "人気で混む"
 ],
 "time": "1軒 1時間",
 "costLine": "1杯 ¥99〜",
 "costs": [
  {
   "label": "ドリンク1杯",
   "jpy": 99
  }
 ],
 "sources": [
  "tk-michishirube"
 ],
 "voices": [
  {
   "text": "天文館で最安値！1杯99円の居酒屋",
   "src": "tk-michishirube"
  }
 ]
,
 "ratings": [{"count": 990, "score": 4.5, "src": "Googleマップ"}]
},
{
 "id": "enjoy-yatai",
 "cat": "food",
 "city": "天文館",
 "name": "EN-JOY（天文館・屋台村）",
 "q": "EN-JOY 屋台村 鹿児島",
 "lat": 31.59,
 "lng": 130.554,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "天文館の屋台村（千日町9-23）のせんべろ店。地元の投稿者がハマっている店",
 "tags": [
  "せんべろ",
  "天文館",
  "屋台村",
  "激安",
  "下町"
 ],
 "fit": [
  "屋台村の雰囲気ごと楽しめる",
  "地元民の日常の飲み"
 ],
 "cautions": [
  "価格は動画に記載なし。金額は目安"
 ],
 "time": "1軒 1時間",
 "costLine": "せんべろ ¥1,000前後（目安）",
 "costs": [
  {
   "label": "せんべろ1軒",
   "jpy": 1000
  }
 ],
 "sources": [
  "tk-enjoy"
 ]
,
 "ratings": [{"count": 28, "score": 4.8, "src": "Googleマップ"}],
 "voices": [{"src": "kyt-enjoy", "text": "どちらもしっかりと存在感がある中、ゆずの爽やかな香りも口の中に広がって、飲みやすい一杯でした！"}]
},
{
 "id": "panakin",
 "cat": "food",
 "city": "天文館",
 "name": "居酒屋ぱなきん（天文館）",
 "q": "ぱなきん 鹿児島 天文館",
 "lat": 31.591,
 "lng": 130.555,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "県産食材の居酒屋。県産豚100％のつくね、黒毛和牛の煮込み",
 "tags": [
  "地元民御用達",
  "天文館",
  "居酒屋",
  "コスパ最強",
  "県産食材"
 ],
 "fit": [
  "鹿児島の食材を地元の居酒屋で",
  "千日町2-6"
 ],
 "cautions": [
  "価格は動画に記載なし。金額は目安"
 ],
 "time": "食事 1.5時間",
 "costLine": "1人 ¥3,000前後（目安）",
 "costs": [
  {
   "label": "食事と酒",
   "jpy": 3000
  }
 ],
 "sources": [
  "tk-panakin"
 ]
,
 "ratings": [{"count": 27, "score": 4.7, "src": "ホットペッパーグルメ"}, {"count": 11, "score": 4.9, "src": "Googleマップ"}]
},
{
 "id": "dakkiya",
 "cat": "food",
 "city": "鹿児島",
 "name": "暖気家（春山町）",
 "q": "暖気家 鹿児島 ラーメン",
 "lat": 31.623,
 "lng": 130.476,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "「地元民がこよなく愛する拉麺屋」。麻婆あんそばと軟骨らーめん",
 "tags": [
  "ラーメン",
  "地元民御用達",
  "ソウルフード",
  "下町",
  "ディープ"
 ],
 "fit": [
  "春山町の地元店。観光客はほぼいない",
  "石で出す麻婆あんそばが名物"
 ],
 "cautions": [
  "価格は動画に記載なし。金額は目安",
  "市街からは車で約25分"
 ],
 "time": "食事 40分",
 "costLine": "ラーメン ¥1,000前後（目安）",
 "costs": [
  {
   "label": "ラーメン1杯",
   "jpy": 1000
  }
 ],
 "sources": [
  "tk-dakkiya"
 ],
 "voices": [
  {
   "text": "地元民がこよなく愛する拉麺屋",
   "src": "tk-dakkiya"
  }
 ]
},
{
 "id": "suenaga",
 "cat": "food",
 "city": "指宿",
 "name": "味処すえなが（指宿）",
 "q": "味処すえなが 指宿",
 "lat": 31.235,
 "lng": 130.64,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "指宿で人気の予約必須の定食屋。カツ丼・刺身・鶏バター焼き",
 "tags": [
  "定食",
  "指宿",
  "地元民御用達",
  "ソウルフード",
  "予約必須"
 ],
 "fit": [
  "地元で長く人気の定食屋",
  "メニューが豊富"
 ],
 "cautions": [
  "予約必須と紹介されている",
  "価格は動画に記載なし。金額は目安"
 ],
 "time": "食事 1時間",
 "costLine": "定食 ¥1,500前後（目安）",
 "costs": [
  {
   "label": "定食",
   "jpy": 1500
  }
 ],
 "sources": [
  "tk-suenaga"
 ]
,
 "ratings": [{"count": 4, "score": 4.5, "src": "じゃらん"}, {"count": 136, "score": 4.2, "src": "Googleマップ"}],
 "voices": [{"src": "jalan-suenaga", "text": "ランチでうかがいました。平日でもお客さんが多く、予約必須のお店です。"}]
},
{
 "id": "shukaku",
 "cat": "food",
 "city": "指宿",
 "name": "お食事処秀閣（指宿・宮ケ浜）",
 "q": "秀閣 指宿 定食",
 "lat": 31.215,
 "lng": 130.65,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "「いつ行っても満席」指宿のコスパ最強の定食屋",
 "tags": [
  "定食",
  "指宿",
  "激安",
  "コスパ最強",
  "地元民御用達"
 ],
 "fit": [
  "安くて美味しいと地元で評判",
  "種類が豊富"
 ],
 "cautions": [
  "いつ行っても満席＝待つ前提で",
  "価格は動画に記載なし。金額は目安"
 ],
 "time": "食事 1時間",
 "costLine": "定食 ¥1,200前後（目安）",
 "costs": [
  {
   "label": "定食",
   "jpy": 1200
  }
 ],
 "sources": [
  "tk-shukaku"
 ],
 "voices": [
  {
   "text": "いつ行っても満席。コスパ最強過ぎる指宿で大人気の定食屋。本当どれも安くて美味しい",
   "src": "tk-shukaku"
  }
 ]
,
 "ratings": [{"count": 189, "score": 4.6, "src": "Googleマップ"}, {"count": 21, "score": 4.06, "src": "Yahoo!マップ"}]
},
{
 "id": "kokutei",
 "cat": "food",
 "city": "熊本",
 "name": "黒亭本店（熊本ラーメン）",
 "q": "黒亭本店 熊本",
 "lat": 32.795,
 "lng": 130.69,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "地元民おすすめTOP3に入る熊本ラーメンの店。卵入りラーメン",
 "tags": [
  "地元民御用達",
  "熊本ラーメン",
  "ソウルフード",
  "下町",
  "行列のできる店"
 ],
 "fit": [
  "卵黄を絡める卵入りラーメン",
  "地元民が名前を挙げる店"
 ],
 "cautions": [
  "価格は動画に記載なし。金額は目安",
  "熊本は提案ルートでは素通り気味"
 ],
 "time": "食事 40分",
 "costLine": "ラーメン ¥1,000前後（目安）",
 "costs": [
  {
   "label": "ラーメン1杯",
   "jpy": 1000
  }
 ],
 "sources": [
  "tk-kokutei"
 ],
 "voices": [
  {
   "text": "地元民に聞く熊本のおすすめ飲食店TOP3。第2位は黒亭本店の卵入りラーメン",
   "src": "tk-kokutei"
  }
 ]
},
{
 "id": "izakaya-seto",
 "cat": "food",
 "city": "熊本",
 "name": "居酒屋瀬戸（熊本）",
 "q": "居酒屋瀬戸 熊本",
 "lat": 32.8,
 "lng": 130.705,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "昭和にタイムスリップしたような店内。馬刺し・からし蓮根の地元居酒屋",
 "tags": [
  "昭和レトロ",
  "下町",
  "居酒屋",
  "地元民御用達",
  "ディープ"
 ],
 "fit": [
  "熊本の郷土料理が一通り揃う",
  "派手じゃない、地元に愛される雰囲気"
 ],
 "cautions": [
  "価格は動画に記載なし。金額は目安",
  "熊本は提案ルートでは素通り気味"
 ],
 "time": "食事 1.5時間",
 "costLine": "1人 ¥3,000前後（目安）",
 "costs": [
  {
   "label": "食事と酒",
   "jpy": 3000
  }
 ],
 "sources": [
  "tk-seto"
 ],
 "voices": [
  {
   "text": "派手なお店じゃない。でも、この雰囲気、この料理、この一杯がたまらない",
   "src": "tk-seto"
  }
 ]
,
 "ratings": [{"count": 203, "score": 4.4, "src": "Googleマップ"}]
},
{
 "id": "kichi",
 "cat": "food",
 "city": "那覇",
 "name": "路地裏酒場KICHI（栄町）",
 "q": "KICHI 栄町 那覇 せんべろ",
 "lat": 26.216,
 "lng": 127.6952,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "栄町の路地裏酒場。気まぐれセンベロ60分1,000円",
 "tags": [
  "せんべろ",
  "栄町市場",
  "路地裏",
  "激安",
  "ディープ"
 ],
 "fit": [
  "60分¥1,000／120分¥1,800のセンベロ",
  "栄町のはしご酒に組み込みやすい"
 ],
 "cautions": [
  "「気まぐれ」センベロなので内容は日による"
 ],
 "time": "1軒 1時間",
 "costLine": "センベロ60分 ¥1,000",
 "costs": [
  {
   "label": "センベロ60分",
   "jpy": 1000
  }
 ],
 "sources": [
  "tk-kichi"
 ]
,
 "ratings": [{"count": 4, "score": 4.5, "src": "Googleマップ"}]
},
{
 "id": "makishi-market",
 "cat": "spot",
 "city": "那覇",
 "name": "第一牧志公設市場",
 "q": "第一牧志公設市場 那覇",
 "lat": 26.2145,
 "lng": 127.6885,
 "origins": [
  "tiktok"
 ],
 "verdict": "○",
 "verdictLine": "1階で買った海鮮を2階で調理してもらう、那覇の市場の楽しみ方",
 "tags": [
  "市場",
  "食べ歩き",
  "海鮮",
  "地元民御用達"
 ],
 "fit": [
  "市場の空気ごと楽しめる",
  "海鮮をその場で調理してもらえる"
 ],
 "cautions": [
  "観光客も多い人気スポット",
  "調理料が別途かかる"
 ],
 "time": "散策 1.5時間",
 "costLine": "海鮮＋調理 ¥2,000前後（目安）",
 "costs": [
  {
   "label": "海鮮と調理",
   "jpy": 2000
  }
 ],
 "sources": [
  "tk-makishi"
 ]
,
 "ratings": [{"count": 1571, "score": 4.1, "src": "じゃらん"}],
 "voices": [{"src": "jalan-makishi-rvw", "text": "1階に入ると海産物がたくさん売っているのでちょっと生臭いですが活気がありカラフルな魚を見るのも楽しいです"}]
},
{
 "id": "aozora-sc",
 "cat": "spot",
 "city": "宮崎",
 "name": "青空ショッピングセンター（宮崎）",
 "q": "青空ショッピングセンター 宮崎",
 "lat": 31.912,
 "lng": 131.425,
 "origins": [
  "tiktok"
 ],
 "verdict": "◎",
 "verdictLine": "昭和の雰囲気が漂う商店街。宮崎のエモいディープスポット",
 "tags": [
  "昭和レトロ",
  "異世界感",
  "商店街",
  "エモい",
  "ディープ"
 ],
 "fit": [
  "無料で散策できる",
  "写真映えする昭和の空気"
 ],
 "cautions": [
  "営業していない店もある。散策スポットとして"
 ],
 "time": "散策 30分",
 "costLine": "無料",
 "costs": [
  {
   "label": "散策",
   "jpy": 0
  }
 ],
 "sources": [
  "tk-aozora"
 ],
 "voices": [
  {
   "text": "お店が何軒か入っとって昭和の雰囲気溢れる商店街がなんとも言えないエモさ",
   "src": "tk-aozora"
  }
 ]
}
,
{
 "id": "chabana-kaigan",
 "cat": "spot",
 "city": "与論",
 "name": "茶花海岸",
 "q": "茶花海岸 与論島",
 "lat": 27.046,
 "lng": 128.42,
 "origins": [
  "list",
  "classic"
 ],
 "verdict": "○",
 "verdictLine": "茶花の市街地そばのビーチ。白壁の「ミコノス通り」と夕日が名物",
 "tags": [
  "ビーチ",
  "夕日",
  "茶花",
  "与論島"
 ],
 "fit": [
  "与論の中心・茶花から歩いて行ける",
  "西向きで夕日がきれい"
 ],
 "cautions": [
  "シャワーはなし（近隣施設で確認）"
 ],
 "time": "散策 30分",
 "costLine": "無料",
 "costs": [
  {
   "label": "散策",
   "jpy": 0
  }
 ],
 "sources": [
  "of-yoron-kankou"
 ]
},
{
 "id": "southern-cross",
 "cat": "spot",
 "city": "与論",
 "name": "サザンクロスセンター",
 "q": "サザンクロスセンター 与論",
 "lat": 27.043,
 "lng": 128.438,
 "origins": [
  "list",
  "classic"
 ],
 "verdict": "○",
 "verdictLine": "与論城跡の資料館＋展望台。晴れた日は沖縄本島まで見える",
 "tags": [
  "展望台",
  "資料館",
  "与論城跡",
  "絶景"
 ],
 "fit": [
  "9:30〜17:30、入館料400円",
  "映画『めがね』のロケ地グッズ展示も"
 ],
 "cautions": [
  "水曜休館。与論滞在が水曜なら行けない"
 ],
 "time": "見学 1時間",
 "costLine": "入館料 ¥400",
 "costs": [
  {
   "label": "入館料",
   "jpy": 400
  }
 ],
 "sources": [
  "of-yoron-kankou"
 ]
},
{
 "id": "hyokin",
 "cat": "food",
 "city": "与論",
 "name": "居酒屋ひょうきん（与論・茶花）",
 "q": "居酒屋ひょうきん 与論",
 "lat": 27.045,
 "lng": 128.424,
 "origins": [
  "list"
 ],
 "verdict": "○",
 "verdictLine": "茶花の地元居酒屋。郷土料理から中華まで、島の食材の豊富なメニュー",
 "tags": [
  "居酒屋",
  "郷土料理",
  "地元の飲み屋",
  "与論島"
 ],
 "fit": [
  "茶花2297-1、17:00〜24:00",
  "ソーキ煮・油ソーメン・刺身。島の酒のボトルキープも可"
 ],
 "cautions": [
  "不定休。電話予約が無難（0997-97-3557）"
 ],
 "time": "食事 1.5時間",
 "costLine": "1人 ¥3,000前後",
 "costs": [
  {
   "label": "食事と酒",
   "jpy": 3000
  }
 ],
 "sources": [
  "of-hyokin"
 ]
},
{
 "id": "ichoki-villa",
 "cat": "hotel",
 "city": "与論",
 "name": "イチョーキ・ヴィラ",
 "q": "イチョーキ・ヴィラ 与論",
 "lat": 27.038,
 "lng": 128.433,
 "origins": [
  "list"
 ],
 "verdict": "○",
 "verdictLine": "与論のコテージタイプの宿。シングル素泊まり4,800円〜",
 "tags": [
  "コテージ",
  "素泊まり",
  "格安宿",
  "与論島"
 ],
 "fit": [
  "立長195-1。空港・港・茶花市街地へのアクセスが良い",
  "プライバシー重視のコテージ型"
 ],
 "cautions": [
  "素泊まり。食事は茶花の店で",
  "料金は要再確認"
 ],
 "time": "1泊",
 "costLine": "1泊素泊まり ¥4,800〜/人",
 "costs": [
  {
   "label": "1泊・素泊まり",
   "jpy": 4800
  }
 ],
 "sources": [
  "of-ichoki"
 ]
},
  {
    "id": "kagoshima-airport",
    "cat": "move",
    "city": "鹿児島",
    "name": "鹿児島空港",
    "placeKey": "kagoshima-airport",
    "q": "鹿児島空港",
    "lat": 31.8,
    "lng": 130.722,
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "Googleマップのリストに追加された場所（詳細は確認中）"
  },
  {
    "id": "yoron-minzokumura",
    "cat": "spot",
    "city": "与論",
    "name": "与論民俗村",
    "placeKey": "yoron-minzokumura",
    "q": "与論民俗村",
    "lat": 27.025,
    "lng": 128.452,
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "Googleマップのリストに追加された場所（詳細は確認中）"
  },
  {
    "id": "yoron-joato",
    "cat": "spot",
    "city": "与論",
    "name": "与論城跡",
    "placeKey": "yoron-joato",
    "q": "与論城跡",
    "lat": 27.027,
    "lng": 128.429,
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "Googleマップのリストに追加された場所（詳細は確認中）"
  },
  {
    "id": "aoi-sangoshou",
    "cat": "food",
    "city": "与論",
    "name": "蒼い珊瑚礁",
    "placeKey": "aoi-sangoshou",
    "q": "蒼い珊瑚礁",
    "lat": 27.043,
    "lng": 128.398,
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "Googleマップのリストに追加された場所（詳細は確認中）"
  },
  {
    "id": "yoron-airport",
    "cat": "move",
    "city": "与論",
    "name": "与論空港",
    "placeKey": "yoron-airport",
    "q": "与論空港",
    "lat": 27.044,
    "lng": 128.402,
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "Googleマップのリストに追加された場所（詳細は確認中）"
  },
  {
    "id": "kuroshio-mangrove-park",
    "cat": "spot",
    "city": "奄美",
    "name": "黒潮の森マングローブパーク",
    "placeKey": "kuroshio-mangrove-park",
    "q": "黒潮の森マングローブパーク",
    "lat": 28.2596215,
    "lng": 129.4087553,
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "Googleマップのリストに追加された場所（詳細は確認中）"
  },
  {
    "id": "amami-airport",
    "cat": "move",
    "city": "奄美",
    "name": "奄美空港",
    "placeKey": "amami-airport",
    "q": "奄美空港",
    "lat": 28.4304414,
    "lng": 129.7113205,
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "Googleマップのリストに追加された場所（詳細は確認中）"
  },
  {
    "id": "ohama-kaihin-park",
    "cat": "spot",
    "city": "奄美",
    "name": "大浜海浜公園",
    "placeKey": "ohama-kaihin-park",
    "q": "大浜海浜公園",
    "lat": 28.4048555,
    "lng": 129.4548177,
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "Googleマップのリストに追加された場所（詳細は確認中）"
  },
  {
    "id": "miyako-zaki",
    "cat": "spot",
    "city": "奄美",
    "name": "宮古崎",
    "placeKey": "miyako-zaki",
    "q": "宮古崎",
    "lat": 28.385313,
    "lng": 129.3952945,
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "Googleマップのリストに追加された場所（詳細は確認中）"
  },
  {
    "id": "ryokojin-sansou",
    "cat": "hotel",
    "city": "霧島",
    "name": "旅行人山荘",
    "placeKey": "ryokojin-sansou",
    "q": "旅行人山荘",
    "lat": 31.8918171,
    "lng": 130.8196523,
    "origins": ["list"],
    "verdict": "○",
    "verdictLine": "Googleマップのリストに追加された場所（詳細は確認中）"
  }
];
window.CSRC = {
 "tk-ogura-1": {
  "id": "tk-ogura-1",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@miyazaki_tebasaki_oyazi/video/7627445695557225748",
  "title": "チキン南蛮の元祖・味のおぐら旭ヶ丘店",
  "author": "@miyazaki_tebasaki_oyazi"
 },
 "tk-ogura-2": {
  "id": "tk-ogura-2",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@souta_jimaharu/video/7648869170620140820",
  "title": "味のおぐら本店の紹介",
  "author": "@souta_jimaharu"
 },
 "tk-karamen": {
  "id": "tk-karamen",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@murataramen/video/7709429001168686357",
  "title": "桝元の辛麺（5辛＋チーズ）",
  "author": "@murataramen"
 },
 "tk-jidori": {
  "id": "tk-jidori",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@eichi__96/video/7678246782920346888",
  "title": "名前のない炭火焼（宮崎の地鶏炭火焼）",
  "author": "@eichi__96"
 },
 "tk-sogen": {
  "id": "tk-sogen",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@shoku_to_sake/video/7695375483000851732",
  "title": "炭火串処そうげん（宮崎牛イチボ炙り）",
  "author": "@shoku_to_sake"
 },
 "tk-naokichan": {
  "id": "tk-naokichan",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@miyazaki_tebasaki_oyazi/video/7303901094810356993",
  "title": "直ちゃん（鶏のたたき・1日60人限定セット）",
  "author": "@miyazaki_tebasaki_oyazi"
 },
 "tk-komurasaki": {
  "id": "tk-komurasaki",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@dyopug5tfg5w/video/7690103281326198037",
  "title": "こむらさき天文館店（鹿児島ラーメンの老舗）",
  "author": "@dyopug5tfg5w"
 },
 "tk-seraku": {
  "id": "tk-seraku",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@dj619554/video/7694807319971925269",
  "title": "世楽の黒豚・知覧茶しゃぶしゃぶ",
  "author": "@dj619554"
 },
 "tk-kura": {
  "id": "tk-kura",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@nekotaro63/video/7532795048765771015",
  "title": "黒豚ラーメン蔵（霧島）",
  "author": "@nekotaro63"
 },
 "tk-dondon": {
  "id": "tk-dondon",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@muu_kagoshima.gourmet/video/7501640623976484104",
  "title": "どんどんラーメン（チャーシューめん900円）",
  "author": "@muu_kagoshima.gourmet"
 },
 "tk-kokoro": {
  "id": "tk-kokoro",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@oricasinger/video/7487498668140989701",
  "title": "島料理こころ（鶏飯御膳1,300円）",
  "author": "@oricasinger"
 },
 "tk-minatoya": {
  "id": "tk-minatoya",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@ogino19990216/video/7391821177431395602",
  "title": "元祖鶏飯みなとや",
  "author": "@ogino19990216"
 },
 "tk-ayamaru": {
  "id": "tk-ayamaru",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@enjoy.vlog4/video/7565714258772774162",
  "title": "あやまる岬の絶景",
  "author": "@enjoy.vlog4"
 },
 "tk-yuri-1": {
  "id": "tk-yuri-1",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@nachan_photrip/video/7676470358727249170",
  "title": "百合が浜（干潮だけ現れる幻の砂浜）",
  "author": "@nachan_photrip"
 },
 "tk-yuri-2": {
  "id": "tk-yuri-2",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@popo.life_kyushu/video/7658981934709607688",
  "title": "百合ヶ浜（幻の浜）",
  "author": "@popo.life_kyushu"
 },
 "tk-yoron": {
  "id": "tk-yoron",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@at._.st_grm/video/7670504134730091797",
  "title": "与論島の海（奇跡の浜）",
  "author": "@at._.st_grm"
 },
 "tk-kokusai-1": {
  "id": "tk-kokusai-1",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@aiko214tiktok/video/7525751780689448199",
  "title": "国際通りの食べ歩き・観光まとめ",
  "author": "@aiko214tiktok"
 },
 "tk-kokusai-2": {
  "id": "tk-kokusai-2",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@nosuke_bocchi/video/7513887681600818439",
  "title": "国際通りのグルメ・観光スポット",
  "author": "@nosuke_bocchi"
 },
 "tk-kokusai-3": {
  "id": "tk-kokusai-3",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@jabber_kokusaidori/video/7430413892238511368",
  "title": "国際通りの名物グルメ",
  "author": "@jabber_kokusaidori"
 },
 "tk-nakachaya": {
  "id": "tk-nakachaya",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@hoshi_tabi_movie/video/7536537228667866375",
  "title": "中茶屋公園（桜島を間近に望む展望）",
  "author": "@hoshi_tabi_movie"
 },
 "tk-plarail": {
  "id": "tk-plarail",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@guesthouse.miyazaki/video/7684251429225237781",
  "title": "プラレールゲストハウス宮崎（夕食付き5,000円）",
  "author": "@guesthouse.miyazaki"
 },
 "tk-tsutaya": {
  "id": "tk-tsutaya",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@popo.life_kyushu/video/7619703746703936786",
  "title": "つたや旅館（海辺の隠れ家旅館）",
  "author": "@popo.life_kyushu"
 },
 "tk-kai-1": {
  "id": "tk-kai-1",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@kokorotabibito/video/7647356310987640082",
  "title": "界 霧島（霧島の温泉宿）",
  "author": "@kokorotabibito"
 },
 "tk-kai-2": {
  "id": "tk-kai-2",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@hoimi_trip/video/7690346323488410900",
  "title": "界 霧島の紹介",
  "author": "@hoimi_trip"
 },
 "tk-balinokaze": {
  "id": "tk-balinokaze",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@azu_miyatabi/video/7286059519837359362",
  "title": "バリの風（一棟貸しヴィラ・日南）",
  "author": "@azu_miyatabi"
 },
 "tk-senganen-1": {
  "id": "tk-senganen-1",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@saigou.yuki.aikagoshima/video/7696520458815982900",
  "title": "仙巌園（桜島を借景にした島津家の庭園）",
  "author": "@saigou.yuki.aikagoshima"
 },
 "tk-senganen-2": {
  "id": "tk-senganen-2",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@hero4156muj/video/7654478946972617991",
  "title": "桜島×仙巌園の絶景",
  "author": "@hero4156muj"
 },
 "tk-senganen-3": {
  "id": "tk-senganen-3",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@ron_tabi_solo/video/7697250533798710548",
  "title": "仙巌園の異人館と庭園を巡る",
  "author": "@ron_tabi_solo"
 },
 "tk-takachiho-1": {
  "id": "tk-takachiho-1",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@mi_suke_trip/video/7534655968412437780",
  "title": "高千穂峡（ボートと真名井の滝）",
  "author": "@mi_suke_trip"
 },
 "tk-takachiho-2": {
  "id": "tk-takachiho-2",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@onsentrip/video/7645092642333756693",
  "title": "高千穂峡（柱状節理の断崖）",
  "author": "@onsentrip"
 },
 "tk-takachiho-3": {
  "id": "tk-takachiho-3",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@dyplnswof7c5/video/7696403073413041428",
  "title": "高千穂峡（岩肌と碧い水の滝）",
  "author": "@dyplnswof7c5"
 },
 "tk-aoshima-jinja": {
  "id": "tk-aoshima-jinja",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@aitobuzz/video/7672236325273226514",
  "title": "青島神社（海に浮かぶ島の神社）",
  "author": "@aitobuzz"
 },
 "tk-oni": {
  "id": "tk-oni",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@kinei_go/video/7694371807838604562",
  "title": "鬼の洗濯板（干潮時に現れる波状岩）",
  "author": "@kinei_go"
 },
 "tk-kuratake": {
  "id": "tk-kuratake",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@_high_genkides/video/7504282647372352776",
  "title": "倉岳神社（天空の鳥居）",
  "author": "@_high_genkides"
 },
 "tk-areaone": {
  "id": "tk-areaone",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@yasuo_ikarashi_photo/video/7660476389102996743",
  "title": "ホテルエリアワン宮崎（駅前・フリードリンク付き）",
  "author": "@yasuo_ikarashi_photo"
 },
 "tk-green-hotel": {
  "id": "tk-green-hotel",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@miyazakisun/video/7595908705741327637",
  "title": "宮崎グリーンホテル（駐車代込み6,000円）",
  "author": "@miyazakisun"
 },
 "tk-mango-hotel": {
  "id": "tk-mango-hotel",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@miyazakisun/video/7415890372657827088",
  "title": "マンゴーホテル宮崎（無人ホテル）",
  "author": "@miyazakisun"
 },
 "tk-koko": {
  "id": "tk-koko",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@marron2111/video/7513936519535578375",
  "title": "KOKO HOTEL 鹿児島天文館",
  "author": "@marron2111",
  "ad": true
 },
 "tk-art-hotel": {
  "id": "tk-art-hotel",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@odango.journey/video/7673429235230330130",
  "title": "アートホテル鹿児島（バグレートかも）",
  "author": "@odango.journey"
 },
 "tk-plaza-tenmonkan": {
  "id": "tk-plaza-tenmonkan",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@nandemokandemo/video/7432507265816464658",
  "title": "鹿児島プラザホテル天文館（立地最強・アイス無料）",
  "author": "@nandemokandemo"
 },
 "tk-kokoro-ibusuki": {
  "id": "tk-kokoro-ibusuki",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@rikopin_travelog/video/7555798432351292680",
  "title": "指宿こころの宿（素泊まり1万円以下）",
  "author": "@rikopin_travelog"
 },
 "tk-ibusuki-seaside": {
  "id": "tk-ibusuki-seaside",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@ibusuki_seaside/video/7640053999487536391",
  "title": "指宿シーサイドホテル（公式の紹介動画）",
  "author": "@ibusuki_seaside"
 },
 "tk-kirishima-hotel": {
  "id": "tk-kirishima-hotel",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@mio_tkl/video/7696802351314767125",
  "title": "霧島ホテル（硫黄谷の大浴場・朝食バイキング）",
  "author": "@mio_tkl",
  "ad": true
 },
 "tk-longbeach": {
  "id": "tk-longbeach",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@shigetabi/video/7396552112882060562",
  "title": "ゲストハウス奄美ロングビーチⅡ（夕陽と星空）",
  "author": "@shigetabi"
 },
 "tk-en-hostel": {
  "id": "tk-en-hostel",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@en_amamii/video/7335866129937616160",
  "title": "en- Hostel & Café bar 奄美大島（ドミトリー）",
  "author": "@en_amamii"
 },
 "tk-namine": {
  "id": "tk-namine",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@viajero.kay/video/7709857586975100180",
  "title": "波音（ご飯が美味しすぎる宿・龍郷町）",
  "author": "@viajero.kay"
 },
 "tk-shima-hotel": {
  "id": "tk-shima-hotel",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@shima_hotel/video/7598480427547921672",
  "title": "Shima Hotel（与論島の宿）",
  "author": "@shima_hotel"
 },
 "tk-pricia": {
  "id": "tk-pricia",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@best_hotel_jp/video/7628845052059520264",
  "title": "プリシアリゾートヨロン（与論を代表するリゾート）",
  "author": "@best_hotel_jp"
 },
 "tk-amada": {
  "id": "tk-amada",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@yumiyumi__49/video/7567763033301290260",
  "title": "AMADA YORON（プール付きプライベートヴィラ）",
  "author": "@yumiyumi__49"
 },
 "tk-mangrove": {
  "id": "tk-mangrove",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@maki___w/video/7533810520781098248",
  "title": "黒潮の森マングローブカヌー体験",
  "author": "@maki___w"
 },
 "tk-umigame": {
  "id": "tk-umigame",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@masa.1017/video/6830786380260445442",
  "title": "海亀シュノーケリングツアー（泳げない人でも安心）",
  "author": "@masa.1017"
 },
 "tk-yuri-snorkel": {
  "id": "tk-yuri-snorkel",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@taro1784/video/7679788499666832660",
  "title": "百合ヶ浜プライベートスノーケルツアー",
  "author": "@taro1784"
 },
 "tk-yuri-3": {
  "id": "tk-yuri-3",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@jacky_top_2022/video/7489829301882227973",
  "title": "百合ヶ浜（与論島No.1観光スポット）",
  "author": "@jacky_top_2022"
 },
 "tk-skindive": {
  "id": "tk-skindive",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@skindive.yoron/video/7694627708004797714",
  "title": "スキンダイブ与論（シュノーケリング体験）",
  "author": "@skindive.yoron"
 },
 "tk-surf-1": {
  "id": "tk-surf-1",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@marink_1230/video/7508323014912576775",
  "title": "宮崎でのサーフィン体験",
  "author": "@marink_1230"
 },
 "tk-surf-2": {
  "id": "tk-surf-2",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@shiho_oct1new/video/7655166577029041415",
  "title": "宮崎でサーフィンを始める（初心者の上達記録）",
  "author": "@shiho_oct1new"
 },
 "tk-boat": {
  "id": "tk-boat",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@rinaaaaa320/video/7623018820365536513",
  "title": "高千穂峡ボート（30分・真名井の滝を間近に）",
  "author": "@rinaaaaa320"
 },
 "tk-buggy": {
  "id": "tk-buggy",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@kininarukumamoto/video/7714272208968748308",
  "title": "阿蘇ネイチャーランドのバギー体験（免許不要）",
  "author": "@kininarukumamoto"
 },
 "tk-forest-adv": {
  "id": "tk-forest-adv",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@fa_fukiagehama/video/7710569889227885842",
  "title": "フォレストアドベンチャー吹上浜（イオンモール鹿児島）",
  "author": "@fa_fukiagehama"
 },
 "tk-sakurajima-fun": {
  "id": "tk-sakurajima-fun",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@miyaaaaaaachi/video/7251896043221126402",
  "title": "桜島での楽しみ方（観光・グルメまとめ）",
  "author": "@miyaaaaaaachi"
 },
 "web-shimasoba-official": {
 "id": "web-shimasoba-official",
 "type": "web",
 "url": "https://www.shimasoba-yaeyama.jp/naha",
 "title": "島そば一番地 那覇店のご案内（公式）",
 "author": "公式サイト",
 "excerpt": "のうれんプラザ2F。10:30〜17:00（L.O.16:45）、金曜定休。製麺所直営の無添加・自家製麺の八重山そば"
},
 "web-shimasoba-tabelog": {
 "id": "web-shimasoba-tabelog",
 "type": "web",
 "url": "https://tabelog.com/okinawa/A4701/A470101/47021185/",
 "title": "島そば一番地 那覇店（食べログ）",
 "author": "食べログ",
 "excerpt": "牧志駅から徒歩約11分。那覇市樋川2-3-1 のうれんプラザ2F"
},
 "web-tamatorizaki-okinawastory": {
  "id": "web-tamatorizaki-okinawastory",
  "type": "web",
  "url": "https://www.okinawastory.jp/spot/20400902",
  "title": "玉取崎展望台（おきなわ物語）",
  "author": "沖縄観光情報",
  "excerpt": "石垣市伊原間。平久保半島の付け根から最北端の平久保崎まで一望。駐車場無料、24時間開放"
 },
 "web-mekkemon-official": {
  "id": "web-mekkemon-official",
  "type": "web",
  "url": "https://www.jf-group.co.jp/brand/mekkemon/mekkemon-shops/",
  "title": "めっけもん 店舗・営業時間一覧（公式）",
  "author": "公式サイト",
  "excerpt": "ドルフィンポート店は鹿児島市住吉町10-1。昼11:00〜15:00／夜17:00〜21:00。中央駅店・城西店・国分店など"
 },
 "web-mekkemon-tabelog": {
  "id": "web-mekkemon-tabelog",
  "type": "web",
  "url": "https://tabelog.com/kagoshima/A4601/A460101/46014192/",
  "title": "廻る寿司めっけもん ドルフィンポート店（食べログ）",
  "author": "食べログ",
  "excerpt": "いづろ通駅から約450m。予算¥2,000〜2,999。予約不可"
 },
 "web-yabukin-portal": {
  "id": "web-yabukin-portal",
  "type": "web",
  "url": "https://www.sakurajima.gr.jp/spot/4109.html",
  "title": "やぶ金（桜島観光ポータル みんなの桜島）",
  "author": "桜島観光ポータル",
  "excerpt": "桜島フェリー船内のうどん・そば屋。鹿児島港発 平日8:00〜16:40／土日祝〜17:00、桜島港発 8:25〜17:05／〜17:30。無休"
 },
 "web-yabukin-tabelog": {
  "id": "web-yabukin-tabelog",
  "type": "web",
  "url": "https://tabelog.com/kagoshima/A4601/A460101/46005615/",
  "title": "やぶ金 桜島フェリー店（食べログ）",
  "author": "食べログ",
  "excerpt": "予算〜¥999。やぶ金そば¥550など。現金のみ・予約不可"
 },
 "tk-nishitachi-walk": {
  "id": "tk-nishitachi-walk",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@hankagailover/video/7678346465801997589",
  "title": "宮崎・ニシタチ夜歩き",
  "author": "@hankagailover",
  "excerpt": "ニシタチの夜を歩き撮り。九州有数の歓楽街で、ネオンとレトロなスナックが並ぶ",
  "likes": "いいね74"
 },
 "tk-ramsey": {
  "id": "tk-ramsey",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@nishitachi__ramsey/video/7704637025462275349",
  "title": "スナックRamsey（ニシタチ）",
  "author": "@nishitachi__ramsey",
  "excerpt": "ニシタチのスナック公式。21:00〜LAST、歌・飲み放題。90分3,500円／フリータイム3,500円の記載あり",
  "likes": "いいね27"
 },
 "tk-tenmonkan-yatai": {
  "id": "tk-tenmonkan-yatai",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@__luniq.nail__/video/7673777773898517781",
  "title": "天文館・屋台村でせんべろ",
  "author": "@__luniq.nail__",
  "excerpt": "鹿児島在住の投稿者が「飲み足りなくて最近ハマってる」と語る、天文館の屋台村せんべろ",
  "likes": "いいね483"
 },
 "tk-area13": {
  "id": "tk-area13",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@popo.life_kyushu/video/7397790347356654855",
  "title": "アミューズメントバーエリア13鹿児島店",
  "author": "@popo.life_kyushu",
  "excerpt": "天文館・千日町のバー。20:00〜5:00。「3,000円で時間無制限飲み放題」は期間限定条件付きだったため要確認",
  "likes": "いいね3,225"
 },
 "tk-matsuyama-walk": {
  "id": "tk-matsuyama-walk",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@link38okinawa/video/7685263801805049095",
  "title": "那覇・松山の夜を散策",
  "author": "@link38okinawa",
  "excerpt": "国際通りから続く松山の夜。三線とネオンが輝く繁華街の雰囲気",
  "likes": "いいね35"
 },
 "tk-umami": {
  "id": "tk-umami",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@ryuryu_0608/video/7699044283168689429",
  "title": "麻婆ホルモン スタンドUMAMI＋（栄町）",
  "author": "@ryuryu_0608",
  "excerpt": "栄町市場の立ち飲み中華。安里379、18:00〜24:00。「栄町で人気の立ち飲み中華」「はしご酒おすすめ」",
  "likes": "いいね167"
 },
 "tk-blossom": {
  "id": "tk-blossom",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@ryuryu_0608/video/7664155335044730132",
  "title": "Bar BLOSSOM（桜坂）",
  "author": "@ryuryu_0608",
  "excerpt": "桜坂のバー。牧志3-8-33、19:00〜3:00。寿司が食べられるバーで日本酒が豊富",
  "likes": "いいね66"
 },
 "tk-choji": {
  "id": "tk-choji",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@okinawa_yummy/video/7597036572969684244",
  "title": "めしト肴や ちょうじ 松山店",
  "author": "@okinawa_yummy",
  "excerpt": "松山の居酒屋。ぶり出汁しゃぶが名物、釜炊きごはん0円（条件付き）。「平日でも賑わってる人気のお店」",
  "likes": "いいね744"
 },
 "tk-ocean": {
  "id": "tk-ocean",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@okinawa_yummy/video/7594348261574528276",
  "title": "Ocean Good Table（久茂地）",
  "author": "@okinawa_yummy",
  "excerpt": "久茂地の裏通りの牡蠣ビストロ。金・土は翌2:00まで。国産生牡蠣1個299円",
  "likes": "いいね2,170"
 },
 "tk-shimodori": {
  "id": "tk-shimodori",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@pasteljapanvlog/video/7406481212274937109",
  "title": "熊本最大の繁華街『下通』散策",
  "author": "@pasteljapanvlog",
  "excerpt": "サクラマチから下通へ続く賑わう街並み。熊本最大の繁華街・歓楽街の規模感が分かる",
  "likes": "いいね463"
 },
 "tk-senberoya": {
  "id": "tk-senberoya",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@naru_2233/video/7655135715658829063",
  "title": "串カツ酒場せんべろ屋（宮崎・中央通）",
  "author": "@naru_2233",
  "excerpt": "ドリンク3杯＋一品のせんべろセット1,100円を紹介",
  "likes": "再生9,510回"
 },
 "tk-roka": {
  "id": "tk-roka",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@nishitachilover/video/7377401258690219271",
  "title": "焼酎Barろ過（宮崎・中央通り）",
  "author": "@nishitachilover",
  "excerpt": "ガラス張り路面店の立ち飲みBar。宮崎県内38蔵元の焼酎を扱う",
  "likes": "いいね65"
 },
 "tk-chiyo": {
  "id": "tk-chiyo",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@mi_yawaku/video/7683473589982530823",
  "title": "お食事処ちよ（宮崎・清武町）",
  "author": "@mi_yawaku",
  "excerpt": "昼の4時間だけ営業の昔ながらの定食屋。チキン南蛮定食1,150円。開店前から車が集まる地元の名店",
  "likes": "いいね692"
 },
 "tk-sanpei": {
  "id": "tk-sanpei",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@mi_yawaku/video/7676051529853340946",
  "title": "お食事処三平（宮崎・花ケ島）",
  "author": "@mi_yawaku",
  "excerpt": "昭和の雰囲気が残る食堂。定食は600円台から、チキンカツ定食720円。地元で愛されている店",
  "likes": "いいね1,129"
 },
 "tk-odashin": {
  "id": "tk-odashin",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@dj619554/video/7687031907091090708",
  "title": "釜揚うどん織田薪本店（宮崎）",
  "author": "@dj619554",
  "excerpt": "宮崎で長く愛される釜揚うどんの店。「地元で愛され続ける理由がわかりました」",
  "likes": "いいね238"
 },
 "tk-sada": {
  "id": "tk-sada",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@higashi_kokuba/video/7570721437087010068",
  "title": "ラーメン定（国富町）",
  "author": "@higashi_kokuba",
  "excerpt": "長年受け継がれてきたスープと麺。地元の人にとって懐かしい味として定着している",
  "likes": "いいね910"
 },
 "tk-minatohare": {
  "id": "tk-minatohare",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@miyazaki_news_umk/video/7699799852670078229",
  "title": "みなと晴れ（日南）",
  "author": "@miyazaki_news_umk",
  "excerpt": "地元テレビ局UMKが紹介する日南の海鮮とチキン南蛮のボリューム満点ランチ",
  "likes": "再生2.9万回"
 },
 "tk-michishirube": {
  "id": "tk-michishirube",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@kagoshima_butiage.ch/video/7470783416045227280",
  "title": "ミチシルベ（天文館）",
  "author": "@kagoshima_butiage.ch",
  "excerpt": "「天文館で最安値！1杯99円の居酒屋」。ドリンク1杯99円、料理199円",
  "likes": "再生18.6万回"
 },
 "tk-enjoy": {
  "id": "tk-enjoy",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@__luniq.nail__/video/7673777773898517781",
  "title": "EN-JOY（天文館・屋台村）",
  "author": "@__luniq.nail__",
  "excerpt": "天文館の屋台村（千日町9-23）でせんべろを楽しむ、鹿児島在住の投稿者の動画",
  "likes": "再生2.4万回"
 },
 "tk-panakin": {
  "id": "tk-panakin",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@tuubou.no.gurume/video/7644485748640582932",
  "title": "居酒屋ぱなきん（天文館）",
  "author": "@tuubou.no.gurume",
  "excerpt": "県産食材の居酒屋（千日町2-6）。鹿児島県産豚100％のつくね、黒毛和牛の煮込み",
  "likes": "再生5.7万回"
 },
 "tk-dakkiya": {
  "id": "tk-dakkiya",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@tuubou.no.gurume/video/7663064829761965332",
  "title": "暖気家（鹿児島・春山町）",
  "author": "@tuubou.no.gurume",
  "excerpt": "「地元民がこよなく愛する拉麺屋」。石で出す麻婆あんそば、軟骨らーめんが名物",
  "likes": "いいね1,486"
 },
 "tk-suenaga": {
  "id": "tk-suenaga",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@popo.life_kyushu/video/7250432068457467154",
  "title": "味処すえなが（指宿）",
  "author": "@popo.life_kyushu",
  "excerpt": "指宿で人気の予約必須の定食屋。カツ丼、新鮮な刺身、鶏バター焼きなど",
  "likes": "再生17.2万回"
 },
 "tk-shukaku": {
  "id": "tk-shukaku",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@popo.life_kyushu/video/7507959800488054023",
  "title": "お食事処秀閣（指宿・宮ケ浜）",
  "author": "@popo.life_kyushu",
  "excerpt": "「いつ行っても満席。コスパ最強過ぎる指宿で大人気の定食屋。本当どれも安くて美味しい」",
  "likes": "いいね772"
 },
 "tk-kokutei": {
  "id": "tk-kokutei",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@grsta.tiktok/video/7690509163360685330",
  "title": "地元民に聞く熊本グルメTOP3（黒亭本店）",
  "author": "@grsta.tiktok",
  "excerpt": "地元民に聞いた熊本のおすすめ飲食店TOP3。第2位は黒亭本店の卵入りラーメン",
  "likes": "いいね821"
 },
 "tk-seto": {
  "id": "tk-seto",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@dj619554/video/7687864674838138133",
  "title": "居酒屋瀬戸（熊本）",
  "author": "@dj619554",
  "excerpt": "馬刺し・からし蓮根・一文字ぐるぐる。昭和にタイムスリップしたような店内の居酒屋",
  "likes": "いいね68"
 },
 "tk-kichi": {
  "id": "tk-kichi",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@ddsrv8/video/7707228376594943252",
  "title": "路地裏酒場KICHI（那覇・栄町）",
  "author": "@ddsrv8",
  "excerpt": "栄町の路地裏酒場。気まぐれセンベロ60分1,000円／120分1,800円",
  "likes": "再生1.1万回"
 },
 "tk-makishi": {
  "id": "tk-makishi",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@wagyu_journal/video/7203654463914085634",
  "title": "第一牧志公設市場グルメ攻略",
  "author": "@wagyu_journal",
  "excerpt": "1階で買った海鮮を2階で調理してもらう楽しみ方を紹介",
  "likes": "いいね3,504"
 },
 "tk-aozora": {
  "id": "tk-aozora",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@aritan_fukuoka/video/7327232582247124226",
  "title": "青空ショッピングセンター（宮崎）",
  "author": "@aritan_fukuoka",
  "excerpt": "昭和の雰囲気が漂うショッピングセンター。「昭和の雰囲気溢れる商店街がなんとも言えないエモさ」",
  "likes": "再生6.2万回"
 },
 "tk-nishitachi-top5": {
  "id": "tk-nishitachi-top5",
  "type": "tiktok",
  "url": "https://www.tiktok.com/@snack_joie/video/7576639757288082709",
  "title": "ニシタチ居酒屋TOP5（お客様に聞いた）",
  "author": "@snack_joie",
  "excerpt": "ニシタチのスナックのお客様から聞いた居酒屋ランキングTOP5",
  "likes": "いいね698"
 },
 "jalan-aoshima-hostel": {"author": "じゃらんnet", "id": "jalan-aoshima-hostel", "title": "青島フィッシャーマンズビーチサイドホステル＆スパのクチコミ・評判（じゃらんnet）", "type": "web", "url": "https://www.jalan.net/yad331902/kuchikomi/"},
 "jalan-areaone": {"author": "じゃらんnet", "id": "jalan-areaone", "title": "ホテルエリアワン宮崎のクチコミ（じゃらんnet）", "type": "web", "url": "https://www.jalan.net/yad322369/kuchikomi/detail_15436670/"},
 "jalan-art-kagoshima": {"author": "じゃらんnet", "id": "jalan-art-kagoshima", "title": "アートホテル鹿児島のクチコミ・評判（じゃらんnet）", "type": "web", "url": "https://www.jalan.net/yad388632/kuchikomi/"},
 "jalan-green-miyazaki": {"author": "じゃらんnet", "id": "jalan-green-miyazaki", "title": "宮崎グリーンホテルのクチコミ・評判（じゃらんnet）", "type": "web", "url": "https://www.jalan.net/yad398510/kuchikomi/"},
 "jalan-ibusuki-seaside": {"author": "じゃらんnet", "id": "jalan-ibusuki-seaside", "title": "指宿のホテルランキング（じゃらんnet）", "type": "web", "url": "https://www.jalan.net/ranking/hotel/SML_460505.html"},
 "jalan-kai-kirishima": {"author": "じゃらんnet", "id": "jalan-kai-kirishima", "title": "星野リゾート 界 霧島のクチコミ・評判（じゃらんnet）", "type": "web", "url": "https://www.jalan.net/yad360245/kuchikomi/"},
 "jalan-koko": {"author": "じゃらんnet", "id": "jalan-koko", "title": "KOKO HOTEL 鹿児島天文館のクチコミ・評判（じゃらんnet）", "type": "web", "url": "https://www.jalan.net/yad370718/kuchikomi/"},
 "jalan-kokoro-ibusuki": {"author": "じゃらんnet", "id": "jalan-kokoro-ibusuki", "title": "指宿こころの宿のクチコミ・評判（じゃらんnet）", "type": "web", "url": "https://www.jalan.net/yad362396/kuchikomi/"},
 "jalan-plaza-tenmonkan": {"author": "じゃらんnet", "id": "jalan-plaza-tenmonkan", "title": "かごしまプラザホテル天文館のクチコミ（じゃらんnet）", "type": "web", "url": "https://www.jalan.net/yad320449/kuchikomi/detail_15387592/"},
 "rakuten-mango": {"author": "楽天トラベル", "id": "rakuten-mango", "title": "マンゴーホテル宮崎のクチコミ・レビュー（楽天トラベル）", "type": "web", "url": "https://travel.rakuten.co.jp/HOTEL/191880/review.html"},
 "rakuten-richmond": {"author": "楽天トラベル", "id": "rakuten-richmond", "title": "リッチモンドホテル鹿児島金生町のクチコミ・レビュー（楽天トラベル）", "type": "web", "url": "https://travel.rakuten.co.jp/HOTEL/20548/review.html"},
 "4travel-en": {"author": "フォートラベル", "id": "4travel-en", "title": "エン ホステル&カフェバーのクチコミ（フォートラベル）", "type": "web", "url": "https://4travel.jp/dm_shisetsu_tips/14749517"},
 "gurucomi-shima": {"author": "グルコミ", "id": "gurucomi-shima", "title": "Shima Hotelの口コミ（グルコミ）", "type": "web", "url": "https://apese.net/?id=4244498"},
 "jalan-kirishima-hotel": {"author": "じゃらんnet", "id": "jalan-kirishima-hotel", "title": "霧島ホテルのクチコミ（じゃらんnet）", "type": "web", "url": "https://www.jalan.net/yad311199/kuchikomi/detail_15401871/"},
 "jalan-pricia": {"author": "じゃらんnet", "id": "jalan-pricia", "title": "プリシアリゾートヨロンのクチコミ・評判（じゃらんnet）", "type": "web", "url": "https://www.jalan.net/yad355880/kuchikomi/"},
 "lemon8-amada": {"author": "Lemon8 @otonatabi_jpn", "id": "lemon8-amada", "title": "高級ヴィラ「AMADA」宿泊記", "type": "blog", "url": "https://www.lemon8-app.com/@otonatabi_jpn/7261316845679133189?region=jp"},
 "rakuten-longbeach": {"author": "楽天トラベル", "id": "rakuten-longbeach", "title": "ゲストハウス奄美ロングビーチ２のクチコミ・レビュー（楽天トラベル）", "type": "web", "url": "https://travel.rakuten.co.jp/HOTEL/184271/review.html"},
 "rakuten-namine": {"author": "楽天トラベル", "id": "rakuten-namine", "title": "波音＜奄美大島＞のクチコミ・レビュー（楽天トラベル）", "type": "web", "url": "https://travel.rakuten.co.jp/HOTEL/177024/review.html"},
 "4travel-minatoya": {"author": "フォートラベル", "title": "みなとや クチコミ・アクセス・周辺情報｜奄美大島 - フォートラベル", "type": "web", "url": "https://4travel.jp/dm_shisetsu/10194367"},
 "4travel-yabukin": {"author": "フォートラベル", "title": "やぶ金 桜島フェリー店 クチコミ・アクセス・周辺情報｜鹿児島市 - フォートラベル", "type": "web", "url": "https://4travel.jp/dm_shisetsu/10732243"},
 "tabelog-komurasaki": {"author": "食べログ", "title": "こむらさき 天文館店 - 天文館通/ラーメン | 食べログ", "type": "web", "url": "https://tabelog.com/kagoshima/A4601/A460101/46000032/"},
 "tabelog-komurasaki-rvw": {"author": "レブルおじさん", "title": "『洗練された老舗の鹿児島ラーメン』by レブルおじさん : こむらさき 天文館店 [食べログ]", "type": "web", "url": "https://tabelog.com/kagoshima/A4601/A460101/46000032/dtlrvwlst/B529479917/"},
 "tabelog-mekkemon-rvw": {"author": "717609", "title": "廻る寿司めっけもん ドルフィンポート店の口コミ by 717609 [食べログ]", "type": "web", "url": "https://tabelog.com/kagoshima/A4601/A460101/46014192/dtlrvwlst/B532789037/"},
 "tabelog-ogura": {"author": "食べログ", "title": "味のおぐら 本店 - 宮崎/洋食 | 食べログ", "type": "web", "url": "https://tabelog.com/miyazaki/A4501/A450101/45000012/"},
 "tabelog-ogura-rvw": {"author": "わっほいなべたろう", "title": "『これが本物か、、、想像を超える美味しさ』by わっほいなべたろう : 味のおぐら 本店 [食べログ]", "type": "web", "url": "https://tabelog.com/miyazaki/A4501/A450101/45000012/dtlrvwlst/B538309076/"},
 "4travel-sakaemachi": {"author": "toshibaa45", "title": "『昭和～な飲み屋街』by toshibaa45｜栄町市場のクチコミ - フォートラベル", "type": "web", "url": "https://4travel.jp/dm_shisetsu_tips/14953776"},
 "amamitour-yoron-snorkel": {"author": "奄美ツアーズ", "title": "百合ヶ浜とウミガメ遭遇率約95%の皆田海岸近海シュノーケリングツアー | 奄美ツアーズ", "type": "web", "url": "https://amami-tour.com/plan/yoron-snorkeling245"},
 "jalan-mangrove-chaya-rvw": {"author": "shiro", "title": "マングローブ茶屋のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_guide000000185784/kuchikomi/0005859307/"},
 "jalan-yoron-bbc-rvw": {"author": "み", "title": "ウミガメ - ヨロン島ビーチボーイクラブのクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_guide000000200191/kuchikomi/0005681613/"},
 "jalan-yurigahama": {"author": "じゃらんnet", "title": "百合ヶ浜 アクセス・営業時間・料金情報 - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_46535ab2052043768/"},
 "jalan-yurigahama-rvw": {"author": "yasuaki", "title": "360度絶景の露天風呂 - 百合ヶ浜のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_46535ab2052043768/kuchikomi/0005043920/"},
 "yahoo-senberoya": {"author": "Yahoo!マップ", "title": "せんべろ屋 - 宮崎市中央通/居酒屋 | Yahoo!マップ", "type": "web", "url": "https://map.yahoo.co.jp/v3/place/KQrOFIaiP3c"},
 "jalan-chiran-rvw": {"author": "Maro", "title": "手入れが行き届く庭園で和む - 知覧武家屋敷庭園群のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_46344ad2150016962/kuchikomi/0005839814/"},
 "jalan-kirishima-rvw": {"author": "あき", "title": "とても癒される空間 - 霧島神宮のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_46449ag2130011701/kuchikomi/0005863955/"},
 "jalan-saraku-rvw": {"author": "たかな", "title": "砂むし会館「砂楽」のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_46210cc3360049272/kuchikomi/0001373941/"},
 "jalan-senganen-rvw": {"author": "アルベル", "title": "眺めが最高、これに尽きる - 仙巌園のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_46201ah2140016357/kuchikomi/0005918235/"},
 "jalan-takachiho-rvw": {"author": "リョウ", "title": "高千穂峡のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_45441ab2040005810/kuchikomi/0005842457/"},
 "jalan-aoshima-jinja-rvw": {"author": "ゆきひら", "title": "南国感溢れる神社 - 青島神社のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_45201ag2130011670/kuchikomi/0001952160/"},
 "jalan-aoshima-rvw": {"author": "まりあ", "title": "神様のお住まいでした。 - 青島のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_45201ab2050007386/kuchikomi/0004801357/"},
 "jalan-kusasenri-rvw": {"author": "Eri", "title": "渋滞していても見る価値アリ - 草千里ケ浜のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_43422ab2020125365/kuchikomi/0004912082/"},
 "jalan-sunmesse-rvw": {"author": "オオガタペンギン", "title": "会いたかったモアイ像 - サンメッセ日南のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_alikejpB001173231/kuchikomi/0004699720/"},
 "jalan-toimisaki-rvw": {"author": "あんこ", "title": "気持ち良かったです - 都井岬のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_45207ab2050007258/kuchikomi/0005907491/"},
 "jalan-udo-rvw": {"author": "まもる", "title": "散歩しながら絶景を眺めることができる - 鵜戸神宮のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_45204ag2130011678/kuchikomi/0005442146/"},
 "jalan-amami-park-rvw": {"author": "nekoneko", "title": "時間を忘れて楽しめました - 鹿児島県奄美パークのクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_46222ae3342045336/kuchikomi/0005839853/"},
 "jalan-ayamaru-rank": {"author": "rose♪", "title": "奄美大島の自然景観・絶景ランキング - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/ckg_100004/g1_22/"},
 "jalan-jomon-rvw": {"author": "るこ", "title": "縄文杉のクチコミ一覧 - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_46503ac2100008241/kuchikomi/"},
 "jalan-makishi-rvw": {"author": "マカプウちゃん", "title": "市場だけどビルにある - 第一牧志公設市場のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/gourmet/grm_guide000000161037/kuchikomi/0005838592/"},
 "jalan-tamatorizaki-rvw": {"author": "やまんぐ", "title": "景色サイコー - 玉取崎展望台のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_47207ad3350046216/kuchikomi/0005040441/"},
 "jalan-suenaga": {"author": "じゃらんnet", "title": "味処すえなが - じゃらんnet", "type": "web", "url": "https://www.jalan.net/gourmet/grm_alikejpB000325206/"},
 "tabelog-naokichan": {"author": "食べログ", "title": "直ちゃん（なおちゃん） - 延岡/食堂 | 食べログ", "type": "web", "url": "https://tabelog.com/miyazaki/A4505/A450501/45000063/"},
 "yahoo-kokoro-amami": {"author": "Yahoo!マップ", "title": "鶏飯・島料理 こころ - Yahoo!マップ", "type": "web", "url": "https://map.yahoo.co.jp/v3/place/ynOcoyoUTTg"},
 "yahoo-shimasoba": {"author": "Yahoo!マップ", "title": "島そば一番地 那覇店 - Yahoo!マップ", "type": "web", "url": "https://map.yahoo.co.jp/v3/place/NxknySaDOG-"},
 "4travel-nagabeta": {"author": "フォートラベル", "title": "長部田海床路 クチコミ・アクセス・周辺情報｜フォートラベル", "type": "web", "url": "https://4travel.jp/dm_shisetsu/11367938"},
 "jalan-jaxa-rvw": {"author": "かほ", "title": "入館無料の体感施設 - 宇宙科学技術館のクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_46502cc3290032295/kuchikomi/0004032744/"},
 "jalan-kirishima-factory-rvw": {"author": "こーみ", "title": "焼酎のできる過程が知れました - 霧島ファクトリーガーデンのクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_45202ae3342036854/kuchikomi/0005566815/"},
 "jalan-kuratake-rvw": {"author": "みやびひめ", "title": "倉岳神社のクチコミ一覧 - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_43527ag2130140220/kuchikomi/"},
 "jalan-phoenix-rvw": {"author": "なおりん", "title": "道の駅 フェニックスのクチコミ一覧 - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_45201aa1032043640/kuchikomi/page_2/"},
 "hotpepper-seraku-rvw": {"author": "あらた", "title": "世楽 セイラの口コミ | ホットペッパーグルメ", "type": "web", "url": "https://www.hotpepper.jp/strJ004470451/report/detail_om0033733677_rn20261110A02686/"},
 "tabelog-sogen-rvw": {"author": "食いしん坊公務員", "title": "炭火串処 そうげん（宗玄）の口コミ - 食べログ", "type": "web", "url": "https://tabelog.com/miyazaki/A4501/A450101/45004688/dtlrvwlst/B518535819/"},
 "yahoo-kura-ramen": {"author": "Yahoo!マップ", "title": "黒豚ラーメン蔵 - Yahoo!マップ", "type": "web", "url": "https://map.yahoo.co.jp/v3/place/GI3yqYyKruM"},
 "4travel-nakachaya": {"author": "フォートラベル", "title": "中茶屋公園 クチコミ・アクセス・周辺情報｜フォートラベル", "type": "web", "url": "https://4travel.jp/dm_shisetsu/11362640"},
 "apese-forest-adv": {"author": "グルコミ", "title": "フォレストアドベンチャー・吹上浜 - グルコミ", "type": "web", "url": "https://apese.net/?id=10730429"},
 "apese-skindive": {"author": "グルコミ", "title": "スキンダイブ与論 - グルコミ", "type": "web", "url": "https://apese.net/?id=5624638"},
 "jalan-aso-buggy-rvw": {"author": "やまんば", "title": "阿蘇を体感するならバキー - 阿蘇ネイチャーランドのクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_43422ca3370051120/kuchikomi/0005924536/"},
 "apese-area13": {"author": "グルコミ", "title": "アミューズメントバー エリア13鹿児島店 - グルコミ", "type": "web", "url": "https://apese.net/?id=10244115"},
 "blog-blossom": {"author": "那覇で食べ飲み日記２", "title": "寿司の食べられるＢａｒ ＢＬＯＳＳＯＭ〈ブロッサム〉", "type": "blog", "url": "https://hachi1967.ti-da.net/e12842006.html"},
 "hotpepper-minatohare": {"author": "てるぼうず", "title": "日南海鮮とちきん南蛮 みなと晴れの口コミ | ホットペッパーグルメ", "type": "web", "url": "https://www.hotpepper.jp/strJ004660214/report/"},
 "tabelog-ocean-rvw": {"author": "Ash1000", "title": "『再訪問』by Ash1000 : オーシャングッドテーブル 久茂地 - 食べログ", "type": "web", "url": "https://tabelog.com/okinawa/A4701/A470101/47033615/dtlrvwlst/B517196755/"},
 "4travel-miyazaki-airport": {"author": "salsalady", "title": "宮崎空港 (宮崎ブーゲンビリア空港) クチコミ・アクセス・周辺情報｜フォートラベル", "type": "web", "url": "https://4travel.jp/dm_shisetsu/10603761"},
 "jalan-kokusai-rvw": {"author": "やま", "title": "沖縄、国際通り！ - 国際通りのクチコミ - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_47201aj2200024177/kuchikomi/0001116704/"},
 "jalan-sakurajima-rvw": {"author": "サボりん", "title": "桜島のクチコミ一覧 - じゃらんnet", "type": "web", "url": "https://www.jalan.net/kankou/spt_46302ab2010003929/kuchikomi/"},
 "kyt-enjoy": {"author": "KYT鹿児島讀賣テレビ", "title": "かごしまソロ活 #215 EN-JOY(エンジョイ)", "type": "web", "url": "https://www.kyt-tv.com/sorokatsu/20250814-215/"},
 "yahoo-dondon": {"author": "Yahoo!マップ", "title": "どんどんラーメン - Yahoo!マップ", "type": "web", "url": "https://map.yahoo.co.jp/v3/place/EXJNiYT6S2E"},
 "of-hyokin": {
  "id": "of-hyokin",
  "type": "official",
  "url": "https://www.yorontou.info/spot/5135.html",
  "title": "居酒屋ひょうきん｜ヨロン島観光ガイド",
  "author": "ヨロン島観光協会",
  "excerpt": "与論町茶花2297-1。17:00〜24:00、不定休。郷土料理から沖縄料理、中華まで種類豊富なメニューが人気。ソーキ煮・油ソーメン・もずくソーメン・刺身"
 },
 "of-yoron-kankou": {
  "id": "of-yoron-kankou",
  "type": "official",
  "url": "https://www.kagoshima-kankou.com/feature/shimatabi/yoron",
  "title": "与論島特集｜鹿児島県観光サイト かごしまの旅",
  "author": "鹿児島県観光サイト",
  "excerpt": "サザンクロスセンター最上階は展望台で晴れた日は沖縄本島北部まで360度。茶花海岸は島一番の繁華街近く、白壁が続く「ミコノス通り」"
 },
 "of-ichoki": {
  "id": "of-ichoki",
  "type": "web",
  "url": "https://www.jac.co.jp/tourism/yoron/hotel.html",
  "title": "与論の宿泊｜日本エアコミューター",
  "author": "JAC",
  "excerpt": "イチョーキ・ヴィラ: 2016年オープンのコテージ。与論町立長195-1。空港・港・茶花市街地へのアクセスが良い。シングル4,800円〜（素泊まり）"
 }
};
