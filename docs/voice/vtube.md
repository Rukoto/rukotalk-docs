# VTube・アバター連携

`🧸 VTube 連携` タブでは、**VTube Studio**・**VMC Protocol**・**VRChat OSC** へのリアルタイム口パク（リップシンク）出力および VTube Studio の表情ホットキー発動を設定します。

## 対応プロトコル・出力先

### 1. VTube Studio（WebSocket / 標準ポート: `8001`）
- **リップシンク連携**: 読み上げ音声（TTS）・RVC 変換音声・共通マイク入力に連動した口パク用パラメーター（既定 `MouthOpen`）をリアルタイム送信します。
- **細かい調整**: 開き感度（`20〜600%`）・アタック／リリース・ノイズフロア・遅延調整、および無音時に口の制御を VTube Studio 側へ返すオプションに対応します。`▶ 口パク試送` で 0.5 秒間の全開テスト送信を行えます（VMC / VRChat OSC 出力有効時も利用可）。
- **キーワード連動ホットキー発火**: [文字起こし（STT）](/voice/stt) で特定のキーワードが認識された際に、VTube Studio 側へ登録済みのホットキー（表情切り替え・モーション再生・アイテム表示など）を自動で発火させます。接続中モデルからの `ホットキー取得`・`▶ 試行` テスト発火に対応し、**2 人コラボ用 STT サブ入力（相手音声）からは誤発火しない保護設計** です。
- **セキュリティ**: 認証トークンは Windows DPAPI（`vts_auth.dat`）で暗号化保存され、`トークン削除` ボタンからワンクリックで破棄できます。`起動時に自動接続` および 2PC 環境向けの同一 LAN プライベート IP 接続許可にも対応しています（パブリック IP は常にブロック）。

### 2. VMC Protocol（UDP / 標準ポート: `39539`）
- VSeeFace / Warudo / VirtualMotionCapture 等の VMC Protocol 対応ソフトへ口パクを UDP 送信します。
- ターゲット規格プリセットは **VRM 0.x** / **VRM 1.0（`aa`）** / **Perfect Sync（`jawOpen`）** から選択できます（同一 LAN 許可オプション対応）。

### 3. VRChat OSC 口パク（UDP）
- [文字起こし（STT）](/voice/stt) の OSC 送信先設定を共有し、VRChat アバターへ口パクパラメーターを送信します。
- 送信方式は **CustomFloat**（既定 `/avatar/parameters/MouthOpen`）・**VoiceFloat**（`/avatar/parameters/Voice`）・**VisemeInt**（`/avatar/parameters/Viseme`）の 3 種類に対応します。
- 2 人コラボ用 STT サブ入力（相手音声）の認識結果は、VRChat OSC チャットボックスおよびパラメーター送信の対象外です（自分の声のみ反応）。

## VTube Studio 接続手順の概要

1. VTube Studio 側の設定で **「プラグイン API を起動」** を有効にします。
2. RukoTalk の `🧸 VTube 連携` タブから接続を実行します。
3. 初回接続時のみ VTube Studio 側にプラグイン認証ポップアップが表示されるため、許可を選択します。
4. 接続が完了すると、ヘッダー右側の `VTube 連携` ステータスカードが稼働状態になります。

::: tip OBS 配信連動での自動一時停止
[システム・情報（OBS 配信連動）](/system/info#obs-配信連動オートメーション) を有効にすると、配信終了時にリップシンク（VTube Studio / VMC / VRChat OSC）を自動で一時停止し、次の配信開始時に自動再開できます。一時停止中でも、タブ上部のバナーにある `▶ 再開` ボタンからいつでも手動で再開できます。
:::
