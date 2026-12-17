# [Ignite UI for Angular 11.1 新機能] IgxRadioGroup アイテムを並べる方向を制御する

IgxRadioGroup のアイテムを、縦方向と横方向に切り替えて並べるサンプルです。
`igx-radio-group` の `alignment` プロパティに `RadioGroupAlignment` の値を設定すると、並べる方向を変えられます。

詳しい解説は、KB 記事「[[Ignite UI for Angular 11.1 新機能] IgxRadioGroup アイテムを並べる方向を制御する](https://kb.jp.infragistics.com/?p=5516)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-radio-group` の `alignment` に、`signal` の値をバインドしています。
- [src/app/home/home.ts](src/app/home/home.ts): ボタンのクリックで、`RadioGroupAlignment.vertical` と `RadioGroupAlignment.horizontal` を切り替えます。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
