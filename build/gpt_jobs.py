# -*- coding: utf-8 -*-
"""찌르레기 편 GPT 그림 요청 목록(img/jobs/gpt_jobs_r1.jsonl)을 만든다. 화풍: CHIBI(2026-12-19 사용자 요청).
python3 build/gpt_jobs.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

CHIBI = ("Style: cute CHIBI illustration (super-deformed figures about 2.5 heads tall with big heads and small bodies, like collectible vinyl figurines), "
         "clean thick line art, soft cel shading, bright pastel colors, cheerful.")
CHIBI_PIX = ("Style: 16-bit RPG pixel art like Picture 1 (same pixel size, palette brightness and clean look); use Picture 1 for the art style only, not its scene. "
             "All people are drawn as CHIBI pixel sprites (about 2.5 heads tall, big heads, small bodies).")
HARU = "Haru: long pink hair with two buns on top and a navy-blue streak in the center of the bangs, blue eyes; a lavender hoodie with hood and white drawstrings under an open white lab coat, rolled-up blue jeans, lavender sneakers."
MOA = "Moa: long light-brown hair, a white frilled headband and a small white ribbon above her LEFT ear, brown eyes; a white blouse with a red checked ribbon bow, a camel cardigan and a long white frilled apron over a dark mid-calf skirt, black tights and brown ankle boots."
SIA = "Sia: long straight black hair with no hair accessories, dark grey eyes, small drop earrings; a long black long-sleeved maid-style work dress with a grey bow at the collar and a long white frilled apron reaching the ankles."
PROF = "The Professor: an adult man between 35 and 45 years old with a mature face, spiky black hair with a white streak, glasses; white lab coat, black vest and necktie."
BOT = "Jupanbot: a small retro robot with a beige box head showing a dark green screen with a simple pixel smile, an antenna, grey segmented arms, a wooden abacus as its chest, and tank treads."
FLY = "The Fruit Fly: a fruit-fly lab assistant with big red compound eyes, a dark blue helmet with pink and blue cables, clear wings and a small white lab coat."
BIRD = ("The Starlingbot: a small friendly robot bird the size of a real starling (about a hand long). Its plumage is glossy blue-black made of countless tiny glowing dots with a purple-and-green "
        "iridescent sheen, sprinkled with small bright white star-shaped speckles; a pointed bright yellow beak, short square tail, pointed triangular wings, two round friendly glowing amber eyes "
        "and thin orange legs. No screens, no propellers, no visible machinery; it flies with its wings like a real bird.")
SAFE = ("All characters are adults ({ages}) drawn in a chibi style: big heads and small bodies are only a drawing style, their faces stay adult (horizontally longer eyes, a defined nose) and they wear adult clothing; never childish or babyish.\n"
        "Broadcast-safe, general TV level: fitted everyday clothing is fine, in any pose or camera angle; no nudity, no underwear or lingerie, no see-through clothing, nothing explicit.\n"
        "No school uniforms or school clothing.\n"
        "Not resembling any real person or famous character; no text, letters, numbers or logos in the image.")
W = "women in their twenties unless stated"
WP = "the three women are in their twenties, the professor is an adult man between 35 and 45 years old"


def job(key, refs, lines, alt, page, ages=W, size="1536x1024"):
    return {"key": key, "size": size, "refs": refs, "prompt": "\n".join(lines + [SAFE.format(ages=ages)]), "page": page, "part": "찌르레기 편 그림", "alt": alt}


JOBS = [
 job("ref_starlingbot_sheet", [], [
     "Character design reference, wide 16:9.", CHIBI,
     "Layout: the same single robot bird shown three times on a plain white background: left, seen from directly above with wings fully spread (the pointed triangular wing shape clearly visible); "
     "middle, a side view perched on a thin branch; right, a front view gliding toward the viewer. Nothing else in the picture; no color swatches, no borders, no labels.",
     BIRD, "Background: plain white."],
     "찌르레기 봇 설정 시트: 날개를 편 위 모습, 나뭇가지에 앉은 옆모습, 정면으로 날아오는 모습. 점으로 된 윤기 나는 검푸른 깃털에 보라·초록 광택과 흰 별무늬, 노란 부리, 호박색 눈", "index.html"),
 job("cover_starling", ["refs/style_cover_numpy.png", "out:ref_starlingbot_sheet", "refs/haru_full.png", "refs/moa_full.png", "refs/sia_full.png", "refs/doctor_full.png", "refs/jupanbot_ref_genspark_v0.png", "refs/fruitfly_sprites_6.png"], [
     "Website top cover illustration, wide 16:9.", CHIBI_PIX,
     "Layout: the flat roof of a bright white laboratory at sunset; a warm orange-to-violet evening sky fills the upper two thirds. In the sky thousands of tiny Starlingbots (Picture 2) fly together as one huge "
     "flowing shape that bends like a ribbon of smoke, darker where the birds are packed tightly and lighter where they spread out. A few individual Starlingbots fly close to the roof.",
     "Left: Haru (Picture 3) points up at the flock with her mouth open in wonder. Middle front: Sia (Picture 5) watches through a pair of binoculars. Right: Moa (Picture 4) holds a cup of tea and smiles with one hand on her cheek. "
     "Back left: the Professor (Picture 6) raises one finger as if explaining. Right edge: Jupanbot (Picture 7) tilts its screen face up, abacus beads flying. Top right: the Fruit Fly (Picture 8) is swept along inside the edge of the flock, flapping wildly.",
     HARU, MOA, SIA, PROF, BOT, FLY, BIRD,
     "Background: lab roof with a railing, a satellite dish and potted plants; leave the upper middle of the sky calm enough for the flock shape to read clearly."],
     "연구실 식구 픽셀 표지(꼬마 캐릭터): 노을 진 연구실 옥상 위로 찌르레기 봇 수천 마리가 리본처럼 휘어지는 한 덩어리로 난다. 하루는 가리키고, 시아는 쌍안경으로 보고, 모아는 찻잔을 들고 웃고, 박사가 설명하고, 주판봇은 올려다보고, 초파리는 무리 가장자리에 휩쓸려 버둥거린다",
     "index.html", ages=WP),
 job("scene_01_sia_neighbors", ["out:ref_starlingbot_sheet", "refs/sia_full.png"], [
     "Illustration, wide 16:9.", CHIBI,
     "Layout: Sia (Picture 2) stands on the right on a grassy hill and looks through binoculars at a loose group of about fifteen Starlingbots (Picture 1) flying in the left half of a pale blue sky. "
     "One Starlingbot in the middle glows a little brighter. Around it a soft, faint, round glowing bubble shows how far it can notice others: the birds inside the bubble glow softly, "
     "except a narrow dark wedge directly behind its tail where birds stay unlit (its blind spot). The birds outside the bubble are plain.",
     "Idea to show: each bird only notices the neighbors that are close enough and in front of or beside it, not the ones right behind it.",
     SIA, BIRD, "Background: bright pale blue sky with a few thin clouds, green grassy hill."],
     "시아가 언덕에서 쌍안경으로 보니, 가운데 찌르레기 봇 둘레에 둥근 빛 거품이 있고 그 안의 새들만 빛난다. 꼬리 바로 뒤 좁은 쐐기 자리의 새는 빛나지 않는다(보이지 않는 자리)", "ch01.html"),
 job("scene_02_haru_three_rules", ["out:ref_starlingbot_sheet", "refs/haru_full.png"], [
     "Illustration, wide 16:9.", CHIBI,
     "Layout: Haru (Picture 2) lies on her back on a picnic blanket in a meadow on the lower left, cheerfully pointing up. Above her seven Starlingbots (Picture 1) fly in a tight but tidy group across the sky: "
     "all of them point in the same direction, each keeps a small even gap from its neighbors so no two touch, and the group as a whole curves gently together. "
     "Two of the birds that came a little too close are tilting slightly apart, while one bird at the edge leans back toward the middle of the group.",
     "Idea to show: three simple habits (keep a little gap, face the same way as your neighbors, stay near the middle) make a neat moving group.",
     HARU, BIRD, "Background: bright meadow with small flowers under a clear blue sky."],
     "하루가 풀밭 돗자리에 누워 가리키는 하늘에 찌르레기 봇 일곱 마리가 같은 쪽을 보며 서로 조금씩 간격을 두고 난다. 너무 가까워진 두 마리는 살짝 벌어지고, 가장자리의 한 마리는 가운데로 기운다", "ch05.html"),
 job("scene_03_moa_hawk", ["out:ref_starlingbot_sheet", "refs/moa_full.png"], [
     "Illustration, wide 16:9.", CHIBI,
     "Layout: Moa (Picture 2) stands on the right in a park holding the string of a hawk-shaped kite with spread wings, flying it into the sky on the left. A big flock of hundreds of Starlingbots (Picture 1) "
     "flows around the kite like water around a stone: the flock opens a round empty hole around the kite and closes again behind it, and a wave of turning birds spreads outward through the flock from the kite. "
     "Moa looks surprised and delighted, one hand over her mouth.",
     "Idea to show: when one part of the flock turns away from danger, the turn passes from neighbor to neighbor through the whole flock.",
     MOA, BIRD, "Background: a park at golden late afternoon with a few trees and soft clouds."],
     "모아가 공원에서 매 모양 연을 날리자, 찌르레기 봇 수백 마리가 돌을 비켜 흐르는 물처럼 연 둘레에 둥근 빈 구멍을 내고, 도는 물결이 무리 전체로 퍼진다", "ch06.html"),
 job("scene_04_seven_threads", ["out:ref_starlingbot_sheet", "refs/jupanbot_ref_genspark_v0.png", "refs/fruitfly_sprites_6.png", "refs/doctor_full.png"], [
     "Illustration, wide 16:9.", CHIBI,
     "Layout: Inside a bright white lab with a high ceiling, a group of about forty Starlingbots (Picture 1) hovers in the air. Left half: the Fruit Fly (Picture 3) has tried to tie a string from every bird to every "
     "other bird and is now completely tangled in a huge messy web of strings, looking dizzy. Right half: each bird is joined only to its few nearest neighbors by short, neat, softly glowing threads, "
     "making a tidy net. Jupanbot (Picture 2) below the tangled side is buried in a pile of abacus beads, overwhelmed. The Professor (Picture 4) on the far right calmly points at the tidy net.",
     "Idea to show: watching every other bird is a hopeless tangle; watching only a few nearest neighbors is simple and still holds the group together.",
     BOT, FLY, PROF, BIRD, "Background: bright white lab with tall windows."],
     "흰 연구실에 찌르레기 봇 마흔 마리가 떠 있다. 왼쪽은 초파리가 모든 새끼리 줄을 이으려다 엉킨 거미줄에 갇혔고 주판봇은 주판알 더미에 묻혔다. 오른쪽은 새마다 가장 가까운 몇 마리와만 짧은 빛 실로 이어진 깔끔한 그물이고, 박사가 그쪽을 가리킨다",
     "ch07.html", ages="the professor is an adult man between 35 and 45 years old"),
]

if __name__ == "__main__":
    os.makedirs(os.path.join(ROOT, "img", "jobs"), exist_ok=True)
    p = os.path.join(ROOT, "img", "jobs", "gpt_jobs_r1.jsonl")
    with open(p, "w", encoding="utf-8") as f:
        for j in JOBS: f.write(json.dumps(j, ensure_ascii=False) + "\n")
    print("wrote", p, len(JOBS))
