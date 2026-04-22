## コミットを取り消すコマンド

用途に応じて使い分けます。

```bash
# 直前のコミットを取り消す（変更はステージに残す）
git reset --soft HEAD~1

# 直前のコミットを取り消す（変更は作業ツリーに残す）
git reset --mixed HEAD~1

# 直前のコミットを完全に取り消す（変更も破棄）
git reset --hard HEAD~1

# 履歴を残したまま取り消しコミットを作る（共有ブランチ向け）
git revert HEAD
```

> すでに push 済みのコミットは、基本的に `git revert` を推奨。