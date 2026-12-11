# 別班 特務作戦 3D — 引き継ぎ資料

ブラウザで動く三人称視点の3D潜入シューティング(オリジナル作品)。ビルド不要の静的サイトで、`web/` フォルダの中身をそのままWebサーバーに置けば動く。

## フォルダ構成
```
web/                      ← 公開するのはこの中身だけ
  index.html              ゲーム本体(HTML/CSS/JS すべて1ファイル、ES Module)
  soldier.json            兵士モデル(glTF。バイナリをbase64で埋め込み、起動時にGLBへ組み直して読む)
  lib/three.module.min.js three.js r170
  lib/GLTFLoader.js, SkeletonUtils.js, BufferGeometryUtils.js(three.js examples、import は相対パスに書き換え済み)
  lib/peerjs.min.js       PeerJS 1.5.4(オンライン協力用、通常の <script> で読み込み window.peerjs)
  README.md               遊び方と公開手順
tools/
  serve.py                確認用の静的サーバー: python3 tools/serve.py web 8765
  peer-server/            テスト用のローカル PeerJS 仲介サーバー(127.0.0.1:9000/myapp)
  tests/                  Playwright の確認スクリプト(下記)
```

## 動かし方(ローカル)
```bash
python3 tools/serve.py web 8765
# ブラウザで http://127.0.0.1:8765/index.html
```
index.html をダブルクリックで直接開くと(file://)、ES Module と fetch の制限で動かない。

## コードの要点(index.html)
- ゲームロジックは2D(ピクセル座標、PX=1/40 で3Dのメートルへ変換)、描画は three.js の3D。
- `MISSIONS` 配列: 全15作戦(壁・敵・目標・増援の波・第二班などのデータ)。最後が最終作戦。
- `DIFF` 配列: 難易度3段階(標準/困難/最難関)。
- 主な関数: `go(i)` 出撃、`update(dt)` 1フレームの更新、`playerShot` / `shot2`(AIの射撃)/ `snipe`(敵狙撃手)、`hitEnemy`、`end(win,why)`、`menu()`。
- 音は Web Audio でその場合成(`gunSyn` など)。台詞は speechSynthesis。
- デバッグ用: `window.__game`(`go, menu, S, MISSIONS, NET, netJoin, netCreate` など)。

## オンライン協力の仕組み
- 部屋コード(例 `bh-1234`)で最大4人。隊長(部屋を作った人)のブラウザが敵・仲間・目標をすべて計算し、約50msごとに状態を送る(ホスト権威方式)。
- 各プレイヤーは自分の移動と射撃だけを自分の画面で計算し、位置・射撃・命中を隊長へ送る。
- 通信層は「部屋」API(`join / presence / peers / onPeers / leave`)の形に揃えてある。
  - Claude のページ上では `window.claude.use('room')` を使う。
  - 普通のWebサイトでは `peerRoom()`(PeerJS/WebRTC、隊長が中継役)を使う。PeerJS の仲介サーバーは既定で無料公開サーバー 0.peerjs.com。
  - `window.PEER_OPTS` を定義すると PeerJS の接続先を差し替えられる(テストでローカルサーバーを使うため)。

## テスト(tools/tests)
```bash
cd tools/tests && npm i && npx playwright install chromium
cd ../peer-server && npm i && npm start          # 別ターミナル。netp.js 用
python3 tools/serve.py web 8765                  # 別ターミナル
node tools/tests/chk.js     # 全作戦のマップ整合性(壁の中の敵・到達可能性)
node tools/tests/win.js     # 第一〜四作戦が任務完了まで通るか
node tools/tests/netp.js    # ブラウザ2つでオンライン協力(PeerJS/WebRTC、ローカル仲介サーバー)
node tools/tests/net.js     # 同上を疑似部屋(mockroom.js)で
```
スクリーンショットは `./out/` に出力される(先に `mkdir out`)。テストは開発環境向けに書いたもので、パスやタイミングの調整が必要な場合がある。

## 権利・注意
- 作品名・登場人物はすべてオリジナル(ドラマ作品の名前・キャラクターは使わない)。
- three.js / PeerJS は MIT License。
- 兵士モデルは three.js 公式サンプルの Soldier.glb(Mixamo 素材)。素材ファイル単体の再配布は制限があるとされるため、身内で遊ぶ範囲を想定。公開リポジトリに置くと誰でも取得できる点に注意。
