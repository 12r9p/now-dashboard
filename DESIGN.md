# DESIGN.md

## 方向（2026-12-27、佐藤指定「Appleっぽいデザイン」）
- 採用案: iOSのグループ化リスト＋システムカラー。背景は systemGroupedBackground、カードは secondarySystemGroupedBackground、文字は label / secondaryLabel、アクセントは systemBlue。
- 検討した他案: (1) macOS風サイドバー＋ツールバー（デスクトップは良いがスマホの今やることが弱くなる）、(2) Liquid Glass全面（半透明を多用すると予定の可読性が落ちる）。採用案ではヘッダーとチップだけに半透明＋ぼかしを使い、予定カードは不透明にする。
- 参照: 保存済みデザイン参照集の awesome-design-md Apple（余白、SF Pro）、Apple Human Interface Guidelines のシステムカラーとグループ化リスト、Apple Calendar の色帯ブロック、スクリーンタイムの合計表示。ブランド要素の複製はしない。
- AstryxはReactプロジェクトの標準であり、この単一Workerの素のHTMLには導入しない。個性はトークンで出す。

## トークン
- 背景: #f2f2f7 / ダーク #000
- カード: #fff / ダーク #1c1c1e、角丸20px、枠なし、影はごく薄く
- 入力・チップ地: #e9e9ee / ダーク #2c2c2e
- 文字: #1c1c1e / ダーク #fff、補助 #5f5f66 / ダーク #aeaeb2（小さい文字でも4.5:1以上）
- 区切り線: rgba(60,60,67,.18) / ダーク rgba(84,84,88,.55)
- アクセント: #007aff / ダーク #0a84ff、記録中 #248a3d / ダーク #30d158、警告 #b25000 / ダーク #ff9f0a
- フォント: -apple-system（SF Pro）、大見出し34px太字、見出し20〜28px、本文15〜17px
- 余白: --s8/16/24/32 を基本とし、ページ左右16〜24px、カード内20〜25px、セクション間16〜25px、タップ領域44px以上
- 部品: ピル型チップ（選択時はsystemBlue塗り）、グループ化リスト、セグメンテッド風の切替、半透明ヘッダー（backdrop-filter）

## カレンダー対応（2026-12-21再設計に合わせる）
- 00番台（予定）: 00 Events / 01 Work / 02 Transit / 03 Time Blocking / 04 Classes / 05 College Tests / 06 Daily Routine を読む。
  - 固定予定レーン: 00・01・02・04・05・06。計画レーン: 03のみ（タップで着手対象）。
  - 「今やること」は進行中の03を優先し、次に00・01・04・05、最後に02・06。移動中に03を重ねる運用を壊さない。
  - 締切・確定予定: 00・01・05。タイトルに「？」がある予定は未確定として、今・次・締切から外し、タイムラインでは破線で薄く出す。
- 10番台（仮置き・状態）: 10 Event Windows / 11 Floating Schedules / 12 Untimed Events は「仮置き・未確定」として別枠で今日分だけ出す。今・次・締切には入れない。13 Canceled Events は読まない。
- 20番台（記録）: 既定の記録先は 20 Log Inbox（手入力の単一窓口。翌朝21〜29へ仕分けされる）。
  - 直接選べる記録先: 20 Log Inbox / 21 Study_time / 24 Life / 26 other_activity / 27 Project Work / 28 Meetings & Activities / 29 Leisure。
  - 自動記録のため手動の記録先にしない: 22 Sleep_Duration / 23 Physical_Activity / 25 Screen Time（25は /usage で見る）。
  - 実績として読む: 20・21・22・23・24・26・27・28・29（25は件数が多く実績レーンを埋めるため除外）。
  - 旧名 24 Habits は 24 Life へ読み替える。保存済みの記録先はキーv2で既定を20へ戻す。
- 30 Memorial Days / 90 Time Blocking Archive は読まない。

## 原則
- 情報密度より、今やることと残り時間を先に置く。
- 装飾アニメーションは入れない。状態変化だけ。prefers-reduced-motionを尊重する。
- viewportは interactive-widget=resizes-content を含める。
