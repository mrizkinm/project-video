import os
import asyncio
import edge_tts

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
EP7_VO_DIR = os.path.join(AUDIO_DIR, "ep7_voiceover")

os.makedirs(EP7_VO_DIR, exist_ok=True)

# Compact, punchy 8-scene script (averaging 9-11 words per scene)
SCENES_SCRIPT = [
    ("scene1.mp3", "Lagi asyik main HP, tiba-tiba kelopak matamu kedutan sendiri tanpa henti?"),
    ("scene2.mp3", "Bukan mau dapat rezeki atau sial, itu mitos zaman dulu!"),
    ("scene3.mp3", "Secara medis, ini namanya Eyelid Myokymia, kedutan mikro otot mata."),
    ("scene4.mp3", "Pemicunya simpel: mata lelah, kurang tidur, stres, atau kebanyakan kopi!"),
    ("scene5.mp3", "Karena diforsir, saraf kelopak mata mengalami kejang mikro dan konsleting!"),
    ("scene6.mp3", "Bisa juga tanda tubuhmu kekurangan Magnesium buat merelaksasikan otot."),
    ("scene7.mp3", "Solusinya: istirahatkan mata, kompres air hangat, dan tidur cukup!"),
    ("scene8.mp3", "Mata sebelah mana yang paling sering kedutan? Tulis di komentar!"),
]

async def generate_voiceovers():
    print("--- GENERATING EPISODE 7 COMPACT DUBBING (id-ID-ArdiNeural) ---")
    for filename, text in SCENES_SCRIPT:
        out_path = os.path.join(EP7_VO_DIR, filename)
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
