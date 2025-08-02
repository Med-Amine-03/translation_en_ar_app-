import axios from "axios";
import https from "https";
import { NextResponse } from "next/server";

const httpsAgent = new https.Agent({ keepAlive: true, timeout: 15000 });

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    const predictRes = await axios.post(
      "https://med-03-translation-model-api.hf.space/gradio_api/call/predict",
      { data: [text], fn_index: 0 },
      { httpsAgent }
    );

    const eventId = predictRes.data.event_id;
    if (!eventId) throw new Error("No event ID");

    const resultRes = await axios.get(
      `https://med-03-translation-model-api.hf.space/gradio_api/call/predict/${eventId}`,
      { httpsAgent }
    );

    const text_coder = resultRes.data;
    const lines = text_coder.trim().split("\n");
    let dataLine = lines.find(line => line.startsWith("data: "));
    if (dataLine) {
      const jsonString = dataLine.slice(6);
      const stringText = JSON.parse(jsonString);
      const rawOutput = stringText.join(" ");
      const clean =rawOutput.replace(/"([^"]+)"/g, '$1');
      const translatedText = clean;
      return NextResponse.json({
        translatedText,
        originalText: text,
      });
    }

   
  } catch (err) {
    console.error("Server error:", err);
    return NextResponse.json({ error: "Translation failed" }, { status: 500 });
  }
}
