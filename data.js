// Okayu 予約ページ データ
// 公開ドメイン: okayu-hair.jp（決定済み・購入は別途）
// 空きの出し方: slots にある具体枠（◎◯△）を時間と一緒に表示し、
// 枠のない未来日は「―（空き枠なし・相談は可能）」と表示します。定休日（第2・第4月曜）と年末年始休みは
// 自動判定されます。例外は closedDates（臨時休業）/ openDates（定休日の臨時営業）で調整。
// 具体枠を更新するときは slots を編集し、updatedAt を更新日に書き換えてください。
window.OKAYU_DATA = {
  updatedAt: "2026-12-12",

  config: {
    domain: "okayu-hair.jp",
    // 公式LINE送信URL（アカウントID @lfn9429j 確定済み）
    lineUrl: "https://line.me/R/oaMessage/@lfn9429j/",
    // 公式LINE友だち追加URL（アクセス欄のボタン用）
    lineAddUrl: "https://lin.ee/N2FJd6F",
    instagramUrl: "https://www.instagram.com/okayu_okayu_/",
    instagramId: "@okayu_okayu_",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=SLASH%E6%9C%AC%E5%BA%97+%E5%A7%AB%E8%B7%AF%E5%B8%82%E8%A5%BF%E4%BA%8C%E9%9A%8E%E7%94%BA121"
  },

  // カレンダーに表示する月
  months: [
    { year: 2026, month: 12 },
    { year: 2027, month: 1 },
    { year: 2027, month: 2 },
    { year: 2027, month: 3 }
  ],

  // 空き枠（◎ ブリーチ可能枠 / ◯ ブリーチなしカットカラー枠 / △ カット・トリートメント枠）
  slots: [
    {
        "date": "2026-12-17",
        "symbol": "◯",
        "times": [
            "9:00"
        ],
        "note": "ブリーチなしカットカラー"
    },
    {
        "date": "2026-12-17",
        "symbol": "△",
        "times": [
            "10:00"
        ]
    },
    {
        "date": "2026-12-25",
        "symbol": "◎",
        "times": [
            "15:00"
        ],
        "note": "12月でブリーチができるのはこの枠だけです。"
    },
    {
        "date": "2026-12-29",
        "symbol": "◯",
        "times": [
            "17:30"
        ]
    },
    {
        "date": "2027-01-09",
        "symbol": "◯",
        "times": [
            "9:00"
        ]
    },
    {
        "date": "2027-01-10",
        "symbol": "◯",
        "times": [
            "18:00"
        ]
    },
    {
        "date": "2027-01-13",
        "symbol": "◎",
        "times": [
            "10:00",
            "14:30"
        ]
    },
    {
        "date": "2027-01-14",
        "symbol": "◎",
        "times": [
            "10:00",
            "13:00"
        ]
    },
    {
        "date": "2027-01-16",
        "symbol": "◎",
        "times": [
            "15:30"
        ]
    },
    {
        "date": "2027-01-17",
        "symbol": "◎",
        "times": [
            "10:00"
        ]
    },
    {
        "date": "2027-01-20",
        "symbol": "◎",
        "times": [
            "10:00"
        ]
    },
    {
        "date": "2027-01-22",
        "symbol": "◎",
        "times": [
            "13:00"
        ]
    },
    {
        "date": "2027-01-24",
        "symbol": "◎",
        "times": [
            "10:00"
        ]
    },
    {
        "date": "2027-01-26",
        "symbol": "◎",
        "times": [
            "10:00"
        ]
    },
    {
        "date": "2027-01-27",
        "symbol": "◎",
        "times": [
            "13:00"
        ]
    },
    {
        "date": "2027-01-29",
        "symbol": "◎",
        "times": [
            "13:00"
        ]
    },
    {
        "date": "2027-01-30",
        "symbol": "◎",
        "times": [
            "15:00"
        ]
    },
    {
        "date": "2027-01-31",
        "symbol": "◎",
        "times": [
            "10:00"
        ]
    },
    {
        "date": "2027-02-02",
        "symbol": "◎",
        "times": [
            "10:00",
            "13:30"
        ]
    },
    {
        "date": "2027-02-05",
        "symbol": "◎",
        "times": [
            "9:00"
        ]
    },
    {
        "date": "2027-02-06",
        "symbol": "◎",
        "times": [
            "14:30"
        ]
    },
    {
        "date": "2027-02-07",
        "symbol": "◎",
        "times": [
            "11:00"
        ]
    }
],

  // 定休日（第2・第4月曜日）は app.js が自動判定します。
  // closedDates は臨時休業などの追加の休み、openDates は定休日の臨時営業（例外）です。
  closedDates: [],
  openDates: [],

  // 年末年始休み（12/31〜1/5）
  newYearDates: [
    "2026-12-31",
    "2027-01-01",
    "2027-01-02",
    "2027-01-03",
    "2027-01-04",
    "2027-01-05"
  ],

  // 希望メニュー（bleach: true のものは生成文面で「＋トリートメント」が自動付加されます）
  menus: [
    { label: "1ブリーチ＋カラー", bleach: true },
    { label: "2ブリーチ＋カラー", bleach: true },
    { label: "ブリーチなしカラー", bleach: false },
    { label: "カット＋カラー", bleach: false },
    { label: "カット", bleach: false },
    { label: "トリートメント", bleach: false },
    { label: "相談したい", bleach: false }
  ],

  // 料金
  prices: [
    { group: "カット", name: "カット（社会人）", badge: "", detail: "カット＋シャンプーブロー込み", price: "¥6,600", duration: "1時間半" },
    { group: "カット", name: "カット（学生）", badge: "", detail: "カット＋シャンプーブロー込み", price: "¥5,000", duration: "1時間半" },
    { group: "カット", name: "前髪カット", badge: "", detail: "前髪のみのカット", price: "¥1,100", duration: "" },
    { group: "カット", name: "メンテナンスカット", badge: "", detail: "毛先の整え・量の調整", price: "¥3,300", duration: "" },
    { group: "カラー", name: "ブリーチなしカラー＋トリートメント", badge: "", detail: "カラー＋トリートメント＋シャンプーブロー込み", price: "¥15,400〜", duration: "2時間" },
    { group: "カラー", name: "カット＋ブリーチなしカラー", badge: "", detail: "カット＋カラー＋シャンプーブロー込み", price: "¥19,800〜", duration: "2時間半〜3時間" },
    { group: "カラー", name: "1ブリーチ＋カラー＋トリートメント", badge: "人気No.1 / おすすめ", detail: "ケアブリーチ＋カラー＋トリートメント＋シャンプーブロー込み", price: "¥25,300〜", duration: "4時間半〜5時間" },
    { group: "カラー", name: "2ブリーチ＋カラー＋トリートメント", badge: "", detail: "ケアブリーチ2回＋カラー＋トリートメント＋シャンプーブロー込み", price: "¥34,100〜", duration: "5時間半〜6時間半" },
    { group: "オプション", name: "デザインカラー", badge: "", detail: "インナーカラー・裾カラーなど", price: "¥3,300〜", duration: "" },
    { group: "オプション", name: "塩基・特殊カラー", badge: "", detail: "塩基性カラー・特殊カラー", price: "要相談", duration: "" },
    { group: "トリートメント", name: "4 Step treatment", badge: "", detail: "4ステップトリートメント", price: "¥4,400〜", duration: "" },
    { group: "トリートメント", name: "髪質改善 ベーシック", badge: "", detail: "髪質改善トリートメント", price: "¥8,800〜", duration: "" },
    { group: "トリートメント", name: "美髪整形 PRO", badge: "", detail: "美髪整形トリートメント", price: "¥10,000〜", duration: "" },
    { group: "トリートメント", name: "美髪整形 ベーシック", badge: "", detail: "美髪整形トリートメント", price: "¥14,300〜", duration: "" },
    { group: "追加料金", name: "ロング料金", badge: "", detail: "鎖骨下〜胸上 ¥1,100／胸下〜腰上 ¥2,200／腰下 ¥3,300", price: "+¥1,100〜3,300", duration: "" },
    { group: "追加料金", name: "シャンプーブロー代", badge: "", detail: "単品メニューの場合", price: "+¥2,200", duration: "" }
  ],
  priceNotes: [
    "※ 料金は髪の履歴・長さ・毛量により変わるため、カウンセリング時に確定します。「〜」表記は目安です。正確な金額は事前カウンセリング（DMで履歴を確認）でお伝えしますので、まずはお気軽にご相談ください。",
    "※ 単品メニューの場合は、シャンプーブロー代とロング料金が別途かかります。",
    "※ お支払い方法：クレジットカード／現金のみ"
  ],

  // ブリーチ回数の目安ガイド（毛束実験シリーズの知見に基づく目安）
  bleachGuide: {
    intro: "「この色はブリーチ何回でできる？」——Okayuは毛束で実際に染めて検証する実験をInstagramで発信しています。その知見をもとに、色系統ごとの目安をまとめました。",
    rows: [
      { family: "中明度カラー", examples: "チャイラテ系・チョコレートブラウン・暗めベージュ", count: "0〜1回", menu: "ブリーチなしカラー＋トリートメント ¥15,400〜 ／ 1ブリーチ＋カラー＋トリートメント ¥25,300〜" },
      { family: "ベージュ・ミルクティー系（明るめ）", examples: "ミルクティーベージュ・ハニーベージュ・ミルキーベージュ", count: "1〜2回", menu: "1ブリーチ＋カラー＋トリートメント ¥25,300〜 ／ 2ブリーチ＋カラー＋トリートメント ¥34,100〜" },
      { family: "ピンク・ラベンダー・コーラル等の淡い暖色", examples: "コーラルピンク・ピンクラベンダー・ピンクベージュ", count: "1〜2回", menu: "1ブリーチ＋カラー＋トリートメント ¥25,300〜 ／ 2ブリーチ＋カラー＋トリートメント ¥34,100〜" },
      { family: "ブルー・ミント・ターコイズ等の寒色", examples: "ブルー・ミントグリーン・ミントブルー", count: "1〜2回", menu: "1ブリーチ＋カラー＋トリートメント ¥25,300〜 ／ 2ブリーチ＋カラー＋トリートメント ¥34,100〜" },
      { family: "シルバー・ホワイト系、抜きっぱなしブロンド", examples: "シルバーグレージュ・シルバーミルクティー・抜きっぱなしブロンド", count: "2回〜", menu: "2ブリーチ＋カラー＋トリートメント ¥34,100〜" },
      { family: "インナーカラー・グラデーション（部分）", examples: "インナーカラー・グラデーション・多色デザイン", count: "部分ブリーチ1回〜", menu: "カウンセリングでご案内" }
    ],
    notes: [
      "※ あくまで目安です。必要な回数は、黒染め・暗染め・セルフカラー・縮毛矯正などの履歴や、現在の明るさによって変わります。正確な回数と料金はカウンセリングで確定します。",
      "※ 淡い色ほど、土台を明るく抜く必要があります。履歴によっては、髪への負担を考えて段階を分けて明るくしていくご提案になる場合があります。"
    ],
    experimentLinks: [
      { label: "毛束実験『1ブリーチ』編", url: "https://www.instagram.com/reel/DcijjCMCllY/" },
      { label: "毛束実験『2ブリーチ』編", url: "https://www.instagram.com/reel/DcvWFqBi5on/" },
      { label: "毛束実験『3ブリーチ』編", url: "https://www.instagram.com/reel/DdJF_9cBrH8/" }
    ]
  },

  // ビフォーアフター（施術記録リール）
  beforeAfter: {
    intro: "左が施術前、右が仕上がりです。実際の施術の様子は、下のリールでもご覧いただけます。",
    sliders: [
      { before: "photos/ba3-design-before.jpg", after: "photos/ba3-design-after.jpg", label: "黒髪ロング → デザイン×ハイトーン", note: "2ブリーチで、色落ちしても可愛いハイトーンに", url: "https://www.instagram.com/reel/DWJDrxrBcxA/" },
      { before: "photos/ba3-blonde-before.jpg", after: "photos/ba3-blonde-after.jpg", label: "10年ぶりのカラー → 抜きっぱなしブロンド", note: "暗いロングから、傷みを抑えたブロンドへ", url: "https://www.instagram.com/reel/DXRDEYDhGWO/" },
      { before: "photos/ba3-pink-before.jpg", after: "photos/ba3-pink-after.jpg", label: "縮毛矯正履歴 → ピンクベージュ", note: "毛状態を見ながらブリーチして、色落ちはベージュ寄りに", url: "https://www.instagram.com/reel/DX6d8uxP94-/" }
    ],
    reels: [
      { title: "黒髪ロングからデザイン×ハイトーン", note: "20cmカット＋2ブリーチの大変身", img: "photos/reel-design-v3.jpg", url: "https://www.instagram.com/reel/DWJDrxrBcxA/" },
      { title: "10年ぶりのカラーで抜きっぱなしブロンド", note: "10年ぶりのカラーでも、傷みを抑えて", img: "photos/reel-blonde-v3.jpg", url: "https://www.instagram.com/reel/DXRDEYDhGWO/" },
      { title: "暗髪から念願のミルクティー", note: "カウンセリングから仕上がりまで", img: "photos/reel-milktea-v3.jpg", url: "https://www.instagram.com/reel/DWd4_SdjwcC/" },
      { title: "ムラ修正＋ピンク", note: "根元のムラを整えてピンクベージュに", img: "photos/reel-mura-v3.jpg", url: "https://www.instagram.com/reel/DYjwl4avMpH/" },
      { title: "縮毛矯正履歴でもブリーチできます", note: "毛状態を見ながら、無理のないブリーチ", img: "photos/reel-straight-v3.jpg", url: "https://www.instagram.com/reel/DX6d8uxP94-/" },
      { title: "黒染め・縮毛矯正履歴からのご相談", note: "バレない範囲の提案から、仕上がりまで", img: "photos/reel-dark-v3.jpg", url: "https://www.instagram.com/reel/DZZkmoBBiZR/" }
    ]
  },

  // FAQ
  faqs: [
    { q: "ブリーチは初めてでも大丈夫ですか？", a: "大丈夫です。施術前にプレカウンセリングで髪の状態と履歴をしっかり確認してから、無理のない計画をご提案します。履歴を先に送っていただくと当日のご案内がスムーズです。" },
    { q: "他店で断られた髪でも相談できますか？", a: "はい、ご相談いただけます。黒染め・暗染め履歴からのハイトーンが得意分野です。状態によっては段階を分けて明るくしていくご提案になる場合もありますが、まずは履歴を添えてご連絡ください。" },
    { q: "このページから予約は確定しますか？", a: "いいえ、このページは「ご希望の送信」用です。作られた文面をLINEまたはInstagramのDMで送っていただき、Okayuからの返信をもってご予約が確定します。" },
    { q: "希望の日時が空き枠にない場合は？", a: "◎◯△が現在ご案内できる空き枠です。記号のない日は基本的に空き枠がありませんが、キャンセルなどで空く場合もあるため、ご希望日があればご相談ください。ただし、ご案内できない場合も多いです。定休日（第2・第4月曜日）と年末年始休み（12/31〜1/5）は受け付けていません。" },
    { q: "施術はマンツーマンですか？", a: "はい、完全マンツーマンです。カウンセリングから仕上げまでOkayuが一貫して担当します。" },
    { q: "施術時間はどれくらいかかりますか？", a: "基本の目安は、1ブリーチ 4時間半〜5時間、カット 1時間半、トリートメント（髪質改善）1時間半、ブリーチなしカラー 2時間、カット＋カラー（ブリーチなし） 2時間半〜3時間です。髪の履歴や長さで前後しますので、当日は余裕を持ってお越しください。詳しくは「施術の流れ」タブの所要時間の目安をご覧ください。" },
    { q: "ロング料金や追加料金はかかりますか？", a: "ロング料金は毛量や長さにより +¥1,100〜3,300 です。トリートメントなどの単品メニューの場合は、シャンプーブロー代 +¥2,200 とロング料金が別途かかります。正確な金額はカウンセリング時にご案内します。" },
    { q: "ブリーチは何回必要ですか？", a: "なりたい色と現在の髪の明るさ・履歴で変わります。中明度のカラーはブリーチなし〜1回、明るめのベージュ・ミルクティー系は1〜2回、シルバー系や抜きっぱなしブロンドは2回以上が目安です。詳しくは料金タブの「ブリーチ回数の目安ガイド」をご覧ください。Okayuは毛束で実際に染めて検証する実験も発信しています。正確な回数は履歴を伺ってカウンセリングで確定します。" },
    { q: "色落ちはどうなりますか？", a: "色は少しずつ抜けていきますが、Okayuは「色落ちの過程も綺麗に見える」ことを考えて色を設計しています。施術スタイルの各写真には、色落ち後の色味の目安も載せています。色落ちの好み（黄みを抑えたい、柔らかく落ちてほしい等）があれば、カウンセリングで教えてください。" },
    { q: "ムラサキシャンプーは必要ですか？", a: "色によっては必要な場合もあります。色落ちの過程も綺麗に見えるように設計しているので、あなたの色に合うかどうかは仕上げの際にご案内します。" },
    { q: "メンテナンスの周期はどれくらいですか？", a: "ブリーチのメンテナンスは1.5〜2ヶ月以内が目安です。根元が伸びすぎると境目が目立ちやすくなります。オンカラーのみのメンテナンスでも可愛く保てますので、周期に合わせてご相談ください。" },
    { q: "セルフカラーをしていても大丈夫ですか？", a: "大丈夫です。セルフカラーの履歴があると色の抜け方にムラが出やすいため、履歴を正直に教えていただけると助かります。ムラ修正の実例もInstagramで発信しています。まずは現在の髪の写真と履歴を添えてご相談ください。" },
    { q: "職場で怒られない範囲で攻めたいのですが…", a: "もちろんご相談ください。「ギリギリを攻めたい」というご相談は、Okayuの『リアルカウンセリング』でも多いテーマです。インナーカラーや中明度カラーなど、職場のルールに合わせた提案ができます。フォームの備考欄に職場の条件を書いていただけるとスムーズです。" },
    { q: "キャンセルや変更はできますか？", a: "キャンセル・変更は基本的には承っておりません。ご予約の変更は原則1回までです。やむを得ない場合、3日前〜前日は施術予定料金の50%、当日・無断キャンセルは100%のキャンセル料金をいただいております。詳しくはアクセス欄のキャンセルポリシーをご確認ください。" }
  ],

  // アクセス
  access: {
    shopName: "SLASH本店",
    address: "〒670-0901 兵庫県姫路市西二階町121番地 Mep大手前ビル2F",
    route: "JR姫路駅・山陽姫路駅から徒歩約7分",
    hours: "10:00〜20:00",
    hoursNote: "最終受付はメニューにより異なります。ブリーチは長時間のため、早めの枠がおすすめです。",
    closed: "第2・第4月曜日 / 年末年始休み：12/31〜1/5",
    mapEmbedUrl: "https://www.google.com/maps?q=SLASH%E6%9C%AC%E5%BA%97+%E5%A7%AB%E8%B7%AF%E5%B8%82%E8%A5%BF%E4%BA%8C%E9%9A%8E%E7%94%BA121&output=embed",
    directions: [
      "JR姫路駅・山陽姫路駅から徒歩約7分です。",
      "SLASH本店は Mep大手前ビル2F です。ビル入口から2階へお上がりください。",
      "道に迷われた場合は、公式LINEまたはInstagramのDMでご連絡ください。Instagramのハイライトにも道案内動画があります。"
    ],
    cancelPolicyFull: {
      intro: [
        "キャンセル・変更は基本的には承っておりません。他のお客様のご迷惑となる場合もございますので、ご予約の変更は原則1回までとさせていただいております。",
        "やむを得ない場合は、以下のキャンセル料金をいただいております。"
      ],
      rows: [
        ["7日前〜4日前", "変更はご相談ください"],
        ["3日前〜前日", "施術予定料金の50%"],
        ["当日・無断キャンセル", "施術予定料金の100%"]
      ],
      notes: [
        "※体調不良等のやむを得ない場合でも、キャンセル料金が発生することがあります。",
        "マンツーマンで施術させていただいており、1日数名限定の完全予約制となっております。ご予約枠はお客様のために確保しておりますので、大幅に遅れられる場合や直前のキャンセルなどに関しては別途料金が発生します。ご案内できる場合もございますので、遅れる場合はなるべく早めにご連絡いただけると嬉しいです。メニュー変更も分かり次第ご連絡いただけると嬉しいです。",
        "無断キャンセルに関しては、悪質な場合、法的措置を取らせていただく場合もありますのでご承ください。"
      ],
      closing: "以上をご理解いただいた上で、ご予約をお願いいたします。"
    },
    cancelPolicy: [
      "キャンセル・日時変更は、できるだけお早めに公式LINEまたはInstagramのDMでご連絡ください。",
      "ブリーチ施術は長時間の枠を確保しているため、1週間以内の変更・キャンセルは特に早めのご連絡をお願いしています。",
      "当日遅れる場合も、ご連絡いただけると助かります。"
    ],
    notes: [
      "※ ご来店の際は、事前に送っていただいた履歴をもとにカウンセリングを行います。"
    ]
  },

  // 施術の流れ
  flowSteps: [
    { title: "ご希望を送る", body: "このページのフォームで送信用の文面を作り、公式LINEまたはInstagramのDMで送ってください。" },
    { title: "Okayuからの返信で確定", body: "内容を確認して返信します。ご予約はこの返信をもって確定します。" },
    { title: "プレカウンセリング", body: "ご来店前に、髪の履歴やご希望のスタイルをDMで確認します。履歴を先に送っていただくとスムーズです。" },
    { title: "ご来店・カウンセリング", body: "当日の髪の状態を見て、無理のない施術計画と料金をご案内します。" },
    { title: "施術・仕上げ", body: "完全マンツーマンで、カウンセリングから仕上げまでOkayuが担当します。仕上げにスタイリングのコツもお伝えします。" }
  ],
  durations: [
    { name: "1ブリーチ＋カラー", time: "4時間半〜5時間" },
    { name: "2ブリーチ＋カラー", time: "5時間半〜6時間半" },
    { name: "ブリーチなしカラー", time: "2時間" },
    { name: "カット＋カラー（ブリーチなし）", time: "2時間半〜3時間" },
    { name: "カット", time: "1時間半" },
    { name: "トリートメント（髪質改善）", time: "1時間半" }
  ],

  // 施術スタイル写真（Instagram @okayu_okayu_ の投稿より使用許可済み）
  // url は対応するInstagram投稿へのリンク
  // family: 色系統グループ / fade: 色落ち後の色味の目安（傾向であり、髪の状態で変わります）
  photoFamilies: ["ベージュ・ミルクティー系", "ピンク・暖色系", "寒色系", "デザイン・インナー系"],
  photos: [
    { src: "photos/blonde-v3.jpg", alt: "抜きっぱなしブロンド", caption: "抜きっぱなしブロンド", family: "ベージュ・ミルクティー系", fade: "色を入れていない分、色落ちの変化が少なく、明るいブロンドのまま楽しめます", url: "https://www.instagram.com/p/Df31GIsvGNL/" },
    { src: "photos/milktea-beige-v3.jpg", alt: "王道ミルクティーベージュ", caption: "王道ミルクティーベージュ", family: "ベージュ・ミルクティー系", fade: "色落ちも黄味が気になりにくく人気です！", url: "https://www.instagram.com/p/DgZsmD7T87r/" },
    { src: "photos/chocolate-brown-v3.jpg", alt: "チョコレートブラウン", caption: "チョコレートブラウン", family: "ベージュ・ミルクティー系", fade: "大きな変化は少なく、少しずつ明るさが戻る程度で長く楽しめます", url: "https://www.instagram.com/p/DfwyXNQCQKA/" },
    { src: "photos/khaki-greige-v3.jpg", alt: "カーキグレージュ", caption: "カーキグレージュ", family: "ベージュ・ミルクティー系", fade: "カーキ感が抜けて、グレージュ寄りの落ち着いた色味に", url: "https://www.instagram.com/p/Dge0psuC_uI/" },
    { src: "photos/silver-greige-v3.jpg", alt: "シルバーグレージュ", caption: "シルバーグレージュ", family: "ベージュ・ミルクティー系", fade: "シルバー感が抜けて、ベージュ寄りの柔らかい色味に", url: "https://www.instagram.com/p/DfTChaOz9yU/" },
    { src: "photos/pink-beige-v3.jpg", alt: "ピンクベージュ", caption: "ピンクベージュ", family: "ピンク・暖色系", fade: "ピンク感が薄れて、ベージュのニュアンスが残ります", url: "https://www.instagram.com/p/Df_4EhSiqzr/" },
    { src: "photos/coral-pink-v3.jpg", alt: "コーラルピンク", caption: "コーラルピンク", family: "ピンク・暖色系", fade: "ピンクが抜けて、ベージュ寄りの柔らかい色味に", url: "https://www.instagram.com/p/DgCSjb0iF-P/" },
    { src: "photos/pink-lavender-v3.jpg", alt: "ピンクラベンダー", caption: "ピンクラベンダー", family: "ピンク・暖色系", fade: "ラベンダーの紫みが抜けて、ピンクベージュ寄りに", url: "https://www.instagram.com/p/Dfjjn1IiAX0/" },
    { src: "photos/apricot-beige-v3.jpg", alt: "アプリコットベージュ", caption: "アプリコットベージュ", family: "ピンク・暖色系", fade: "オレンジ感が薄れて、ベージュ寄りの柔らかい色味に", url: "https://www.instagram.com/p/DfcNTV-PubI/" },
    { src: "photos/vivid-blue-v3.jpg", alt: "ブルー", caption: "ブルー", family: "寒色系", fade: "青みが抜けて、グリーン〜グレー寄りに変化していく傾向です", url: "https://www.instagram.com/p/DfuFBwNCJnH/" },
    { src: "photos/mint-green-v3.jpg", alt: "ミントグリーン", caption: "ミントグリーン", family: "寒色系", fade: "ミント感が抜けて、グレー寄りの淡い色味に", url: "https://www.instagram.com/p/DdlLWAXicwb/" },
    { src: "photos/turquoise-blue-v3.jpg", alt: "ターコイズブルー", caption: "ターコイズブルー", family: "寒色系", fade: "青緑が抜けて、グリーン〜グレー寄りに", url: "https://www.instagram.com/p/DcTxd2PvTWS/" },
    { src: "photos/silver-lavender-v3.jpg", alt: "シルバーラベンダー", caption: "シルバーラベンダー", family: "寒色系", fade: "紫みが抜けて、シルバー〜グレージュ寄りに", url: "https://www.instagram.com/p/DevsT2qvc6S/" },
    { src: "photos/autumn-purple-v3.jpg", alt: "パープル", caption: "パープル", family: "寒色系", fade: "紫みが抜けて、グレージュ寄りの落ち着いた色味に", url: "https://www.instagram.com/p/DdQuxCACiUA/" },
    { src: "photos/wine-red-v3.jpg", alt: "インナーカラー×ワインレッド", caption: "インナーカラー×ワインレッド", family: "デザイン・インナー系", fade: "赤みが少しずつ抜けて、ブラウン寄りの落ち着いた色味に", url: "https://www.instagram.com/p/DgmjKUbCov6/" },
    { src: "photos/chailatte-1-v3.jpg", alt: "中明度カラー（チャイラテ系）", caption: "中明度カラー（チャイラテ系）", family: "ベージュ・ミルクティー系", fade: "中明度は色落ちの変化が少なく、こっくりした色味を長く楽しめます", url: "https://www.instagram.com/p/DdTi6pQqj7X/" },
    { src: "photos/chailatte-2-v3.jpg", alt: "中明度カラー（こっくりミルクティー）", caption: "中明度カラー（こっくりミルクティー）", family: "ベージュ・ミルクティー系", fade: "アッシュに寄りすぎないミルクティーの色味が、少しずつ柔らかくなっていきます", url: "https://www.instagram.com/p/DfbH3TvvMNe/" },
    { src: "photos/honey-beige-v3.jpg", alt: "ハニーベージュ", caption: "ハニーベージュ", family: "ベージュ・ミルクティー系", fade: "オレンジ感が強くなりすぎないよう設計。色落ちはベージュ寄りに", url: "https://www.instagram.com/p/DfO7iRCi9UV/" },
    { src: "photos/milky-beige-v3.jpg", alt: "ミルキーベージュ", caption: "ミルキーベージュ", family: "ベージュ・ミルクティー系", fade: "茶色味が強くならないミルキーな色味。色落ちはベージュ寄りに", url: "https://www.instagram.com/p/DfBteMaTB-P/" },
    { src: "photos/silver-beige-v3.jpg", alt: "シルバーベージュ", caption: "シルバーベージュ", family: "ベージュ・ミルクティー系", fade: "色落ちの過程も可愛く、ベージュ寄りに変化していきます", url: "https://www.instagram.com/p/DcBuIGdiC4A/" },
    { src: "photos/silver-milktea-v3.jpg", alt: "シルバーミルクティー", caption: "シルバーミルクティー", family: "ベージュ・ミルクティー系", fade: "色落ちはホワイトブロンドに。綺麗に落ちていくのが人気の理由です", url: "https://www.instagram.com/p/Dbwn0dvPdTc/" },
    { src: "photos/pink-to-blonde-v3.jpg", alt: "ピンクからのイメチェンブロンド", caption: "ピンクからのイメチェンブロンド", family: "ベージュ・ミルクティー系", fade: "ブロンドの土台なので、次は別の色にもチェンジしやすい状態です", url: "https://www.instagram.com/p/Df31L7cPB25/" },
    { src: "photos/vivid-red-v3.jpg", alt: "赤", caption: "赤", family: "ピンク・暖色系", fade: "赤みが抜けて、オレンジ〜ブラウン寄りに", url: "https://www.instagram.com/p/DazevRzvhMX/" },
    { src: "photos/silver-purple-v3.jpg", alt: "シルバーパープル", caption: "シルバーパープル", family: "寒色系", fade: "色落ち後も綺麗な色味を楽しめるシルバー系です", url: "https://www.instagram.com/p/Da2zhHLPaQs/" },
    { src: "photos/mint-blue-v3.jpg", alt: "ミントブルー", caption: "ミントブルー", family: "寒色系", fade: "色落ちはミントグリーン系に。過程まで考えて色を入れています", url: "https://www.instagram.com/p/DbyDvoiiaXo/" },
    { src: "photos/gradation-v3.jpg", alt: "グラデーション", caption: "グラデーション", family: "デザイン・インナー系", fade: "毛先の色から抜けていくため、グラデーションの境目が柔らかくなります", url: "https://www.instagram.com/p/Dc3ASwIKpJh/" },
    { src: "photos/inner-color-v3.jpg", alt: "インナーカラー", caption: "インナーカラー", family: "デザイン・インナー系", fade: "インナーの色が抜けても、表面は落ち着いたまま楽しめます", url: "https://www.instagram.com/p/Dcp116FiIw9/" },
    { src: "photos/multi-design-v3.jpg", alt: "多色デザインカラー", caption: "多色デザインカラー", family: "デザイン・インナー系", fade: "色ごとに抜け方が違うため、変化の過程も楽しめるデザインです", url: "https://www.instagram.com/p/DapQI9kPTiw/" }
  ]
};
