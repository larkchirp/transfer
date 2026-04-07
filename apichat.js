export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');

    const apiKey = process.env.GEMINI_API_KEY; // Vercelの設定画面で登録する変数
    const prompt = req.body.prompt;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        const data = await response.json();
        const answer = data.candidates[0].content.parts[0].text;
        
        res.status(200).json({ answer });
    } catch (error) {
        res.status(500).json({ error: "通信失敗" });
    }
}