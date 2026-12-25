**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# creature_math_07_starling · 찌르레기 수학 연구실

> 숫자와 한글 자모로 만든 찌르레기 수백 마리가 노을 하늘에서 한 몸처럼 휘어 돕니다. 지휘자는 없습니다. 새마다 지키는 규칙은 셋뿐(부딪치지 말 것·옆과 방향 맞출 것·무리 가운데로 갈 것)이고, 그 셋은 모두 화살표(벡터)의 덧셈입니다. 값을 직접 바꿔 보며 확인하는 연구실 콘텐츠입니다.

글 · 안상선 ((주)M-Robo 대표) · Ahn Sangsun

생물 수학 시리즈 7편 · 1편 [해파리](https://github.com/adminmrobo/creature_math_01_jellyfish) · 3편 [아메바](https://github.com/adminmrobo/creature_math_03_amoeba)

![연구실 식구 표지](img/cover_starling.webp)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/creature_math_07_starling/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/creature_math_07_starling/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/creature_math_07_starling/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/creature_math_07_starling/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/creature_math_07_starling/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/creature_math_07_starling/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/creature_math_07_starling/index.vi.html) |
<!-- /i18n:langtable -->

## 들어 있는 것

| 파일 | 하는 일 |
|---|---|
| `index.html` | 첫 화면 — 표지, 3줄 소개, 그림 카드 목차, 함께 보면 좋은 글, 영상 모음, 지식 색인 |
| `playground.html` | 3D 놀이터 — 시야 R·시야각·세 규칙 무게·잡음·매·위상적 이웃 k를 바꿔 보기. 100·300·800마리, 질서 지표 φ 그래프 |
| `js/starling-core.js` | 찌르레기 엔진 — 계산만 담당 (해설 페이지·영상이 같은 식을 씀) |
| `js/starling-render.js` | Three.js로 점마다 글자를 찍고, 노을 하늘과 빛 번짐을 입힘 |
| `js/vendor/three/` | Three.js r187 (MIT) — 인터넷 연결 없이도 열리도록 함께 넣음 |

몸통 숫자는 그 새가 보고 있는 이웃 수(9 이상은 9), 머리는 모음, 양 날개는 ㅅ입니다. 가까이 가 보면 보입니다.

![가까이 보기](img/preview_zoom.webp)

## 찌르레기 속 수학 (해설 페이지의 7개 장)

| 장 | 엔진 속 이름 | 하는 일 | 수학 |
|---|---|---|---|
| 1 | `canSee`, `R`, `fov` | 거리 R 안, 시야각 270° 안에 든 새만 이웃 | 거리, 내적과 cos |
| 2 | `separation`, `sepR` | 가까운 이웃에서 멀어지는 화살표, 가까울수록 1/d로 세게 | 벡터 빼기, 반비례 |
| 3 | `alignment` | 이웃 속도의 평균 − 내 속도 | 벡터 평균(각도 평균이 아님) |
| 4 | `center`, `cohesion` | 이웃의 무게중심 쪽으로 | 무게중심 |
| 5 | `steer`, `maxForce`, `clampSpeed` | a = 1.5S + 1.0A + 1.0C, 길이만 잘라 방향 유지 | 가중합, 크기 제한 |
| 6 | `order`, `noise` | φ = \|Σ 단위 속도\| ÷ N, 잡음 η가 커지면 질서가 무너짐 | 질서 지표, 상전이(Vicsek) |
| 7 | `kNearest`, `topo`, `k` | 거리 대신 가까운 7마리만 — 성기게 퍼져도 무리가 안 깨짐 | 위상적 이웃, k-최근접, N(N−1)/2 |

## 직접 열어 보기

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

주소 뒤에 `?n=800`, `?hawk=1`을 붙이면 800마리, 매가 나타난 하늘로 시작합니다. `?R=3&fov=270`, `?wSep=1.5&sepR=1.2`처럼 값을 미리 정할 수도 있습니다.

## 구성

1. ✅ 엔진 + 3D 놀이터 (`playground.html`)
2. ✅ 해설 7개 장 (`ch01.html` ~ `ch07.html`) — 상황 대화, 조수 수식, 다이어그램, 실험 애니메이션, 일상·한계, 파이썬 코드(`python/`), 프롬프트와 AI 판단 코너, 확인 질문 3개, 15초 쇼츠, 함께 보면 좋은 글
3. ✅ 실전 연습장 (`practice/`) — 드론 쇼 관제실 · 게임 군중 스튜디오 · 야생 조류 관측소, 미션 9개
4. ✅ 영상
   - `video/starling_build.mp4` — 40초 세로, 코드 한 줄마다 무리가 되어 가는 찌르레기 (`video/render.html`)
   - `video/shorts/short_ch1~7.mp4` — 장별 15초 쇼츠 (`video/short.html?ch=N`)
   - `video/ng_fruitfly.mp4` — 초파리의 NG 모음 30초 (`video/short.html?ng=1`)
   - `video/cinematic_16x9.mp4` — 가로 30초 시네마틱, 600마리와 매 (`video/cinematic.html`)
5. ✅ 수업 자료
   - `worksheet/ch01~07.html` — 인쇄용 활동지(질문 3개, 실험 기록표, AI 결과 확인표, 교사용 답)
   - `python/notebooks/*.ipynb` — Colab에서 설치 없이 실행
   - `python/check_ai.py` — AI가 만든 코드를 실행해 기준값과 대조: `python check_ai.py ch05 ai.py`
6. ✅ 지식 색인·꾸러미 `data/ontology.json`(서지 포함), 페이지 빌드 `python3 build/build.py`

## 그림

`img/`의 표지와 장면 그림 4장은 GPT 이미지 생성(치비 스타일)으로 만들었습니다(요청 목록 `img/jobs/gpt_jobs_r1.jsonl`, 찌르레기 봇 설정 시트 `img/refs/ref_starlingbot_sheet.webp`). 연구실 공통 수위 기준을 따랐습니다.

![모아가 매 모양 연을 날리자 찌르레기 봇 무리가 연 둘레에 둥근 구멍을 내며 흐르는 장면](img/scene_03_moa_hawk.webp)

## 참고 학습 — 함께 읽으면 좋은 글

- [수리 도감 03장 · 벡터 연산](https://adminmrobo.github.io/math_basic_for_ai_dictionary/03_vector_ops.html) — 1·3·5장
- [벡터 분석 랩](https://adminmrobo.github.io/vector_analysis_lab/) — 2~5장
- [좌표축 위의 그릇 ③ 화살표 밭 편](https://adminmrobo.github.io/optimization_3d_map/3_arrow_field.html) — 2·5장
- [정답 없이 무리 찾기 — K-Means 군집](https://adminmrobo.github.io/python_machine_learning_lab/weeks/w12_unsupervised_kmeans_pca.html) — 4장
- [비지도학습 물고기 연구실 2장 · 묶기](https://adminmrobo.github.io/unsupervised_fish_lab/02_grouping.html) — 4·7장
- [거리로 가르는 분류 대회 — LDA·KNN·SVM·SVC](https://adminmrobo.github.io/knn_svc_svm_lab/) — 7장
- [벡터 DB 연구실 3장 · 벡터 창고](https://adminmrobo.github.io/vector_db_lab/03_vector_store.html) — 7장

더 보기: [adminmrobo.github.io 전체 해설](https://adminmrobo.github.io/) · [ahnboat.xyz 글 모음](https://ahnboat.xyz/articlestudy/)

## 참고

- Reynolds, C. W. (1987). Flocks, Herds, and Schools: A Distributed Behavioral Model. *SIGGRAPH*. — 보이드 세 규칙
- Vicsek, T. et al. (1995). Novel Type of Phase Transition in a System of Self-Driven Particles. *Physical Review Letters*. — 질서 지표와 잡음
- Ballerini, M. et al. (2008). Interaction ruling animal collective behavior depends on topological rather than metric distance. *PNAS*. — 위상적 이웃 7마리
- three.js — https://threejs.org (MIT)

---

<a id="en"></a>

# creature_math_07_starling · Starling Math Lab

> Hundreds of starlings made of numbers and Hangul jamo twist through the dusk sky like one body. There is no conductor. Each bird follows only three rules (don't bump, match your neighbors' direction, head toward the center of the flock), and all three are vector addition. A lab content piece to try by changing the values yourself.

Written by Ahn Sangsun (CEO, M-Robo Inc.)

Biology math series, Part 7 · Part 1 [Jellyfish](https://github.com/adminmrobo/creature_math_01_jellyfish) · Part 3 [Amoeba](https://github.com/adminmrobo/creature_math_03_amoeba)

![Lab family cover](img/cover_starling.webp)

## Language

This series is available in the Korean original and six translations.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: when you first open the Korean page, if your browser language is supported, you are moved to that language version. Opening a translated address keeps it as is.
- Add `?lang=en` (or similar) to the end of the address to open that language directly.
- Language files follow the pattern `name.language-code.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/creature_math_07_starling/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/creature_math_07_starling/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/creature_math_07_starling/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/creature_math_07_starling/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/creature_math_07_starling/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/creature_math_07_starling/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/creature_math_07_starling/index.vi.html) |
<!-- /i18n:langtable -->

## What's inside

| Files | What it does |
|---|---|
| `index.html` | Front page — cover, three-line intro, picture card contents, related reading, video collection, knowledge index |
| `playground.html` | 3D playground — change field of view R, angle, three rule weights, noise, hawk, topological neighbors k. 100, 300, 800 birds, order parameter φ graph |
| `js/starling-core.js` | Starling engine — computation only (explanation pages and videos use the same formulas) |
| `js/starling-render.js` | Draws a letter for each point with Three.js, with a dusk sky and glow |
| `js/vendor/three/` | Three.js r187 (MIT) — bundled so it opens without an internet connection |

The number on the body is how many neighbors that bird is tracking (9 and above shown as 9), the head is a vowel, and the two wings are ㅅ. You can see them when you zoom in.

![Close look](img/preview_zoom.webp)

## The math inside starlings (seven chapters on the explanation pages)

| Ch. | Name in the engine | What it does | Math |
|---|---|---|---|
| 1 | `canSee`, `R`, `fov` | Only birds inside distance R and inside a 270° field of view count as neighbors | Distance, dot product and cos |
| 2 | `separation`, `sepR` | Arrows pushing away from close neighbors; closer means stronger, 1/d | Vector subtraction, inverse proportion |
| 3 | `alignment` | Average of neighbor velocities − my velocity | Vector average (not an average of angles) |
| 4 | `center`, `cohesion` | Toward the center of mass of neighbors | Center of mass |
| 5 | `steer`, `maxForce`, `clampSpeed` | a = 1.5S + 1.0A + 1.0C, keep direction and cut only the length | Weighted sum, speed limit |
| 6 | `order`, `noise` | φ = \|Σ 단위 속도\| ÷ N, 잡음 η가 커지면 질서가 무너짐 | Order parameter, phase transition (Vicsek) |
| 7 | `kNearest`, `topo`, `k` | Only the seven nearest instead of distance — the flock doesn't break even when spread sparsely | Topological neighbors, k-nearest neighbors, N(N−1)/2 |

## Open it yourself

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Adding `?n=800` or `?hawk=1` to the address starts with 800 birds and a sky where a hawk appears. You can also preset values like `?R=3&fov=270` or `?wSep=1.5&sepR=1.2`.

## Contents

1. ✅ Engine + 3D playground (`playground.html`)
2. ✅ Seven explanation chapters (`ch01.html` to `ch07.html`) — situation dialogue, assistant formulas, diagrams, experiment animations, everyday life and limits, Python code (`python/`), prompt and AI judgment corner, three check questions, 15-second shorts, related reading
3. ✅ Practice room (`practice/`) — drone show control room · game crowd studio · wild bird observatory, nine missions
4. ✅ Videos
   - `video/starling_build.mp4` — 40-second vertical, a starling flock forming one line of code at a time (`video/render.html`)
   - `video/shorts/short_ch1~7.mp4` — 15-second shorts per chapter (`video/short.html?ch=N`)
   - `video/ng_fruitfly.mp4` — 30-second fruit fly NG collection (`video/short.html?ng=1`)
   - `video/cinematic_16x9.mp4` — 30-second landscape cinematic, 600 birds and a hawk (`video/cinematic.html`)
5. ✅ Classroom materials
   - `worksheet/ch01~07.html` — printable worksheets (three questions, experiment log, AI output check, teacher's answers)
   - `python/notebooks/*.ipynb` — run in Colab with no installation
   - `python/check_ai.py` — runs AI-written code and compares it with reference values: `python check_ai.py ch05 ai.py`
6. ✅ Knowledge index and bundle `data/ontology.json` (with bibliography), page build `python3 build/build.py`

## Figure

The cover and four scene images in `img/` were made with GPT image generation (chibi style) (request list `img/jobs/gpt_jobs_r1.jsonl`, starling bot settings sheet `img/refs/ref_starlingbot_sheet.webp`). The lab's common content rating standard was followed.

![Scene where Moa flies a hawk-shaped kite and a flock of starling bots flows around it, carving a round hole](img/scene_03_moa_hawk.webp)

## Further reading — good articles to read along with this

- [Math basics for AI dictionary, ch. 03 · vector operations](https://adminmrobo.github.io/math_basic_for_ai_dictionary/03_vector_ops.html) — chapters 1, 3, 5
- [Vector Analysis Lab](https://adminmrobo.github.io/vector_analysis_lab/) — Chapters 2–5
- [Bowls on the Coordinate Axes ③ Arrow Field](https://adminmrobo.github.io/optimization_3d_map/3_arrow_field.html) — Chapters 2 and 5
- [Finding Herds Without Answers — K-Means Clustering](https://adminmrobo.github.io/python_machine_learning_lab/weeks/w12_unsupervised_kmeans_pca.html) — Chapter 4
- [Unsupervised Fish Lab, Chapter 2 · Grouping](https://adminmrobo.github.io/unsupervised_fish_lab/02_grouping.html) — Chapters 4 and 7
- [Classifying by Distance — LDA, KNN, SVM, SVC](https://adminmrobo.github.io/knn_svc_svm_lab/) — Chapter 7
- [Vector DB Lab, Chapter 3 · The Vector Store](https://adminmrobo.github.io/vector_db_lab/03_vector_store.html) — Chapter 7

More: [adminmrobo.github.io full guide](https://adminmrobo.github.io/) · [ahnboat.xyz article collection](https://ahnboat.xyz/articlestudy/)

## References

- Reynolds, C. W. (1987). Flocks, Herds, and Schools: A Distributed Behavioral Model. *SIGGRAPH*. — The three boid rules
- Vicsek, T. et al. (1995). Novel Type of Phase Transition in a System of Self-Driven Particles. *Physical Review Letters*. — The order parameter and noise
- Ballerini, M. et al. (2008). Interaction ruling animal collective behavior depends on topological rather than metric distance. *PNAS*. — The seven topological neighbors
- three.js — https://threejs.org (MIT)

---

<a id="zh"></a>

# creature_math_07_starling · 椋鸟数学研究室

> 由数字与韩文字母组成的数百只椋鸟，在晚霞天空中像一个整体一样盘旋。没有指挥者。每只鸟只遵守三条规则（不相撞、与邻居朝同一方向、朝群体中心靠拢），而这三条都是箭头（矢量）的加法。这是可以直接调整数值来验证的研究室内容。

作者 安尚善（(주)M-Robo 代表） · Ahn Sangsun

生物数学系列第 7 篇 · 第 1 篇 [水母](https://github.com/adminmrobo/creature_math_01_jellyfish) · 第 3 篇 [变形虫](https://github.com/adminmrobo/creature_math_03_amoeba)

![研究室成员封面](img/cover_starling.webp)

## 语言

本系列有韩语原版和 6 个外语版本。

- 选择方法：点击页面最上方菜单中的 🌐 语言选择框，或右下角的 🌐 横幅进行选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是受支持的语言，会跳转到对应语言版本。若直接访问翻译版网址，则直接打开。
- 在网址末尾加上 `?lang=en` 等，即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/creature_math_07_starling/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/creature_math_07_starling/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/creature_math_07_starling/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/creature_math_07_starling/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/creature_math_07_starling/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/creature_math_07_starling/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/creature_math_07_starling/index.vi.html) |
<!-- /i18n:langtable -->

## 包含的内容

| 文件 | 功能 |
|---|---|
| `index.html` | 首页 — 封面、三行简介、图片卡片目录、推荐阅读、视频合集、知识索引 |
| `playground.html` | 3D 游乐场 — 可调整视野 R、视角、三条规则权重、噪声、捕食者、拓扑邻居 k。100、300、800 只鸟，秩序指标 φ 图表 |
| `js/starling-core.js` | 椋鸟引擎 — 仅负责计算（讲解页与视频使用相同公式） |
| `js/starling-render.js` | 用 Three.js 为每个点绘制文字，并加上晚霞天空与光晕 |
| `js/vendor/three/` | Three.js r187（MIT）— 随包提供，无需联网即可打开 |

身体上的数字是这只鸟正在观察的邻居数（9 及以上记为 9），头是元音，两只翅膀是 ㅅ。靠近一点就能看到。

![近距离观察](img/preview_zoom.webp)

## 椋鸟中的数学（讲解页的 7 章）

| 章 | 引擎中的名称 | 功能 | 数学 |
|---|---|---|---|
| 1 | `canSee`, `R`, `fov` | 只有距离 R 之内、视角 270° 之内的鸟才是邻居 | 距离、点积与 cos |
| 2 | `separation`, `sepR` | 从近邻处推开的箭头，越近越强，按 1/d 作用 | 向量减法、反比例 |
| 3 | `alignment` | 邻居速度的平均 − 我的速度 | 矢量平均（不是角度平均） |
| 4 | `center`, `cohesion` | 朝邻居的重心靠拢 | 重心 |
| 5 | `steer`, `maxForce`, `clampSpeed` | a = 1.5S + 1.0A + 1.0C，仅截断长度、保持方向 | 加权和、大小限制 |
| 6 | `order`, `noise` | φ = \|Σ 단위 속도\| ÷ N, 잡음 η가 커지면 질서가 무너짐 | 秩序指标、相变（Vicsek） |
| 7 | `kNearest`, `topo`, `k` | 不看距离，只看最近的七只 — 即使稀疏扩散，群体也不会分裂 | 拓扑邻居、k 近邻、N(N−1)/2 |

## 直接打开体验

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

在网址后加上 `?n=800`、`?hawk=1`，即可以 800 只鸟、出现鹰的天空开始。也可以像 `?R=3&fov=270`、`?wSep=1.5&sepR=1.2` 这样预先设定数值。

## 组成

1. ✅ 引擎 + 3D 游乐场（`playground.html`）
2. ✅ 7 章讲解（`ch01.html` ~ `ch07.html`）— 情境对话、助手公式、图示、实验动画、日常与局限、Python 代码（`python/`）、提示词与 AI 判断角、3 个确认问题、15 秒短视频、推荐阅读
3. ✅ 实战练习场（`practice/`）— 无人机表演控制室 · 游戏群体工作室 · 野生鸟类观测站，共 9 个任务
4. ✅ 视频
   - `video/starling_build.mp4` — 40 秒竖版，每行代码让鸟群逐渐成形（`video/render.html`）
   - `video/shorts/short_ch1~7.mp4` — 分章 15 秒短视频（`video/short.html?ch=N`）
   - `video/ng_fruitfly.mp4` — 果蝇的 NG 合集 30 秒（`video/short.html?ng=1`）
   - `video/cinematic_16x9.mp4` — 横版 30 秒电影级，600 只鸟与鹰（`video/cinematic.html`）
5. ✅ 课堂资料
   - `worksheet/ch01~07.html` — 可打印的活动表（3 个问题、实验记录表、AI 结果确认表、教师用答案）
   - `python/notebooks/*.ipynb` — 可在 Colab 中无需安装直接运行
   - `python/check_ai.py` — 运行 AI 生成的代码并与基准值对照：`python check_ai.py ch05 ai.py`
6. ✅ 知识索引与资料包 `data/ontology.json`（含书目信息），页面构建 `python3 build/build.py`

## 图

`img/` 中的封面与 4 张场景图是用 GPT 图像生成（Q 版风格）制作的（请求清单 `img/jobs/gpt_jobs_r1.jsonl`，椋鸟机器人设定表 `img/refs/ref_starlingbot_sheet.webp`）。遵循研究室的通用尺度标准。

![茉雅放出鹰形风筝后，椋鸟机器人群在风筝周围流动并形成圆形空隙的场景](img/scene_03_moa_hawk.webp)

## 参考学习 — 推荐阅读

- [数学图鉴第 3 章 · 向量运算](https://adminmrobo.github.io/math_basic_for_ai_dictionary/03_vector_ops.html) — 第 1、3、5 章
- [向量分析实验室](https://adminmrobo.github.io/vector_analysis_lab/) — 第2~5章
- [坐标轴上的碗③ 箭头田篇](https://adminmrobo.github.io/optimization_3d_map/3_arrow_field.html) — 第2·5章
- [不依赖标准答案找群体 — K-Means 聚类](https://adminmrobo.github.io/python_machine_learning_lab/weeks/w12_unsupervised_kmeans_pca.html) — 第4章
- [无监督学习鱼类实验室 第2章 · 归类](https://adminmrobo.github.io/unsupervised_fish_lab/02_grouping.html) — 第4·7章
- [靠距离划分的分类比赛 — LDA·KNN·SVM·SVC](https://adminmrobo.github.io/knn_svc_svm_lab/) — 第7章
- [向量数据库实验室 第3章 · 向量仓库](https://adminmrobo.github.io/vector_db_lab/03_vector_store.html) — 第7章

更多阅读：[adminmrobo.github.io 全部解说](https://adminmrobo.github.io/) · [ahnboat.xyz 文章合集](https://ahnboat.xyz/articlestudy/)

## 参考

- Reynolds, C. W. (1987). Flocks, Herds, and Schools: A Distributed Behavioral Model. *SIGGRAPH*. — 群体三条规则
- Vicsek, T. et al. (1995). Novel Type of Phase Transition in a System of Self-Driven Particles. *Physical Review Letters*. — 有序指标与噪声
- Ballerini, M. et al. (2008). Interaction ruling animal collective behavior depends on topological rather than metric distance. *PNAS*. — 拓扑邻居7只
- three.js — https://threejs.org (MIT)

---

<a id="ja"></a>

# creature_math_07_starling · ムクドリ数学研究室

> 数字と韓国語の字母で作ったムクドリ数百羽が、夕焼けの空で一つの体のように曲がって舞います。指揮者はいません。鳥ごとに守る規則は三つだけ（ぶつからないこと・隣と向きを合わせること・群れの真ん中へ行くこと）で、その三つはすべて矢印（ベクトル）の足し算です。値を直接変えて確かめる研究室のコンテンツです。

文 · 安相善（(株)M-Robo 代表） · Ahn Sangsun

生物数学シリーズ 7編 · 1編 [クラゲ](https://github.com/adminmrobo/creature_math_01_jellyfish) · 3編 [アメーバ](https://github.com/adminmrobo/creature_math_03_amoeba)

![研究室の仲間の表紙](img/cover_starling.webp)

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面最上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合にその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_07_starling/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_07_starling/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_07_starling/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_07_starling/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_07_starling/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_07_starling/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_07_starling/index.vi.html) |
<!-- /i18n:langtable -->

## 含まれるもの

| ファイル | 役割 |
|---|---|
| `index.html` | 最初の画面 — 表紙、3行紹介、図カードの目次、一緒に読むとよい記事、動画集、知識索引 |
| `playground.html` | 3D遊び場 — 視野 R・視野角・三つの規則の重み・ノイズ・捕食者・位相的な隣 k を変えて試す。100・300・800羽、秩序指標 φ のグラフ |
| `js/starling-core.js` | ムクドリエンジン — 計算だけを担当（解説ページと動画が同じ式を使う） |
| `js/starling-render.js` | Three.js で点ごとに文字を描き、夕焼けの空と光のにじみを加える |
| `js/vendor/three/` | Three.js r187（MIT）— インターネット接続がなくても開けるように同梱 |

胴体の数字はその鳥が見ている近所の鳥の数（9以上は9）、頭は母音、両翼はㅅです。近づいて見るとわかります。

![近くで見る](img/preview_zoom.webp)

## ムクドリの中の数学（解説ページの7つの章）

| 章 | エンジン内の名前 | 役割 | 数学 |
|---|---|---|---|
| 1 | `canSee`, `R`, `fov` | 距離 R の中、視野角 270° の中にいる鳥だけが隣 | 距離、内積と cos |
| 2 | `separation`, `sepR` | 近い隣から遠ざかる矢印、近いほど 1/d で強く | ベクトルの引き算、反比例 |
| 3 | `alignment` | 隣の速度の平均 − 自分の速度 | ベクトル平均（角度の平均ではない） |
| 4 | `center`, `cohesion` | 隣の重心へ向かう | 重心 |
| 5 | `steer`, `maxForce`, `clampSpeed` | a = 1.5S + 1.0A + 1.0C、長さだけ切って向きを保つ | 重み付き和、大きさの制限 |
| 6 | `order`, `noise` | φ = \|Σ 단위 속도\| ÷ N, 잡음 η가 커지면 질서가 무너짐 | 秩序指標、相転移（Vicsek） |
| 7 | `kNearest`, `topo`, `k` | 距離の代わりに最も近い7羽だけ — まばらに広がっても群れが壊れない | 位相的な隣、k-最近傍、N(N−1)/2 |

## 直接開いてみる

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

アドレスの後ろに `?n=800`、`?hawk=1` を付けると、800羽・タカが現れた空で始まります。`?R=3&fov=270`、`?wSep=1.5&sepR=1.2` のように値を前もって決めることもできます。

## 構成

1. ✅ エンジン + 3D遊び場（`playground.html`）
2. ✅ 解説の7つの章（`ch01.html` ～ `ch07.html`）— 状況の会話、助手の数式、ダイアグラム、実験アニメーション、日常・限界、Python コード（`python/`）、プロンプトと AI 判定のコーナー、確認の質問3つ、15秒ショート、一緒に読むとよい記事
3. ✅ 実践練習場（`practice/`）— ドローンショー管制室 · ゲーム群衆スタジオ · 野鳥観測所、ミッション9つ
4. ✅ 動画
   - `video/starling_build.mp4` — 40秒の縦型、コード一行ごとに群れになっていくムクドリ（`video/render.html`）
   - `video/shorts/short_ch1~7.mp4` — 章別15秒ショート（`video/short.html?ch=N`）
   - `video/ng_fruitfly.mp4` — ショウジョウバエのNG集 30秒（`video/short.html?ng=1`）
   - `video/cinematic_16x9.mp4` — 横長30秒シネマティック、600羽と鷹（`video/cinematic.html`）
5. ✅ 授業資料
   - `worksheet/ch01~07.html` — 印刷用の活動シート（質問3つ、実験記録表、AI結果確認表、教師用の答え）
   - `python/notebooks/*.ipynb` — Colab でインストールなしに実行
   - `python/check_ai.py` — AIが作ったコードを実行して基準値と照合：`python check_ai.py ch05 ai.py`
6. ✅ 知識索引・パッケージ `data/ontology.json`（書誌を含む）、ページビルド `python3 build/build.py`

## 図

`img/` の表紙と場面の絵4枚は GPT 画像生成（ちびスタイル）で作りました（依頼リスト `img/jobs/gpt_jobs_r1.jsonl`、ムクドリボットの設定シート `img/refs/ref_starlingbot_sheet.webp`）。研究室の共通の水位基準に従いました。

![モアがタカの形の凧を飛ばすと、ムクドリボットの群れが凧の周りに丸い穴を開けながら流れる場面](img/scene_03_moa_hawk.webp)

## 参考学習 — 一緒に読むとよい記事

- [数学図鑑 3章 · ベクトル演算](https://adminmrobo.github.io/math_basic_for_ai_dictionary/03_vector_ops.html) — 1・3・5章
- [ベクトル分析ラボ](https://adminmrobo.github.io/vector_analysis_lab/) — 2〜5章
- [座標軸上の器 ③ 矢印の畑編](https://adminmrobo.github.io/optimization_3d_map/3_arrow_field.html) — 2・5章
- [正解なしで群れを探す — K-Meansクラスタリング](https://adminmrobo.github.io/python_machine_learning_lab/weeks/w12_unsupervised_kmeans_pca.html) — 4章
- [教師なし学習 魚の研究室 2章 · まとめ](https://adminmrobo.github.io/unsupervised_fish_lab/02_grouping.html) — 4・7章
- [距離で分ける分類大会 — LDA・KNN・SVM・SVC](https://adminmrobo.github.io/knn_svc_svm_lab/) — 7章
- [ベクトルDB研究室 3章 · ベクトル倉庫](https://adminmrobo.github.io/vector_db_lab/03_vector_store.html) — 7章

もっと見る: [adminmrobo.github.io 全解説](https://adminmrobo.github.io/) · [ahnboat.xyz 記事一覧](https://ahnboat.xyz/articlestudy/)

## 参考

- Reynolds, C. W. (1987). Flocks, Herds, and Schools: A Distributed Behavioral Model. *SIGGRAPH*. — ボイドの三つの規則
- Vicsek, T. et al. (1995). Novel Type of Phase Transition in a System of Self-Driven Particles. *Physical Review Letters*. — 秩序指標とノイズ
- Ballerini, M. et al. (2008). Interaction ruling animal collective behavior depends on topological rather than metric distance. *PNAS*. — 位相的な近傍7匹
- three.js — https://threejs.org (MIT)

---

<a id="uz"></a>

# creature_math_07_starling · Qaldirg‘ochlar matematikasi laboratoriyasi

> Raqamlar va harflardan yasalgan yuzlab qaldirg‘ochlar kechki osmonda bir tana kabi egiladi. Yetakchi yo‘q. Har bir qush uchta qoidaga amal qiladi (bir-biriga urilmaslik, yonidagilar bilan yo‘nalishni moslashtirish, to‘da markaziga intilish), va bu uchtasi ham strelkalar (vektorlar) qo‘shishidir. Qiymatlarni o‘zingiz o‘zgartirib tekshiradigan laboratoriya kontenti.

Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · Ahn Sangsun

Biologik matematika seriyasi 7-qism · 1-qism [Meduza](https://github.com/adminmrobo/creature_math_01_jellyfish) · 3-qism [Amyoba](https://github.com/adminmrobo/creature_math_03_amoeba)

![Laboratoriya a’zolari muqovasi](img/cover_starling.webp)

## Til

Bu seriya koreyscha asl nusxasi va 6 ta chet tilidagi nusxada o‘qilishi mumkin.

- Qanday tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash oynasi yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi marta kirganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili orqali kirilsa, o‘sha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda to‘g‘ridan-to‘g‘ri ochiladi.
- Tilga oid fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | To‘g‘ridan-to‘g‘ri ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [To‘g‘ridan-to‘g‘ri ko‘rish](https://adminmrobo.github.io/creature_math_07_starling/index.html) |
| English | `index.en.html` | [To‘g‘ridan-to‘g‘ri ko‘rish](https://adminmrobo.github.io/creature_math_07_starling/index.en.html) |
| 中文 | `index.zh.html` | [To‘g‘ridan-to‘g‘ri ko‘rish](https://adminmrobo.github.io/creature_math_07_starling/index.zh.html) |
| 日本語 | `index.ja.html` | [To‘g‘ridan-to‘g‘ri ko‘rish](https://adminmrobo.github.io/creature_math_07_starling/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [To‘g‘ridan-to‘g‘ri ko‘rish](https://adminmrobo.github.io/creature_math_07_starling/index.uz.html) |
| Русский | `index.ru.html` | [To‘g‘ridan-to‘g‘ri ko‘rish](https://adminmrobo.github.io/creature_math_07_starling/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [To‘g‘ridan-to‘g‘ri ko‘rish](https://adminmrobo.github.io/creature_math_07_starling/index.vi.html) |
<!-- /i18n:langtable -->

## Nimalar bor

| Fayllar | Vazifasi |
|---|---|
| `index.html` | Birinchi sahifa — muqova, 3 qatorli tanishtiruv, rasmli kartochkalar mundarijasi, birga o‘qish uchun maqolalar, videolar to‘plami, bilimlar indeksi |
| `playground.html` | 3D o‘yin maydonchasi — ko‘rish R·ko‘rish burchagi·uch qoida og‘irligi·shovqin·yirtqich·topologik qo‘shni k ni o‘zgartirib ko‘rish. 100·300·800 qush, tartib ko‘rsatkichi φ grafigi |
| `js/starling-core.js` | Qaldirg‘och dvigateli — faqat hisoblaydi (sharh sahifalari va videolar bir xil formuladan foydalanadi) |
| `js/starling-render.js` | Three.js bilan har bir nuqtaga harf chiqariladi, kechki osmon va yorug‘lik porlashi qo‘shiladi |
| `js/vendor/three/` | Three.js r187 (MIT) — internetsiz ham ochilishi uchun birga joylashtirilgan |

Tanadagi raqam — o‘sha qush ko‘rayotgan qo‘shnilar soni (9 va undan ko‘pi 9), bosh — unli harf, ikkala qanot — ㅅ. Yaqinlashsangiz ko‘rinadi.

![Yaqindan ko‘rish](img/preview_zoom.webp)

## Qaldirg‘ochlardagi matematika (sharh sahifasidagi 7 bob)

| Bob | Dvigateldagi nomi | Vazifasi | Matematika |
|---|---|---|---|
| 1 | `canSee`, `R`, `fov` | Faqat R masofa ichida va 270° ko‘rish burchagi ichidagi qushlar qo‘shni | Masofa, skalyar ko‘paytma va cos |
| 2 | `separation`, `sepR` | Yaqin qo‘shnidan uzoqlashtiruvchi strelka, yaqinroq bo‘lsa 1/d bilan kuchliroq | Vektor ayirish, teskari proporsional |
| 3 | `alignment` | Qo‘shnilar tezligining o‘rtachasi − mening tezligim | Vektor o‘rtachasi (burchak o‘rtachasi emas) |
| 4 | `center`, `cohesion` | Qo‘shnilar og‘irlik markaziga tomon | Og‘irlik markazi |
| 5 | `steer`, `maxForce`, `clampSpeed` | a = 1.5S + 1.0A + 1.0C, uzunligini kesib yo‘nalishni saqlash | Og‘irlikli yig‘indi, kattalik chegarasi |
| 6 | `order`, `noise` | φ = \|Σ 단위 속도\| ÷ N, 잡음 η가 커지면 질서가 무너짐 | Tartib ko‘rsatkichi, fazaviy o‘tish (Vicsek) |
| 7 | `kNearest`, `topo`, `k` | Masofa emas, faqat eng yaqin 7 ta — siyrak yoyilsa ham to‘da buzilmaydi | Topologik qo‘shni, k-eng yaqin, N(N−1)/2 |

## O‘zingiz ochib ko‘ring

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Manzil oxiriga `?n=800`, `?hawk=1` qo‘shsangiz, 800 qush va yirtqich paydo bo‘lgan osmon bilan boshlanadi. `?R=3&fov=270`, `?wSep=1.5&sepR=1.2` kabi qiymatlarni oldindan belgilash ham mumkin.

## Tarkibi

1. ✅ Dvigatel + 3D o‘yin maydonchasi (`playground.html`)
2. ✅ 7 ta sharh bobi (`ch01.html` ~ `ch07.html`) — vaziyat dialogi, yordamchi formulalari, diagrammalar, tajriba animatsiyalari, kundalik hayot va chegaralar, Python kodi (`python/`), so‘rovlar va AI hukm burchagi, 3 ta tekshiruv savoli, 15 soniyali shorts, birga o‘qish uchun maqolalar
3. ✅ Amaliy mashq maydoni (`practice/`) — drон shou nazorat xonasi · o‘yin olomoni studiyasi · yovvoyi qushlar kuzatuv stansiyasi, 9 ta vazifa
4. ✅ Videolar
   - `video/starling_build.mp4` — 40 soniyali vertikal, har bir kod qatori bilan qushlar to‘daga aylanadi (`video/render.html`)
   - `video/shorts/short_ch1~7.mp4` — bob bo‘yicha 15 soniyali shortslar (`video/short.html?ch=N`)
   - `video/ng_fruitfly.mp4` — Meva pashshasining XATOLAR to‘plami, 30 soniya (`video/short.html?ng=1`)
   - `video/cinematic_16x9.mp4` — gorizontal 30 soniyali kinematografik, 600 qush va yirtqich (`video/cinematic.html`)
5. ✅ Dars materiallari
   - `worksheet/ch01~07.html` — chop etish uchun ishchi varaqlar (3 savol, tajriba yozuvi jadvali, AI natijasini tekshirish jadvali, o‘qituvchi javoblari)
   - `python/notebooks/*.ipynb` — Colab’da o‘rnatmasdan ishlatish
   - `python/check_ai.py` — AI yozgan kodni ishga tushirib, qiymatlarni solishtirish: `python check_ai.py ch05 ai.py`
6. ✅ Bilimlar indeksi `data/ontology.json` (bibliografiya bilan), sahifa yig‘ish `python3 build/build.py`

## Rasm

`img/` dagi muqova va 4 ta sahna rasmi GPT tasvir generatsiyasi (chibi uslubi) bilan yaratilgan (so‘rovlar ro‘yxati `img/jobs/gpt_jobs_r1.jsonl`, qaldirg‘ochli bot dizayn varag‘i `img/refs/ref_starlingbot_sheet.webp`). Laboratoriyaning umumiy tasvir me’yorlariga amal qilindi.

![Moa qush shaklidagi uchirtirgichni uchirganda qaldirg‘ochli bot to‘dasi uzuk shaklida oqib o‘tadigan sahna](img/scene_03_moa_hawk.webp)

## Qo‘shimcha o‘qish — birga o‘qish uchun maqolalar

- [Matematika lug‘ati 03-bob · vektor amallari](https://adminmrobo.github.io/math_basic_for_ai_dictionary/03_vector_ops.html) — 1, 3, 5-boblar
- [Vektor tahlili laboratoriyasi](https://adminmrobo.github.io/vector_analysis_lab/) — 2–5-boblar
- [Koordinata oʻqlaridagi idish ③ Oʻq maydoni](https://adminmrobo.github.io/optimization_3d_map/3_arrow_field.html) — 2 va 5-boblar
- [Javobsiz guruhlarni topish — K-Means klasterlash](https://adminmrobo.github.io/python_machine_learning_lab/weeks/w12_unsupervised_kmeans_pca.html) — 4-bob
- [Nazoratsiz oʻrganish baliq laboratoriyasi 2-bob · Guruhlash](https://adminmrobo.github.io/unsupervised_fish_lab/02_grouping.html) — 4 va 7-boblar
- [Masofa boʻyicha ajratish tanlovi — LDA·KNN·SVM·SVC](https://adminmrobo.github.io/knn_svc_svm_lab/) — 7-bob
- [Vektor DB laboratoriyasi 3-bob · Vektor ombori](https://adminmrobo.github.io/vector_db_lab/03_vector_store.html) — 7-bob

Batafsil: [adminmrobo.github.io toʻliq izohlar](https://adminmrobo.github.io/) · [ahnboat.xyz maqolalar toʻplami](https://ahnboat.xyz/articlestudy/)

## Manbalar

- Reynolds, C. W. (1987). Flocks, Herds, and Schools: A Distributed Behavioral Model. *SIGGRAPH*. — boid uchta qoida
- Vicsek, T. va boshq. (1995). Novel Type of Phase Transition in a System of Self-Driven Particles. *Physical Review Letters*. — tartib koʻrsatkichi va shovqin
- Ballerini, M. va boshq. (2008). Interaction ruling animal collective behavior depends on topological rather than metric distance. *PNAS*. — topologik qoʻshni 7 ta hayvon
- three.js — https://threejs.org (MIT)

---

<a id="ru"></a>

# creature_math_07_starling · Лаборатория математики скворцов

> Сотни скворцов из цифр и корейских букв вьются в вечернем небе, как одно тело. Вожака нет. Каждая птица соблюдает три правила (не сталкиваться, держаться в одну сторону, идти к центру стаи), и все три — это сложение стрелок (векторов). Это исследовательский контент лаборатории: здесь можно менять значения и проверять всё самому.

Текст · Ahn Sangsun (генеральный директор M-Robo)

Серия по математике живой природы, часть 7 · часть 1 [Медуза](https://github.com/adminmrobo/creature_math_01_jellyfish) · часть 3 [Амёба](https://github.com/adminmrobo/creature_math_03_amoeba)

![Обложка лаборатории](img/cover_starling.webp)

## Языки

Эта серия доступна на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите 🌐 в поле языков или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запомнится в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, откроется версия на этом языке. Если вы открыли адрес переводной версии, она откроется как есть.
- Добавьте в конец адреса `?lang=en`, чтобы сразу открыть нужный язык.
- Файлы переводов имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Языки | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/creature_math_07_starling/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/creature_math_07_starling/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/creature_math_07_starling/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/creature_math_07_starling/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/creature_math_07_starling/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/creature_math_07_starling/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/creature_math_07_starling/index.vi.html) |
<!-- /i18n:langtable -->

## Что внутри

| Файлы | Что делает |
|---|---|
| `index.html` | Первая страница — обложка, три строки вступления, оглавление с карточками, статьи по теме, подборка видео, индекс знаний |
| `playground.html` | 3D-площадка — меняйте радиус R, угол зрения, веса трёх правил, шум, ястреба, топологическое k. 100, 300 или 800 птиц, график индекса порядка φ |
| `js/starling-core.js` | Движок скворцов — только расчёты (страницы разбора и видео используют те же формулы) |
| `js/starling-render.js` | Three.js ставит букву на каждую точку и накладывает вечернее небо и свечение |
| `js/vendor/three/` | Three.js r187 (MIT) — включён в комплект, чтобы открываться без интернета |

Цифра на теле — число соседей, которых видит эта птица (9 и больше показывается как 9), голова — гласная, оба крыла — ㅅ. Всё это видно вблизи.

![Вблизи](img/preview_zoom.webp)

## Математика скворцов (7 глав разбора)

| Глава | Название в движке | Что делает | Математика |
|---|---|---|---|
| 1 | `canSee`, `R`, `fov` | Соседи — только внутри радиуса R и угла зрения 270° | Расстояние, скалярное произведение и cos |
| 2 | `separation`, `sepR` | Стрелка от близкого соседа, сила 1/d, чем ближе, тем сильнее | Вычитание векторов, обратная пропорциональность |
| 3 | `alignment` | Средняя скорость соседей − моя скорость | Векторное среднее (не среднее углов) |
| 4 | `center`, `cohesion` | К центру масс соседей | Центр масс |
| 5 | `steer`, `maxForce`, `clampSpeed` | a = 1.5S + 1.0A + 1.0C, обрезка длины с сохранением направления | Взвешенная сумма, ограничение длины |
| 6 | `order`, `noise` | φ = \|Σ 단위 속도\| ÷ N, 잡음 η가 커지면 질서가 무너짐 | Индекс порядка, фазовый переход (Vicsek) |
| 7 | `kNearest`, `topo`, `k` | Не радиус, а семь ближайших — разреженная стая не распадается | Топологические соседи, k-ближайшие, N(N−1)/2 |

## Открыть самому

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Добавьте к адресу `?n=800` или `?hawk=1` — стартуем со 800 птицами или с небом, где появился ястреб. Можно задать значения заранее: `?R=3&fov=270` или `?wSep=1.5&sepR=1.2`.

## Состав

1. ✅ Движок + 3D-площадка (`playground.html`)
2. ✅ 7 глав разбора (`ch01.html`–`ch07.html`) — диалоги в ситуациях, формулы с помощником, схемы, анимации опытов, жизнь и ограничения, код python (`python/`), запросы и разбор ответов ИИ, 3 проверочных вопроса, 15-секундные шорты, статьи по теме
3. ✅ Практикум (`practice/`) — пульт управления дронами · студия толп для игр · станция наблюдения за дикими птицами, 9 заданий
4. ✅ Видео
   - `video/starling_build.mp4` — 40 секунд, вертикально, как каждая строка кода превращается в стаю (`video/render.html`)
   - `video/shorts/short_ch1~7.mp4` — 15-секундные шорты по главам (`video/short.html?ch=N`)
   - `video/ng_fruitfly.mp4` — 30 секунд, сборник ошибок дрозофилы (`video/short.html?ng=1`)
   - `video/cinematic_16x9.mp4` — 30 секунд, горизонтально, 600 птиц и ястреб (`video/cinematic.html`)
5. ✅ Материалы для занятий
   - `worksheet/ch01~07.html` — печатные рабочие листы (3 вопроса, таблица опыта, таблица проверки ИИ, ответы для учителя)
   - `python/notebooks/*.ipynb` — запускаются в Colab без установки
   - `python/check_ai.py` — запускает код, написанный ИИ, и сверяет с эталоном: `python check_ai.py ch05 ai.py`
6. ✅ Индекс знаний и пакет `data/ontology.json` (с библиографией), сборка страниц `python3 build/build.py`

## Рисунок

Обложка и 4 сюжетных иллюстрации в `img/` созданы генерацией изображений GPT (в стиле чиби). Список запросов: `img/jobs/gpt_jobs_r1.jsonl`, эталонный лист бота-скворца: `img/refs/ref_starlingbot_sheet.webp`. Соблюдён общий стандарт лаборатории по уровню откровенности.

![Моа запускает воздушного змея-ястреба, и бот-скворцы пролетают вокруг него круглой дырой](img/scene_03_moa_hawk.webp)

## Дополнительное чтение — статьи по теме

- [Справочник по математике · глава 03 · векторные операции](https://adminmrobo.github.io/math_basic_for_ai_dictionary/03_vector_ops.html) — главы 1, 3, 5
- [Лаборатория векторного анализа](https://adminmrobo.github.io/vector_analysis_lab/) — главы 2–5
- [Чаши на координатной оси ③ Поле стрелок](https://adminmrobo.github.io/optimization_3d_map/3_arrow_field.html) — главы 2·5
- [Поиск стай без правильного ответа — кластеризация K-Means](https://adminmrobo.github.io/python_machine_learning_lab/weeks/w12_unsupervised_kmeans_pca.html) — глава 4
- [Лаборатория рыб обучения без учителя, глава 2 · Группировка](https://adminmrobo.github.io/unsupervised_fish_lab/02_grouping.html) — главы 4·7
- [Конкурс классификации по расстояниям — LDA·KNN·SVM·SVC](https://adminmrobo.github.io/knn_svc_svm_lab/) — глава 7
- [Лаборатория векторных БД, глава 3 · Векторное хранилище](https://adminmrobo.github.io/vector_db_lab/03_vector_store.html) — глава 7

Подробнее: [полные разборы на adminmrobo.github.io](https://adminmrobo.github.io/) · [сборник статей на ahnboat.xyz](https://ahnboat.xyz/articlestudy/)

## Литература

- Reynolds, C. W. (1987). Flocks, Herds, and Schools: A Distributed Behavioral Model. *SIGGRAPH*. — три правила boids
- Vicsek, T. et al. (1995). Novel Type of Phase Transition in a System of Self-Driven Particles. *Physical Review Letters*. — показатель порядка и шум
- Ballerini, M. et al. (2008). Interaction ruling animal collective behavior depends on topological rather than metric distance. *PNAS*. — 7 топологических соседей
- three.js — https://threejs.org (MIT)

---

<a id="vi"></a>

# creature_math_07_starling · Phòng nghiên cứu Đàn sáo toán học

> Hàng trăm con sáo làm từ chữ số và phụ âm Hangul uốn lượn như một thân trên nền trời chiều. Không có người chỉ huy. Mỗi con chỉ giữ ba quy tắc (không va chạm·khớp hướng với bên cạnh·về giữa đàn), và cả ba đều là phép cộng mũi tên (vectơ). Đây là nội dung của phòng nghiên cứu để kiểm chứng bằng cách tự thay đổi giá trị.

Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · Ahn Sangsun

Loạt toán sinh học 7 phần · Phần 1 [Sứa](https://github.com/adminmrobo/creature_math_01_jellyfish) · Phần 3 [Amip](https://github.com/adminmrobo/creature_math_03_amoeba)

![Bìa thành viên phòng nghiên cứu](img/cover_starling.webp)

## Ngôn ngữ

Loạt này có sẵn bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản dịch có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem trực tiếp |
|---|---|---|
| 한국어 | `index.html` | [Xem trực tiếp](https://adminmrobo.github.io/creature_math_07_starling/index.html) |
| English | `index.en.html` | [Xem trực tiếp](https://adminmrobo.github.io/creature_math_07_starling/index.en.html) |
| 中文 | `index.zh.html` | [Xem trực tiếp](https://adminmrobo.github.io/creature_math_07_starling/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem trực tiếp](https://adminmrobo.github.io/creature_math_07_starling/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem trực tiếp](https://adminmrobo.github.io/creature_math_07_starling/index.uz.html) |
| Русский | `index.ru.html` | [Xem trực tiếp](https://adminmrobo.github.io/creature_math_07_starling/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem trực tiếp](https://adminmrobo.github.io/creature_math_07_starling/index.vi.html) |
<!-- /i18n:langtable -->

## Những gì có trong đây

| Tệp | Chức năng |
|---|---|
| `index.html` | Trang đầu — bìa, giới thiệu 3 dòng, mục lục thẻ hình, bài đọc đi kèm, tổng hợp video, chỉ mục tri thức |
| `playground.html` | Sân chơi 3D — thử thay đổi tầm nhìn R·góc nhìn·trọng số ba quy tắc·nhiễu·chim ưng·số láng giềng tôpô k. 100·300·800 con, đồ thị chỉ số trật tự φ |
| `js/starling-core.js` | Động cơ đàn sáo — chỉ tính toán (trang giải thích và video dùng cùng công thức) |
| `js/starling-render.js` | Dùng Three.js để vẽ chữ trên từng điểm, phủ nền trời hoàng hôn và hiệu ứng ánh sáng lan |
| `js/vendor/three/` | Three.js r187 (MIT) — đi kèm để mở được cả khi không có Internet |

Con số trên thân là số hàng xóm con chim đó đang nhìn (từ 9 trở lên tính là 9), đầu là nguyên âm, hai cánh là ㅅ. Lại gần là bạn sẽ thấy.

![Nhìn gần](img/preview_zoom.webp)

## Toán trong đàn sáo (7 chương của trang giải thích)

| Chương | Tên trong động cơ | Chức năng | Toán học |
|---|---|---|---|
| 1 | `canSee`, `R`, `fov` | Chỉ những con trong khoảng cách R và trong góc nhìn 270° là láng giềng | Khoảng cách, tích vô hướng và cos |
| 2 | `separation`, `sepR` | Mũi tên đẩy ra khỏi láng giềng gần, càng gần càng mạnh theo 1/d | Trừ vectơ, tỉ lệ nghịch |
| 3 | `alignment` | Trung bình vận tốc láng giềng − vận tốc của tôi | Trung bình vectơ (không phải trung bình góc) |
| 4 | `center`, `cohesion` | Hướng về trọng tâm láng giềng | Trọng tâm |
| 5 | `steer`, `maxForce`, `clampSpeed` | a = 1.5S + 1.0A + 1.0C, chỉ cắt độ dài để giữ hướng | Tổng có trọng số, giới hạn độ lớn |
| 6 | `order`, `noise` | φ = \|Σ 단위 속도\| ÷ N, 잡음 η가 커지면 질서가 무너짐 | Chỉ số trật tự, chuyển pha (Vicsek) |
| 7 | `kNearest`, `topo`, `k` | Thay vì khoảng cách, chỉ bảy con gần nhất — đàn không tan dù nở thưa | Láng giềng tôpô, k-gần nhất, N(N−1)/2 |

## Tự mở thử

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Thêm `?n=800` hoặc `?hawk=1` sau địa chỉ để bắt đầu với 800 con hoặc bầu trời có chim ưng. Có thể đặt giá trị trước như `?R=3&fov=270` hoặc `?wSep=1.5&sepR=1.2`.

## Cấu trúc

1. ✅ Động cơ + sân chơi 3D (`playground.html`)
2. ✅ 7 chương giải thích (`ch01.html` ~ `ch07.html`) — hội thoại tình huống, công thức trợ lý, sơ đồ, hoạt hình thí nghiệm, đời sống·giới hạn, mã Python (`python/`), góc lời nhắc và phán đoán AI, 3 câu hỏi kiểm tra, shorts 15 giây, bài đọc đi kèm
3. ✅ Bài tập thực hành (`practice/`) — phòng điều khiển show drone · studio đám đông game · trạm quan sát chim hoang dã, 9 nhiệm vụ
4. ✅ Video
   - `video/starling_build.mp4` — 40 giây dọc, mỗi dòng mã thành một đàn chim dần hình thành (`video/render.html`)
   - `video/shorts/short_ch1~7.mp4` — shorts 15 giây theo chương (`video/short.html?ch=N`)
   - `video/ng_fruitfly.mp4` — tổng hợp NG của ruồi giấm 30 giây (`video/short.html?ng=1`)
   - `video/cinematic_16x9.mp4` — cinematic ngang 30 giây, 600 con và chim ưng (`video/cinematic.html`)
5. ✅ Tài liệu lớp học
   - `worksheet/ch01~07.html` — phiếu hoạt động in được (3 câu hỏi, bảng ghi thí nghiệm, bảng kiểm tra kết quả AI, đáp án giáo viên)
   - `python/notebooks/*.ipynb` — chạy trên Colab không cần cài đặt
   - `python/check_ai.py` — chạy mã do AI viết và đối chiếu với giá trị chuẩn: `python check_ai.py ch05 ai.py`
6. ✅ Chỉ mục tri thức·gói `data/ontology.json` (có thư mục tham khảo), dựng trang `python3 build/build.py`

## Hình

Bìa và 4 hình cảnh trong `img/` được tạo bằng GPT Image (phong cách chibi) (danh sách yêu cầu `img/jobs/gpt_jobs_r1.jsonl`, bảng thiết lập bot sáo `img/refs/ref_starlingbot_sheet.webp`). Đã tuân theo tiêu chuẩn mức độ chung của phòng nghiên cứu.

![Cảnh Moa thả diều hình chim ưng, đàn bot sáo chảy quanh diều và tạo thành lỗ tròn](img/scene_03_moa_hawk.webp)

## Bài tham khảo — nên đọc cùng

- [Từ điển toán 03 chương · Phép toán vectơ](https://adminmrobo.github.io/math_basic_for_ai_dictionary/03_vector_ops.html) — chương 1·3·5
- [Phòng thí nghiệm phân tích vector](https://adminmrobo.github.io/vector_analysis_lab/) — Chương 2~5
- [Bát trên trục tọa độ ③ Cánh đồng mũi tên](https://adminmrobo.github.io/optimization_3d_map/3_arrow_field.html) — Chương 2·5
- [Tìm nhóm không cần đáp án — Phân cụm K-Means](https://adminmrobo.github.io/python_machine_learning_lab/weeks/w12_unsupervised_kmeans_pca.html) — Chương 4
- [Phòng thí nghiệm cá học không giám sát, Chương 2 · Gom nhóm](https://adminmrobo.github.io/unsupervised_fish_lab/02_grouping.html) — Chương 4·7
- [Cuộc thi phân loại bằng khoảng cách — LDA·KNN·SVM·SVC](https://adminmrobo.github.io/knn_svc_svm_lab/) — Chương 7
- [Phòng thí nghiệm cơ sở dữ liệu vector, Chương 3 · Kho vector](https://adminmrobo.github.io/vector_db_lab/03_vector_store.html) — Chương 7

Xem thêm: [Toàn bộ giải thích tại adminmrobo.github.io](https://adminmrobo.github.io/) · [Tổng hợp bài viết tại ahnboat.xyz](https://ahnboat.xyz/articlestudy/)

## Tài liệu tham khảo

- Reynolds, C. W. (1987). Flocks, Herds, and Schools: A Distributed Behavioral Model. *SIGGRAPH*. — Ba quy tắc của boid
- Vicsek, T. et al. (1995). Novel Type of Phase Transition in a System of Self-Driven Particles. *Physical Review Letters*. — Chỉ số trật tự và nhiễu
- Ballerini, M. et al. (2008). Interaction ruling animal collective behavior depends on topological rather than metric distance. *PNAS*. — 7 láng giềng theo tôpô
- three.js — https://threejs.org (MIT)
