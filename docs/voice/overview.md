# VOICE の全体像と流れ

<span class="route-tag route-tag--voice">VOICE</span> パイプラインは、配信者の **単一マイク入力** をハブとして受け取り、整音・AI ノイズ抑制・先読み咳払いオートミュート・パラメトリック 5 バンド声用 EQ を施したうえで、**加工音声出力（2 系統ダイレクト出力 / RVC）**・**ローカル文字起こし（STT＋2 人コラボ用サブ入力）**・**VTube / VMC / VRChat 口パク連携** へ分岐配信する処理系統です。

::: info 初期状態はすべて OFF（待機時負荷ゼロ）
VOICE パイプラインの各機能は初期状態ではすべて OFF になっています。必要な機能だけを有効にできるため、コメント読み上げ（TEXT）だけを使う場合に余計な CPU / GPU 負荷がかかることはありません。
:::

<div class="diagram-frame">
<span class="rt-zoom-pill" aria-hidden="true">クリックで拡大</span>

![VOICE パイプラインの処理フロー図](/images/voice-pipeline.svg)

<div class="diagram-caption">VOICE パイプラインの処理フロー（単一マイク整音ハブ → 3 系統への分岐と TEXT との交差点）</div>
</div>

## 3 つの分岐系統

1. **分岐 A：加工音声出力 ＆ RVC ボイスチェンジャー**（[音声入力・RVC](/voice/audio-rvc)）
   整音・5 バンド EQ を適用したマイク音声を仮想マイク等（主・副 2 系統）へダイレクト出力、または RVC 分離ワーカーでリアルタイムに声質変換して出力します。
2. **分岐 B：ローカル文字起こし（STT）**（[文字起こし・出力連携](/voice/stt)）
   ローカル音声認識（`Kanaria v1.0 INT8` / `Nemotron 3.5 Japanese INT8`＋2 人コラボ用サブ入力）と [補正辞書](/voice/asr-dictionary) を経て、**テキスト出力・字幕（WebSocket・2 段コラボ字幕対応） / 多言語翻訳 / VRChat OSC / ボイス発話（声当て）** へ連携します。
3. **分岐 C：VTube / アバター口パク連携**（[VTube 連携](/voice/vtube)）
   音声に連動したリップシンク（VTube Studio / VMC Protocol / VRChat OSC）や、文字起こしの特定キーワードに連動したホットキー発火を行います。

## TEXT パイプラインとの交差点

TEXT と VOICE は基本的に独立して動作しますが、**文字起こし（STT）の「ボイス発話（声当て）」** のみ、2 つのパイプラインが交差します。

- マイクから認識した自分の発話テキストを、TEXT 側で連携済みの音声合成エンジン・話者へ渡して発声します。
- そのため、ボイス発話を使う際は TEXT 側で対象エンジンを有効化しておく必要があります。
