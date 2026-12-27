---
title: MMORPG の歴史
description: MUD から Ultima Online、Lineage、Ragnarok Online、FINAL FANTASY XI/XIV、World of Warcraft、ドラゴンクエストX まで、MMORPG が「ゲーム」から「運営される世界」へ発展した流れを整理する。
date: 2026-05-21
updated: 2026-12-27
status: seed
tags:
  - history
  - games
  - mmorpg
  - mud
  - online-games
provenance:
  captured_at: 2026-05-21
  source_type: web_research
  source_ref:
    - MUSE Ltd. Background
    - The Lessons of Lucasfilm's Habitat
    - Meridian 59 History
    - Ultima Online official anniversary note
    - NCSOFT Lineage official profile
    - Square Enix FINAL FANTASY XI 20th anniversary history
    - FINAL FANTASY XIV Lodestone
    - Dragon Quest X official launch message
    - Activision Blizzard investor release
    - "Richard Bartle: Designing Virtual Worlds"
    - "Claude Code session: fact check against cited sources, 2026-12-27"
  ai_process:
    - fact_check
    - synthesize
    - structure
  confidence: medium
  review_needed: true
---

# MMORPG の歴史

MMORPG の歴史は、単に「大人数で遊べる RPG が豪華になった歴史」ではない。
むしろ、**人が同時に集まる仮想空間を、どう設計し、どう運営し、どう文化として持続させるか**をめぐる試行錯誤の歴史である。

その起点にあるのが MUD である。
MUD は文字だけの世界だったが、そこにはすでに、永続する場所、複数ユーザー、キャラクター、探索、所有、会話、管理者、プレイヤー間の力学があった。
後の Ultima Online、Lineage、EverQuest、Ragnarok Online、FINAL FANTASY XI、World of Warcraft、FINAL FANTASY XIV、ドラゴンクエストX は、画面もビジネスも地域文化も違うが、この「共有された世界を運営する」という問題をそれぞれ別の形で引き受けている。

## まず結論

- MMORPG の原型は、1978年に始まる MUD（のちの MUD1）に見られるテキストベースの多人数仮想世界にある。
- 1980年代から1990年代前半にかけて、Habitat やオンラインRPGサービスが「グラフィカルな共有空間」の可能性を広げた。
- 1996年の Meridian 59、1997年の Ultima Online、1998年の Lineage、1999年の EverQuest が、商用 MMORPG の基本形を複数方向に分岐させた。
- Ultima Online はプレイヤー駆動の世界、Lineage は血盟・攻城戦・PvP文化、EverQuest は3D世界・パーティ・レイドの文法を強く押し出した。
- 2002年の FINAL FANTASY XI と Ragnarok Online は、日本・韓国・アジア圏における MMORPG 受容を大きく広げた。
- 2004年の World of Warcraft は、既存 MMORPG の摩擦を整理し、クエスト導線、インスタンス、UI、IPの力でサブスクリプション型 MMORPG を世界的な大衆市場へ押し上げた。
- 2010年代以降は、単発の仮想世界というより、拡張、季節イベント、復帰導線、クロスプラットフォーム、コミュニティ運営を含む「ライブサービス」としての性格が前面に出た。

## MMORPG とは何か

MMORPG は `Massively Multiplayer Online Role-Playing Game` の略で、直訳すれば「大規模多人数参加型オンラインRPG」になる。
ただし歴史を見ると、この定義だけでは足りない。

重要なのは、次の要素が重なることだ。

- 多数のプレイヤーが同じサービス上に同時接続する
- プレイヤーが継続的なキャラクターやアバターを持つ
- 世界、経済、ギルド、戦争、レイド、マーケットなどが、ログアウト後も続いている
- 運営者がアップデート、監視、規約、イベント、カスタマーサポートを通じて世界を維持する
- プレイヤー同士の関係が、ゲーム内成果だけでなく、記憶、名声、所属、習慣を作る

このため MMORPG は、パッケージソフトというより、**ゲームデザインと社会設計とサービス運用が重なった形式**として見るほうがわかりやすい。

## MUD から始まったこと

MUD は `Multi-User Dungeon` の略で、テキストベースの多人数オンライン空間である。1989年の TinyMUD 以降は、戦闘中心の印象を避けて D を `Dimension` と読み替える例も現れた。
MUSE Ltd. の背景説明では、1978年に Roy Trubshaw が MUD の最初のプロトタイプを書き、Richard Bartle とともに後続 MUD の土台を作ったとされている。
また MUD のバージョン史では、最初の実行は1978年、初期コードの現存リストは1979年と説明されている。

MUD の重要性は、グラフィックがなかったことではなく、**グラフィックがなくても世界が成立した**ことにある。
プレイヤーは文章で部屋を読み、コマンドを入力し、移動し、物を拾い、敵と戦い、会話した。
ここには後の MMORPG の中核がほぼある。

- 世界はサーバー上に存在する
- プレイヤーは同じ場所を共有する
- プレイヤーの行動が他者の経験に影響する
- 管理者や上位権限者が世界を調整する
- ゲームは攻略対象であると同時に、社会的な場所になる

MUD は大学やネットワーク文化の中で広がり、のちの LPMud、DikuMUD、MOO など、多様な派生を生んだ。
商用 MMORPG は突然生まれたのではなく、テキストベースの仮想世界で試された設計問題を、グラフィック、商用回線、月額課金、家庭用PC・ゲーム機へ移植していったものだと見られる。

## グラフィカルな共有世界へ

1980年代には、Lucasfilm Games の Habitat が重要な先行例になる。
Chip Morningstar と F. Randall Farmer の「The Lessons of Lucasfilm's Habitat」は、Habitat を大規模な商用多人数仮想環境の初期の試みとして説明している。
Habitat は RPG のレベル上げを中心にした MMORPG ではないが、アバター、場所、所有物、通貨、社会的相互作用を持つグラフィカルな共有世界だった。

ここで重要なのは、MMORPG の歴史には二つの流れが合流していることだ。

- MUD から来る、テキストRPG、探索、戦闘、管理者文化
- Habitat などから来る、アバター、グラフィカルな社会空間、仮想コミュニティ

1990年代半ばになると、この二つの流れは商用インターネットの普及と結びつく。
Meridian 59 は、その象徴的な作品である。
Meridian 59 公式の歴史ページは、同作をオンラインRPGが主要ゲーム誌で「本物のゲーム」として扱われる契機になった作品として位置づけている。
3D視点で同じ世界に入る感覚は、後の EverQuest や World of Warcraft へつながる身体感覚を準備した。

## 年表

| 年 | 出来事 | 意味 |
| --- | --- | --- |
| 1978 | 1978: MUD | Roy Trubshaw が最初の試作を動かす。Richard Bartle が加わった第3版（のちの MUD1）は、1980年春に遊べる状態になる。 |
| 1986 | 1986: Habitat | Lucasfilm Games がグラフィカルな大規模多人数仮想環境を試みる。 |
| 1996 | 1996: Meridian 59 | 商用インターネット上の3DオンラインRPGとして、後の MMORPG の視覚的方向を先取りする。 |
| 1997 | 1997: Ultima Online | プレイヤー経済、PvP、住宅、生活感のある世界を前面に出す。 |
| 1998 | 1998: Lineage | 韓国で正式サービス開始。血盟、攻城戦、PvPを通じて韓国 MMORPG の基準を作る。 |
| 1999 | 1999: EverQuest | 3D世界、クラス役割、パーティプレイ、レイド文化を強く定着させる。 |
| 2002 | 2002: FINAL FANTASY XI | ファイナルファンタジー本編がオンライン化し、家庭用ゲーム機とPCをまたぐ MMORPG として展開する。 |
| 2002 | 2002: Ragnarok Online | 韓国発の2D/3Dハイブリッド表現、ジョブ、ギルド戦、アジア圏での広がりを持つ。 |
| 2004 | 2004: World of Warcraft | クエスト導線と遊びやすさで MMORPG を世界的な大衆市場へ押し上げる。 |
| 2012 | 2012: ドラゴンクエストX | ドラゴンクエスト本編がオンライン専用RPGとなり、日本の家庭用ゲーム文化と MMORPG を接続する。 |
| 2013 | 2013: FINAL FANTASY XIV: 新生エオルゼア | 失敗した旧FFXIVを作り直し、運営型 MMORPG の再生事例になる。 |

## Ultima Online: 世界の自由と制御不能性

Ultima Online は1997年に登場した。
公式サイトの周年記事では、1997年9月24日にリリースされ、広範な支持を得た初期のファンタジー MMORPG と説明されている。

UO が重要なのは、プレイヤーに多くを委ねたことだ。
戦闘だけでなく、生産、取引、住宅、盗み、殺人、評判、ギルド、地域社会が絡み合い、世界はしばしば運営者の想定を超えて動いた。
その自由さは魅力であると同時に、PK、詐欺、迷惑行為、経済の歪みを生んだ。

ここで MMORPG は、単に敵を倒すゲームではなく、**社会をどう制御するか**という問題に直面した。
後のゲームが安全地帯、インスタンス、PvPフラグ、取引制限、規約運用を発達させていく背景には、UO 的な自由世界の成功と混乱の両方がある。

## Lineage: 血盟、攻城戦、韓国 MMORPG の基準

Lineage は1998年9月に韓国で正式サービスを開始した。
NCSOFT 公式プロフィールは、Lineage を韓国初のインターネット基盤オンラインゲームであり、血盟や攻城戦などが後続 MMORPG の基準になった作品として説明している。
ただし「韓国初」は同社の説明であり、Nexon の『風の王国』（The Kingdom of the Winds）が1996年に先行している。

Lineage の中心にあるのは、個人の冒険よりも、血盟、城、戦争、支配、競争である。
君主を中心に集まる血盟、城をめぐる大規模戦、装備強化のリスクと報酬は、韓国 MMORPG の文化を強く形作った。

この系譜では、MMORPG は「みんなで仲良く冒険する場所」だけではない。
長期的な所属、敵対、政治、資産、ランキングが絡む競争空間でもある。
Lineage の影響は Lineage II、Lineage M、Lineage W などにも続き、PCオンラインゲームからモバイル MMORPG へと延びていく。

## EverQuest: 3D世界、パーティ、レイド

EverQuest は1999年3月16日に始まった。
公式の周年記事でも、この日を EverQuest の誕生日として扱っている。

EverQuest は、3D空間を歩き、クラスごとの役割を組み合わせ、危険なフィールドやダンジョンをパーティで攻略する体験を強く定着させた。
死体回収、長い移動、厳しい経験値ロス、野良パーティ、ギルド、レイドといった要素は、当時のプレイヤーに強烈な記憶を残した。

後から見ると、EverQuest は World of Warcraft の直接の比較対象でもある。
WoW は EverQuest 的なパーティ・レイド・ファンタジー世界を引き継ぎつつ、移動、クエスト、UI、ソロ進行、失敗時の摩擦を大幅に整理した。
つまり WoW はゼロから MMORPG を発明したのではなく、EverQuest までに積み上がった設計を大衆向けに再編集した作品だった。

## Ragnarok Online: アジア圏の軽さ、かわいさ、コミュニティ

Ragnarok Online は Gravity の代表作である。
Gravity の年次報告書では、Ragnarok Online は2002年8月に商用サービスを開始し、その後多数の市場で提供されたと説明されている。

RO の特徴は、3D背景と2Dキャラクターを組み合わせた見た目、アニメ・漫画的な親しみやすさ、職業ツリー、カード、露店、ギルド攻城戦にある。
EverQuest や Lineage より軽く見えるが、実際には長時間の狩り、レアドロップ、ビルド研究、ギルド単位の競争を強く持っていた。

日本での RO は、MMORPG が「洋ゲー的な重い3Dファンタジー」だけではないことを示した。
チャット、溜まり場、ギルド、二次創作、オフラインイベント、ネットカフェ文化などと結びつき、2000年代の日本のオンラインゲーム記憶に大きな位置を占めた。
一方で、ボット、RMT、プライベートサーバー、運営品質をめぐる問題も長く語られており、この点は要検証の個別史として掘る余地が大きい。

## FINAL FANTASY XI: 国産オンラインRPGの本格化

「FFオンライン」と言うと、文脈によって FINAL FANTASY XI と FINAL FANTASY XIV の両方を指しうる。
歴史的には、まず FINAL FANTASY XI が重要である。

Square Enix の20周年記念サイトは、FINAL FANTASY XI の公式ローンチを2002年5月16日として記録している。
FFXI は、ファイナルファンタジー本編でありながらオンライン専用で、PlayOnline と結びつき、PlayStation 2 とWindowsをまたいで展開した。

FFXI の重要性は、家庭用ゲーム機のRPGファンを MMORPG へ連れてきた点にある。
Vana'diel は、ジョブ、パーティ連携、ミッション、国家、拡張ディスクを通じて、物語性の強い MMORPG を作った。
同時に、初期の FFXI はソロ進行が難しく、パーティ編成、移動、待ち時間、言語混在サーバーなど、MMORPG らしい重さも濃く持っていた。

## World of Warcraft: MMORPG の大衆化

World of Warcraft は2004年11月23日に北米などでデビューした。
Activision Blizzard の2010年の投資家向け発表は、WoW が2004年11月23日に北米、オーストラリア、ニュージーランドで始まり、2010年には全世界の加入者が1,200万人を超えたと説明している。

WoW の革新は、完全に新しい要素を発明したことだけではない。
むしろ、既存 MMORPG の痛みを減らし、遊びの導線を徹底的に整えた点にある。

- NPC の頭上の記号とクエストログで、次に何をすればよいかを明確にした
- ソロでも進めやすくしつつ、ダンジョンやレイドで協力の山場を作った
- インスタンスを使い、混雑や横取りを減らした
- Warcraft という既存IPで世界観の入口を広げた
- UI、戦闘テンポ、移動、報酬のリズムを磨いた

WoW 以後、多くの MMORPG は WoW と比較されるようになった。
これは WoW が唯一の正解だったという意味ではない。
しかし、商用 MMORPG の「標準的な手触り」を定義してしまった、という意味では決定的だった。

## FINAL FANTASY XIV: 失敗から運営型世界を作り直す

FINAL FANTASY XIV は、MMORPG史の中でも珍しい再生の事例である。
2010年に旧版が始まったが、評価は厳しく、開発・運営体制の再構築を経て、2013年8月27日に FINAL FANTASY XIV: 新生エオルゼアとして正式サービスを開始した。
Lodestone の公式告知も、Windows とPlayStation 3向けに「本日より正式サービスを開始」と記録している。

FFXIV の歴史的意味は、MMORPG が発売して終わる製品ではなく、**信頼を回復しながら運営で作り続ける世界**だと示した点にある。
メインクエスト、パッチサイクル、拡張、レイド、生活系コンテンツ、初心者導線、復帰導線、クロスプラットフォーム展開が積み重なり、FFXIV は「物語を更新し続ける MMORPG」として位置づいた。

## ドラゴンクエストX: 終わらない国民的RPG

ドラゴンクエストX は2012年8月2日に発売された。
公式の発売挨拶では、この日に「ドラゴンクエストX 目覚めし五つの種族 オンライン」が発売されたこと、サービス開始を記念して開発陣から挨拶が出されたことが確認できる。

DQX の面白さは、ドラゴンクエストの文法をオンラインに移したことにある。
コマンドバトル、親しみやすい町とNPC、鳥山明のキャラクター性、堀井雄二的な語り口を保ちながら、同じ世界に他のプレイヤーがいる。

これは、EverQuest や WoW のようなPC MMORPGとは別の入り口だった。
日本の家庭用RPG文化にとって、オンライン化は期待だけでなく不安も大きかった。
DQX はその不安を、サポート仲間、キッズタイム、わかりやすい導線、継続的な大型アップデートで受け止めようとした。
MMORPG の歴史の中では、「国民的RPGを終わらない運営型世界にする」という日本独自の実験として重要である。

## MMORPG は何を変えたか

MMORPG は、RPG に三つの変化をもたらした。

第一に、時間の変化である。
オフラインRPGは、基本的にはプレイヤーの進行に合わせて世界が動く。
MMORPG では、プレイヤーがログアウトしても世界、相場、イベント、ギルド、アップデート予定は進む。
プレイヤーはゲームを所有するというより、継続する時間に参加する。

第二に、他者の変化である。
NPC ではなく、生身の他者がいる。
助けてくれることもあれば、邪魔されることもある。
効率、礼儀、晒し、名声、固定パーティ、野良、ギルド政治、ロールプレイなど、攻略とは別の社会的能力が必要になる。

第三に、運営の変化である。
MMORPG はリリース後に完成へ向かうのではなく、リリース後も変化し続ける。
バランス調整、チート対策、RMT対策、サーバー統合、拡張、復帰キャンペーン、課金設計、コミュニティ対応が、ゲームそのものの一部になる。

## ひとつの系譜ではなく、複数の回答

MMORPG 史を一本の進歩史として書くと、MUD から WoW へ向かって洗練された、という話になりやすい。
それは半分正しいが、半分危うい。

Ultima Online の自由、Lineage の抗争、EverQuest の危険な旅、Ragnarok Online の溜まり場、FFXI の不便さを含む絆、WoW の快適な導線、FFXIV の物語更新、DQX の国民的RPGとの接続は、それぞれ別の答えである。
何を「良い MMORPG」と感じるかは、プレイヤーが仮想世界に何を求めるかによって変わる。

MMORPG の歴史は、技術の進歩だけでは説明できない。
それは、プレイヤーがどんな不便を意味あるものとして受け入れ、どんな摩擦を不要なものとして退けるかの歴史でもある。

## まだ曖昧な点

- 「最初の MMORPG」を何にするかは、定義によって変わる。MUD1、Habitat、Neverwinter Nights、Meridian 59、Ultima Online のどれを起点に置くかは、テキスト/グラフィック、RPG性、商用性、規模のどれを重視するかで変わる。
- Ragnarok Online の初期サービス日付は、資料によって「2002年8月」「2002年8月1日」「2002年8月31日」など表記に幅がある。ここでは Gravity の公開年次報告書に合わせて「2002年8月」とした。
- 日本国内での各タイトルのユーザー数、ネットカフェ文化、RMT・BOT問題、二次創作文化は、一次資料だけで追い切れていない。別記事で追加調査が必要。
- WoW 以後の MMORPG 衰退/変化については、MOBA、ソーシャルゲーム、スマートフォン MMORPG、ライブサービス全般、Discord など外部コミュニティ基盤との関係を含めて再整理が必要。

## 一次情報源と参照

- [MUSE Ltd.: Background](https://mud.co.uk/muse/muse/backgrnd.htm)
- [MUSE Ltd.: version](https://mud.co.uk/muse/version.htm)
- [Richard Bartle: Designing Virtual Worlds](https://mud.co.uk/richard/DesigningVirtualWorlds.pdf)
- [The Lessons of Lucasfilm's Habitat](https://web.stanford.edu/class/history34q/readings/Virtual_Worlds/LucasfilmHabitat.html)
- [Meridian 59: History of Meridian](https://www.meridian59.com/game-info/history/history-of-meridian/)
- [Ultima Online: Press Around the Anniversary](https://uo.com/2012/09/28/press-around-the-anniversary/)
- [NCSOFT: Lineage](https://kr.ncsoft.com/en/whatWeCreate/lineage.do?category=MMO&game=L1)
- [EverQuest: Happy 12th Birthday EverQuest!](https://www.everquest.com/news/imported-eq-enus-52211)
- [Square Enix: FINAL FANTASY XI 20th Anniversary History](https://we-are-vanadiel.finalfantasyxi.com/history/?id=6&lang=en&year=2002)
- [Gravity Form 20-F: Ragnarok Online commercial launch](https://www.sec.gov/Archives/edgar/data/1313310/000162828023013345/grvy-20221231.htm)
- [Activision Blizzard: World of Warcraft Subscriber Base Reaches 12 Million Worldwide](https://investor.activisionblizzard.com/news-releases/news-release-details/world-warcraftr-subscriber-base-reaches-12-million-worldwide)
- [FINAL FANTASY XIV: 新生エオルゼア 正式サービス開始！](https://jp.finalfantasyxiv.com/lodestone/topics/detail/cd83d833536cee6cb843112e33869ef25cf07a55)
- [ドラゴンクエストX 発売のごあいさつ](https://hiroba.dqx.jp/sc/topics/detail/3c59dc048e8850243be8079a5c74d079/)

## 更新履歴

- **2026年12月27日** — 出典と照合し、3か所を直した。「Multi-User Dimension」は初期の呼び方ではなく、1989年の TinyMUD 以降に現れた読み替えだった。のちに MUD1 と呼ばれる版が遊べるようになったのは、1978年ではなく1980年春だった。Lineage を「韓国初」とするのは NCSOFT の説明で、1996年の『風の王国』が先行している。
- **2026年5月21日** — 公開。[初稿](https://github.com/kotowari-modoki/experimental-commons/blob/b82eca5766363cd7a79d4ddad29fe89291049b33/src/content/docs/history/mmorpg-history-from-mud.md)と[すべての変更](https://github.com/kotowari-modoki/experimental-commons/commits/main/src/content/docs/history/mmorpg-history-from-mud.md)は GitHub で読めます。
