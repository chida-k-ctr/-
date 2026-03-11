import { Type } from "@google/genai";

export interface Question {
  id: number;
  text: string;
  axis: 'AB' | 'KR' | 'PY' | 'MD';
  weight: number; // Positive for first letter, negative for second
}

export const QUESTIONS: Question[] = [
  // A (Appeal) vs B (Bocchi)
  { id: 1, text: "SNSのフォロワー数は、自分の人間としての格付けだと思っている。", axis: 'AB', weight: 1 },
  { id: 2, text: "飲み会で自分が話題の中心じゃないと、露骨につまらなそうな態度をとってしまう。", axis: 'AB', weight: 1 },
  { id: 3, text: "鏡を見るたびに「自分、素材はいいのになぁ」と無駄に高い自己評価を下している。", axis: 'AB', weight: 1 },
  { id: 4, text: "誰も見ていないところでも、常に「誰かに見られている自分」を意識してカッコつけてしまう。", axis: 'AB', weight: 1 },
  { id: 5, text: "自分の葬式は、悲しむ場ではなく、自分の功績を称える盛大なイベントであってほしい。", axis: 'AB', weight: 1 },
  { id: 6, text: "友達の成功報告を聞くと、お祝いの言葉よりも先に「自分の方がすごい」ポイントを探してしまう。", axis: 'AB', weight: 1 },
  { id: 7, text: "自分の名前をエゴサして、批判的な意見を見つけると「嫉妬乙」と即座に脳内変換する。", axis: 'AB', weight: 1 },
  { id: 8, text: "街頭インタビューのカメラを見つけると、つい映り込みやすいポジションを計算して歩いてしまう。", axis: 'AB', weight: 1 },
  { id: 9, text: "自分の人生は、凡百の人間とは違う「特別な物語」であるべきだと信じて疑わない。", axis: 'AB', weight: 1 },
  { id: 10, text: "誰もいない部屋でも、不意に「情熱大陸」に出演している設定で独り言を言ってしまう。", axis: 'AB', weight: 1 },

  // K (Kan/Intuition) vs R (Rikutsu/Logic)
  { id: 11, text: "「なんとなく」という直感だけで、人生の重大な決断を下すことがよくある。", axis: 'KR', weight: 1 },
  { id: 12, text: "占い師に「前世は王様でした」と言われたら、その日から態度が少し大きくなる。", axis: 'KR', weight: 1 },
  { id: 13, text: "機械の使い方がわからなくても、説明書を読むのは「負け」だと思っている。", axis: 'KR', weight: 1 },
  { id: 14, text: "議論の最中、論理で勝てないと感じると「でも、なんか嫌い」という感情論で強引に終わらせる。", axis: 'KR', weight: 1 },
  { id: 15, text: "料理をする時、計量スプーンを使うのは「料理の魂」を殺す行為だと思っている。", axis: 'KR', weight: 1 },
  { id: 16, text: "「根拠は？」と聞かれると、説明するのが面倒なので「宇宙の意志」とか言い出す。", axis: 'KR', weight: 1 },
  { id: 17, text: "宝くじが当たった後の使い道を、当たる前から秒単位で妄想してニヤニヤしている。", axis: 'KR', weight: 1 },
  { id: 18, text: "目の前に「絶対に押してはいけないボタン」があったら、理由を考える前に指が動いている。", axis: 'KR', weight: 1 },
  { id: 19, text: "自分の勘が外れた時は、「世界の方が間違った方向に進んでいる」と本気で思う。", axis: 'KR', weight: 1 },
  { id: 20, text: "複雑な問題に直面すると、考えるのをやめて「明日になればなんとかなる」と寝てしまう。", axis: 'KR', weight: 1 },

  // P (Pure) vs Y (Yami/Dark)
  { id: 21, text: "誰かに騙されても、「この人にも事情があったんだ」と勝手に良い解釈をして許してしまう。", axis: 'PY', weight: 1 },
  { id: 22, text: "嫌なことがあっても、美味しいものを食べれば「世界は愛に満ちている」と即座に復活する。", axis: 'PY', weight: 1 },
  { id: 23, text: "ヒーローショーの悪役に対しても、「本当は優しい人なんだよね」と握手を求めに行く。", axis: 'PY', weight: 1 },
  { id: 24, text: "「世界平和」は、みんなが毎日笑顔で挨拶すれば明日には達成されると本気で信じている。", axis: 'PY', weight: 1 },
  { id: 25, text: "嘘をつく時は、自分自身もその嘘を真実だと信じ込み、記憶を改ざんしている。", axis: 'PY', weight: 1 },
  { id: 26, text: "誰に対しても「本当はいい人」だと思って接するので、詐欺師のカモになりやすい自覚がある。", axis: 'PY', weight: 1 },
  { id: 27, text: "隠し事が苦手すぎて、サプライズパーティーの準備を主役にバラしてしまう。", axis: 'PY', weight: 1 },
  { id: 28, text: "自分の失敗を指摘されても、「これも成長のための試練だね！」と笑顔で受け流す。", axis: 'PY', weight: 1 },
  { id: 29, text: "コンビニの募金箱には、お釣りだけで財布の小銭を全部入れないと気が済まない。", axis: 'PY', weight: 1 },
  { id: 30, text: "悪役が最後に改心するシーンでは、テレビの前でスタンディングオベーションを送る。", axis: 'PY', weight: 1 },

  // M (Mame/Meticulous) vs D (Zubora/Sloppy)
  { id: 31, text: "旅行のしおりを分単位で作成し、同行者にもその通りに動くことを強要する。", axis: 'MD', weight: 1 },
  { id: 32, text: "家計簿を1円単位で記録し、不明金があると夜も眠れなくなる。", axis: 'MD', weight: 1 },
  { id: 33, text: "部屋の掃除は、家具を全て動かして裏側のホコリまで取らないと「掃除した」とは言えない。", axis: 'MD', weight: 1 },
  { id: 34, text: "仕事のメールは、誤字脱字がないか5回以上読み直してから送信ボタンを押す。", axis: 'MD', weight: 1 },
  { id: 35, text: "毎日、翌日の自分の行動を分単位でシミュレーションし、脳内でリハーサルしてから眠る。", axis: 'MD', weight: 1 },
  { id: 36, text: "探し物をする時は、まず部屋の図面を引き、グリッドごとに捜索範囲を特定する。", axis: 'MD', weight: 1 },
  { id: 37, text: "自分の持ち物すべてに、購入日やシリアルナンバーを記したラベルを貼りたい衝動がある。", axis: 'MD', weight: 1 },
  { id: 38, text: "歯磨きは、上下左右の各ブロックを正確に30秒ずつ、計2分間行わないと気が済まない。", axis: 'MD', weight: 1 },
  { id: 39, text: "完璧な計画が立てられない日は、やる気が失せて「今日は存在しなかったこと」にして寝る。", axis: 'MD', weight: 1 },
  { id: 40, text: "待ち合わせに1分でも遅れる人間は、自分の人生から永久に追放すべきだと思っている。", axis: 'MD', weight: 1 },
];

export interface TypeResult {
  id: string;
  name: string;
  title: string;
  description: string;
  character: string;
  characterPrompt: string;
  color: string;
  bestMatch: string;
  bestMatchReason: string;
  worstMatch: string;
  worstMatchReason: string;
}

export const TYPE_RESULTS: Record<string, TypeResult> = {
  "AKPM": {
    id: "AKPM",
    name: "無自覚なエナジーバンパイア",
    title: "陽・勘・ピュア・マメ",
    description: "「みんなのために！」という押し付けがましい善意で、周囲の体力を根こそぎ奪う歩く疲労感。本人は「頼れるリーダー」を気取っていますが、あなたのその無駄にデカい声と、中身のない体育会系のノリに周りがどれだけ愛想笑いをしてあげているか、一生気づかないのでしょうね。頼んでもいないのに勝手に幹事を引き受け、勝手に空回りして「私、頑張ったでしょ？」という顔で恩着せがましく見つめてくる姿は、ある意味で感動すら覚えます。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Vampire&backgroundColor=ff4d4d",
    characterPrompt: "A hyperactive robot with multiple speakers and glowing red eyes, radiating aggressive 'helpful' energy, vibrant red theme.",
    color: "#FF4D4D",
    bestMatch: "BRYD",
    bestMatchReason: "無気力な逃避者は吸い取られるエネルギーすら残っていないため、逆に吸血鬼が虚無に陥り共倒れできる最高のパートナー。",
    worstMatch: "ARYM",
    worstMatchReason: "善意の押し売りを冷徹な論理で粉砕され、あなたの存在意義そのものを否定される天敵。"
  },
  "AKPD": {
    id: "AKPD",
    name: "悲劇のヒロイン症候群のテロリスト",
    title: "陽・勘・ピュア・ズボラ",
    description: "「あーん、またドジしちゃったぁ」と頭をコツンと叩けば、すべての責任が免除されると本気で信じているおめでたい頭脳の持ち主。あなたのその「天然で可愛い私」の演出のために、裏で何人が尻拭いをして胃薬を飲んでいるか想像したこともないでしょう。自分の失敗には驚くほど寛容なのに、他人のミスには「えー、信じられない！」と平気で石を投げるその無神経さ。ある意味、最強のメンタルですね。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Clumsy&backgroundColor=ff80bf",
    characterPrompt: "A cute but broken robot with mismatched parts and sparking wires, wearing a fake magical girl bow, vibrant pink theme.",
    color: "#FF80BF",
    bestMatch: "BRYM",
    bestMatchReason: "あなたの壊滅的なドジを「自分がいないとダメだ」と勘違いして、一生尻拭いをしてくれる都合の良い執事。",
    worstMatch: "ARPD",
    worstMatchReason: "お互いに中身が空っぽなので、会話が1分持たずに放送事故レベルの沈黙が訪れる地獄の組み合わせ。"
  },
  "AKYM": {
    id: "AKYM",
    name: "息をするようにマウントをとる化け物",
    title: "陽・勘・闇・マメ",
    description: "「えー、その服かわいい！私には絶対安っぽくて着られないけど！」など、褒め言葉の皮を被せた極上の嫌味を放つ天才。常に自分がマウントを取れるポジションにいないと呼吸ができなくなる悲しい生き物です。SNSでは「充実した私」を分単位でアピールしていますが、その裏で他人の裏垢を監視し、不幸を探してはニヤニヤしているその執念深さ、もっと別のことに使えば今頃ノーベル賞でも取れていたかもしれませんね。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Mount&backgroundColor=cc33ff",
    characterPrompt: "A sophisticated robot with a high-collared frame and a smug visor, looking down on others, vibrant purple and gold theme.",
    color: "#CC33FF",
    bestMatch: "BRPD",
    bestMatchReason: "プライドだけ高いニートは格好の餌食。マウントを取り放題で、相手も「自分は特別」と思いたいので利害が一致する。",
    worstMatch: "ARPM",
    worstMatchReason: "嫌味を言っても全てビジネス用語でポジティブ変換（アグリー！）され、嫌味が全く通じず精神を削られる。"
  },
  "AKYD": {
    id: "AKYD",
    name: "永遠の「明日から本気出す」詐欺師",
    title: "陽・勘・闇・ズボラ",
    description: "「俺、人脈だけはマジでエグいから」が口癖ですが、その「人脈」とやらからあなたがどう思われているか、一度アンケートを取ってみてはいかがでしょうか？口を開けばビッグプロジェクトや起業の夢を語りますが、実態はただの口の減らない金食い虫。都合が悪くなると見事なまでに既読スルーをキメるその逃げ足の速さだけは、オリンピック級です。あなたの人生、ずっと「予告編」のまま終わりそうですね。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Fraud&backgroundColor=ff9933",
    characterPrompt: "A slick, orange-plated robot with a permanent grin and shifty eyes, holding a fake digital contract, vibrant orange theme.",
    color: "#FF9933",
    bestMatch: "BRPM",
    bestMatchReason: "マニュアル人間は、あなたの嘘の「ビッグプロジェクト」も手順さえあれば信じて動いてくれる最高の駒。",
    worstMatch: "ARYD",
    worstMatchReason: "詐欺師の嘘を見抜くのが趣味の批評家。口先だけのハッタリが通用せず、公開処刑されるリスクが高い。"
  },
  "ARPM": {
    id: "ARPM",
    name: "中身ペラペラな歩くビジネス書",
    title: "陽・理屈・ピュア・マメ",
    description: "「パラダイムシフトが〜」「アグリーです」と、昨日読んだビジネス書の受け売りをさも自分の哲学のように語る姿が痛々しい方。横文字を使えば頭が良く見えるという、中学生のようなピュアな感性を大人になっても持ち合わせている奇跡の存在です。ノートに綺麗にマインドマップを描くことには命を懸けますが、そこから生み出された実績は今のところゼロ。あなたのその「意識の高さ」、一体いつになったら実を結ぶんでしょうか。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Business&backgroundColor=33ccff",
    characterPrompt: "A clean, blue-tinted robot with a holographic display showing buzzwords like 'SYNERGY', wearing a tiny tie, vibrant light blue theme.",
    color: "#33CCFF",
    bestMatch: "BKYD",
    bestMatchReason: "ネットの狂犬の罵詈雑言も「貴重なフィードバック」としてロジカルに処理できる鋼のメンタルで圧倒できる。",
    worstMatch: "AKYM",
    worstMatchReason: "相手の高度な嫌味を「改善案」と受け取ってしまい、マウントを取りたい相手を絶望させ、泥沼のコミュニケーションに発展する。"
  },
  "ARPD": {
    id: "ARPD",
    name: "浅知恵のロンダリングマシーン",
    title: "陽・理屈・ピュア・ズボラ",
    description: "YouTuberやインフルエンサーが言っていたことを、一語一句違わず自分の意見としてドヤ顔で語るスピーカー。あなた自身のオリジナルな思考はこの世に一つも存在しません。少しでも想定外の角度から質問されると、途端に目が泳ぎ「ま、ケースバイケースだよね」と逃げを打つその浅さ、水たまりにも劣ります。知的なフリをするための努力すら面倒くさがるなんて、本当に救いようがないですね。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Parrot&backgroundColor=33ff99",
    characterPrompt: "A robot with a parrot-like head and a recording light that's always on, mimicking others' speech patterns, vibrant green theme.",
    color: "#33FF99",
    bestMatch: "BKYM",
    bestMatchReason: "逆張りプロが否定するほど「今話題になっている」と確信できるため、トレンドの鮮度確認に最適。",
    worstMatch: "AKPD",
    worstMatchReason: "どちらも自分の意見がないため、沈黙が訪れると二度と会話が再開されない虚無の空間が生まれる。"
  },
  "ARYM": {
    id: "ARYM",
    name: "友達がいない論破王（自称）",
    title: "陽・理屈・闇・マメ",
    description: "「それ、エビデンスあるの？」と相手の些細な言い間違いを鬼の首を取ったように責め立てる、コミュニケーションの破壊者。議論に勝つこと（相手を不快にさせること）が目的化しており、「論理的であること」を免罪符にしてただ性格の悪さをひけらかしているだけです。「俺は事実を言っただけ」とよく口にしますが、その結果としてあなたの周りから人が消えていくという最大の「事実」からは、なぜか目を背け続けるのですね。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Logic&backgroundColor=ff3300",
    characterPrompt: "A sharp, angular robot with glowing red scanning eyes and a pointer arm, displaying 'ERROR' on its chest, vibrant red and black theme.",
    color: "#FF3300",
    bestMatch: "BKPD",
    bestMatchReason: "不思議ちゃんの支離滅裂な言動は論理の対象外。逆に「未知の生命体」として観察対象にすることで平和が保たれる。",
    worstMatch: "AKPM",
    worstMatchReason: "感情論で攻めてくる吸血鬼に対し、論理で応戦しても体力を削られるだけで、何も解決しない不毛な戦いになる。"
  },
  "ARYD": {
    id: "ARYD",
    name: "安全圏から石を投げるプロの観客",
    title: "陽・理屈・闇・ズボラ",
    description: "自分では絶対にバットを振らないくせに、三振した選手に対してスタンドから「俺なら打てた」とヤジを飛ばすことにかけては右に出る者はいません。傷つくリスクを一切取らず、他人の努力を鼻で笑うことでしか自尊心を保てないその防衛本能、涙ぐましいですね。あなたの脳内では常に自分が一番優秀な設定のようですが、現実世界ではただの「口うるさい粗大ゴミ」として扱われていることに早く気づけるといいですね。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Critic&backgroundColor=999999",
    characterPrompt: "A grey, blocky robot sitting in a high chair with its arms crossed, looking bored and judgmental, vibrant grey theme.",
    color: "#999999",
    bestMatch: "BKPM",
    bestMatchReason: "オタクの深い知識を「批評」のネタにでき、オタクも語らせてくれる相手を重宝するため、奇妙な共生関係が築ける。",
    worstMatch: "AKYD",
    worstMatchReason: "詐欺師の嘘を見抜くのは得意だが、相手も口が達者なので終わりのない泥仕合になり、時間の無駄。"
  },
  "BKPM": {
    id: "BKPM",
    name: "承認欲求を拗らせたキモオタ",
    title: "陰・勘・ピュア・マメ",
    description: "「自分は一般人とは違う高尚な趣味を持っている」と謎の選民思想を抱いていますが、実のところ誰よりも「いいね」と「RT」に飢えている悲しきモンスター。好きなものを語る時の早口と、他人の目を一切気にしないその独特なファッションセンスは、ある種のテロリズムです。自分のテリトリーの中だけで王様を気取っていますが、一歩外に出た瞬間に怯えたチワワのように震え出すそのギャップ、全く可愛くありません。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Otaku&backgroundColor=6666ff",
    characterPrompt: "A robot with multiple camera lenses for eyes and a glowing 'LIKE' button on its forehead, covered in stickers, vibrant blue theme.",
    color: "#6666FF",
    bestMatch: "ARYD",
    bestMatchReason: "自分の知識を「批評」という形で評価してくれる（と思っている）相手。語らせてくれるので満足度が高い。",
    worstMatch: "BRPM",
    worstMatchReason: "趣味のこだわりを「効率が悪い」「ルール外」と一蹴され、あなたのアイデンティティが根底から崩壊する。"
  },
  "BKPD": {
    id: "BKPD",
    name: "自称・不思議ちゃんの妖怪",
    title: "陰・勘・ピュア・ズボラ",
    description: "「私、よく天然って言われるんですよね〜」と自らアピールしてくる痛々しさ。それは「天然」なのではなく、単に「能力が低くて注意力がない」という残酷な事実を、周りが優しいオブラートに包んでくれているだけですよ。やるべきことから目を逸らし、ふわふわとした妄想の世界に逃げ込んでいるだけの怠け者。「誰かが助けてくれる」という甘ったれた根性が、あなたのその濁った瞳から透けて見えています。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Airhead&backgroundColor=ffccff",
    characterPrompt: "A pastel-colored robot with a blank, floating head and bubbles coming out of its exhaust, looking completely lost, vibrant pink theme.",
    color: "#FFCCFF",
    bestMatch: "ARYM",
    bestMatchReason: "論理が一切通じないため、最強の論理怪獣を唯一無力化し、困惑させることができる天然の兵器。",
    worstMatch: "BRPD",
    worstMatchReason: "ニートの繊細なプライドを無自覚に踏み荒らし、悪気のない一言で相手を再起不能にしてしまう。"
  },
  "BKYM": {
    id: "BKYM",
    name: "逆張りがアイデンティティの痛い人",
    title: "陰・勘・闇・マメ",
    description: "世間が右を向けば左を向き、人気のあるものをとりあえず「くだらない」と批判することでしか自分を保てない、逆張りのプロフェッショナル。「大衆に踊らされている愚民ども」と見下していますが、真偽不明のネットの陰謀論に一番嬉々として踊らされているのはあなた自身です。部屋の隅でニチャァと笑いながら、誰にも求められていない世界の真理（笑）をタイピングする人生、さぞかし充実しているのでしょうね。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Contrarian&backgroundColor=333333",
    characterPrompt: "A dark-plated robot with its head mounted upside down, holding a sign that says 'NO', vibrant dark grey theme.",
    color: "#333333",
    bestMatch: "ARPD",
    bestMatchReason: "流行を追うオウムを否定することで、自分の「特別感」と「知性（笑）」を最大限に味わえる最高のサンドバッグ。",
    worstMatch: "BRYM",
    worstMatchReason: "逆張りをしても執念深く「なぜそう思うのか」と証拠を追及され、逃げ場を失い自滅する。"
  },
  "BKYD": {
    id: "BKYD",
    name: "匿名という鎧を着たチワワ",
    title: "陰・勘・闇・ズボラ",
    description: "現実世界では店員にクレーム一つ言えない小心者のくせに、ネット上で匿名アカウントにログインした瞬間に全能神へと変貌するネットの狂犬。顔も見えない相手に暴言を吐き捨てて勝利を確信しているその姿、ご両親が見たら泣き崩れるでしょうね。人生のすべての鬱憤をクソリプという形でしか発散できない、あなた自身のその惨めな現実から、いつまで目を背け続けるつもりですか？",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Chihuahua&backgroundColor=660000",
    characterPrompt: "A tiny robot with a massive, oversized cannon arm and a glowing red 'ANGRY' face, sitting behind a keyboard, vibrant dark red theme.",
    color: "#660000",
    bestMatch: "ARPM",
    bestMatchReason: "どんなに吠えても「アグリーです」と流してくれるため、ストレスなく永遠に吠え続けられる安全な遊び場。",
    worstMatch: "BRYD",
    worstMatchReason: "吠えても「どうせ死ぬし」と相手にされないため、勝利感が得られず、ただ虚しく吠えるだけの犬になる。"
  },
  "BRPM": {
    id: "BRPM",
    name: "マニュアルがないと息もできないロボット",
    title: "陰・理屈・ピュア・マメ",
    description: "「前例がないので」「ルールに書いていないので」が口癖の、人間味ゼロのポンコツAI。規則を守ることには異常な執着を見せますが、状況に応じた「配慮」や「思いやり」という概念はあなたの辞書に搭載されていないようですね。自分の頭で考えることを放棄し、マニュアルという名のレールの上しか歩けないその姿は、非常に正確で、非常に退屈です。まあ、あなたにクリエイティブな期待をしている人は誰もいませんが。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Manual&backgroundColor=00cccc",
    characterPrompt: "A perfectly square, boxy robot with a monotone grey finish and a single blinking green light, holding a thick rulebook, vibrant cyan theme.",
    color: "#00CCCC",
    bestMatch: "AKYD",
    bestMatchReason: "詐欺師の提示する「架空のルール」を完璧に遂行し、組織を（間違った方向に）爆走させる忠実な実行部隊。",
    worstMatch: "BKPM",
    worstMatchReason: "オタクの「例外」や「こだわり」がマニュアルを破壊するため、処理落ちしてシステムエラーを起こす。"
  },
  "BRPD": {
    id: "BRPD",
    name: "プライドだけがエベレストの無産階級",
    title: "陰・理屈・ピュア・ズボラ",
    description: "「今の環境が悪い」「時代が俺に追いついていない」と、自分が成功しない理由を世界中のせいにして自室に引きこもる才能の無駄遣い。頭の中では常に壮大な言い訳が構築されていますが、あなたの履歴書の空白期間は、どんな立派な理屈でも埋めることはできません。高いプライドを守るために「本気を出さない」という無敵のバリアを張っていますが、そろそろそのバリアの中が腐臭で充満していることに気づきませんか？",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Pride&backgroundColor=cccc00",
    characterPrompt: "A robot with an oversized golden crown that's tilting its head, sitting on a pile of scrap metal it calls a 'throne', vibrant yellow theme.",
    color: "#CCCC00",
    bestMatch: "AKYM",
    bestMatchReason: "マウントを取られることで「自分は注目されている」と勘違いし、孤独な引きこもり生活に歪んだ彩りが添えられる。",
    worstMatch: "BKPD",
    worstMatchReason: "不思議ちゃんの「えー、働かないの？」という悪意なき純粋な一言で、ガラスの心臓が粉砕される。"
  },
  "BRYM": {
    id: "BRYM",
    name: "記憶力が無駄に良い粘着ストーカー",
    title: "陰・理屈・闇・マメ",
    description: "「3年前の飲み会で、あいつは俺のグラスにだけお茶を注がなかった」というような、どうでもいい恨み辛みを一生忘れない粘着質の極み。あなたの脳の容量は、他人の粗探しと被害妄順の保管庫として完全に無駄遣いされています。直接文句を言う度胸はないため、裏でチクチクと陰口を叩くその陰湿さ。あなたが誰からも愛されないのは、世間のせいではなく、その腐りきった性根のせいです。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Stalker&backgroundColor=330066",
    characterPrompt: "A dark, thin robot with a glowing notebook for a chest plate and long, spindly fingers for typing, vibrant dark purple theme.",
    color: "#330066",
    bestMatch: "AKPD",
    bestMatchReason: "手のかかるドジっ子を監視・管理することに最高の悦びを感じ、共依存関係を築ける最高の獲物。",
    worstMatch: "BKYM",
    worstMatchReason: "執着しても「それ、古いよ」と逆張りで返され、執着の対象が定まらずにストレスで発狂する。"
  },
  "BRYD": {
    id: "BRYD",
    name: "悟りを開いたふりをするただの逃亡者",
    title: "陰・理屈・闇・ズボラ",
    description: "「恋愛なんてコスパが悪い」「仕事なんて所詮は資本主義の奴隷」と、すべてを達観したような顔で語りますが、要するに「傷つく勇気がないから最初から土俵に上がらない」という極上のヘタレですよね。斜に構えて世の中を鼻で笑うことで自分を守っているつもりでしょうが、周りから見れば「酸っぱい葡萄」を体現している滑稽なピエロにすぎません。何もしないまま、誰の記憶にも残らずにひっそりと消えていく人生、お疲れ様です。",
    character: "https://api.dicebear.com/9.x/bottts/png?seed=Escapist&backgroundColor=000000",
    characterPrompt: "A robot with a screen showing a peaceful zen garden, but its body is hidden under a dark, tattered cloak, vibrant black and gold theme.",
    color: "#000000",
    bestMatch: "AKPM",
    bestMatchReason: "吸血鬼の過剰なエネルギーを虚無で飲み込み、相手を絶望させる「静かなる復讐」を無意識に楽しめる。",
    worstMatch: "BKYD",
    worstMatchReason: "狂犬の騒々しさが、静かな逃避生活を物理的に邪魔し、平穏を乱されるため。"
  }
};
