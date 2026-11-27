import os
import asyncio
import edge_tts

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
EP6_VO_DIR = os.path.join(AUDIO_DIR, "ep6_voiceover")

os.makedirs(EP6_VO_DIR, exist_ok=True)

SCENES_SCRIPT = [
    ("scene1.mp3", "Lagi asyik makan mie pedas atau ayam geprek level dewa, lidahmu mendadak berasa disembur api neraka!"),
    ("scene2.mp3", "Secara refleks, kamu langsung panik nyamber segelas air es dingin buat diglek-glek..."),
    ("scene3.mp3", "...tapi anehnya, bukannya padam, rasa pedasnya malah makin meledak dan nyebar ke seluruh mulut!"),
    ("scene4.mp3", "Kenapa bisa gitu? Biang kerok rasa pedas adalah zat bernama Capsaicin. Dan capsaicin ini sifat aslinya adalah senyawa minyak!"),
    ("scene5.mp3", "Hukum kimia membuktikan: air dan minyak nggak bisa nyatu! Menyiram air ke capsaicin sama aja kayak nyiram wajan minyak goreng: minyak cabainya malah muncrat dan nyebar kemana-mana!"),
    ("scene6.mp3", "Pemadam api yang beneran ampuh adalah susu atau es krim! Susu mengandung protein Kasein yang bertindak kayak sabun pembersih: membungkus minyak capsaicin dan membilasnya sampai tuntas."),
    ("scene7.mp3", "Kalau nggak ada susu, kamu juga bisa netralin pakai sesendok gula pasir, es krim, atau sesuap nasi putih hangat!"),
    ("scene8.mp3", "Level pedas terparah apa yang pernah bikin kamu tersiksa? Tulis di komentar dan follow biar Tiba-Tiba Paham!"),
]

async def generate_voiceovers():
    print("--- GENERATING EPISODE 6 DUBBING (id-ID-ArdiNeural) ---")
    for filename, text in SCENES_SCRIPT:
        out_path = os.path.join(EP6_VO_DIR, filename)
        success = False
        for attempt in range(1, 5):
            try:
                communicate = edge_tts.Communicate(text, voice="id-ID-ArdiNeural", rate="+12%")
                await communicate.save(out_path)
                if os.path.exists(out_path) and os.path.getsize(out_path) > 1000:
                    print(f"  [OK] Saved {filename} ({os.path.getsize(out_path)} bytes)")
                    success = True
                    break
            except Exception as e:
                print(f"  [RETRY {attempt}/4] Error on {filename}: {e}")
                await asyncio.sleep(1.5 * attempt)
        
        if not success:
            print(f"  [FAIL] Could not generate {filename}")
        
        await asyncio.sleep(0.5)

if __name__ == "__main__":
    asyncio.run(generate_voiceovers())
