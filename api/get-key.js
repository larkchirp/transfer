export default function handler(req, res) {
    // 許可されたメソッド（GETリクエスト）以外は弾く
    if (req.method !== 'GET') {
        return res.status(405).send('Method Not Allowed');
    }

    // Vercelの設定（Environment Variables）で登録した値を取得
    const apiKey = process.env.GEMINI_API_KEY; 
    const expectedSecret = process.env.ACCESS_SECRET; // アクセス制限用の合言葉

    // URLパラメーターから送られてきた合言葉を取得
    const providedSecret = req.query.secret;

    // 簡易セキュリティ: 合言葉が設定されていて、一致しない場合は401(権限なし)を返す
    if (expectedSecret && providedSecret !== expectedSecret) {
        return res.status(401).send("Unauthorized: アクセス権限がありません");
    }

    if (!apiKey) {
        return res.status(500).send("Server Configuration Error");
    }

    // APIキーの文字列だけをテキストとしてそのまま返す
    res.status(200).send(apiKey);
}
