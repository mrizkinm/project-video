import os
import asyncio
import edge_tts

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
EP9_VO_DIR = os.path.join(AUDIO_DIR, "ep9_voiceover")

os.makedirs(EP9_VO_DIR, exist_ok=True)

# Compact, punchy 8-scene script (averaging 11-13 words per scene)
SCENES_SCRIPT = [
    ("scene1.mp3", "Lagi kena angin dingin, atau denger lagu favorit, tiba-tiba bulu kudukmu merinding?"),
    ("scene2.mp3", "Anehnya, merinding kedinginan dan merinding karena musik itu respon tubuh yang berbeda!"),
    ("scene3.mp3", "Secara fisik, ini namanya Piloerection, kontraksi otot mikro Arrector Pili di bawah kulit!"),
    ("scene4.mp3", "Warisan nenek moyang purba: bulu ditegakkan buat menjebak lapisan udara hangat!"),
    ("scene5.mp3", "Tapi kalau karena musik, namanya Musical Frisson: ledakan Dopamin di otakmu!"),
    ("scene6.mp3", "Klimaks nada memicu kejut emosional yang bikin sensasi berdesir ke seluruh tubuh."),
    ("scene7.mp3", "Faktanya, cuma separuh manusia yang punya koneksi otak peka buat ngerasain ini!"),
    ("scene8.mp3", "Lagu apa yang paling sering bikin kamu merinding? Tulis judulnya di komentar!"),
]

async def generate_voiceovers():
    print("--- GENERATING EPISODE 9 DUBBING (id-ID-ArdiNeural) ---")
    for filename, text in SCENES_SCRIPT:
        out_path = os.path.join(EP9_VO_DIR, filename)
        success = False
        for attempt in range(1, 5):
            try:
                communicate = edge_tts.Communicate(text, voice="id-ID-ArdiNeural", rate="+10%")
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
