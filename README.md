# 別班 特務作戦 3D(Web公開版)

ブラウザで遊ぶ3Dの潜入シューティングです。このフォルダの中身を、そのままWebサイトとして公開するだけで動きます。

## オンライン協力
- 作戦選択画面の「オンライン協力」で、隊長が「部屋を作る」を押し、表示された部屋コードを友達に伝えます。
- 友達は同じURLを開き、部屋コードを入れて「部屋に入る」を押します(最大4人)。
- 通信は PeerJS(WebRTC)を使い、ブラウザ同士が直接つながります。最初の接続の仲介には、PeerJS の無料公開サーバー(0.peerjs.com)を使います。

## 公開のしかた(例: GitHub Pages)
1. GitHub でリポジトリを作り、このフォルダの中身(index.html, soldier.json, lib フォルダ)をアップロードします。
2. リポジトリの Settings → Pages で、Branch を main、フォルダを / (root) にして保存します。
3. 数分後に表示される URL を友達に送ります。

※ index.html をダブルクリックで直接開いても動きません(ブラウザの制限)。必ずWebサイトとして公開してください。

## 使用素材
- three.js(MIT License)
- PeerJS(MIT License、lib/peerjs-LICENSE.txt)
- 兵士モデル: three.js 公式サンプルの Soldier.glb(Mixamo の素材)。個人・身内で遊ぶ範囲での利用を想定しています。
