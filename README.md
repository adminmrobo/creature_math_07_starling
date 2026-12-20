# creature_math_07_starling · 찌르레기 수학 연구실

> 숫자와 한글 자모로 만든 찌르레기 수백 마리가 노을 하늘에서 한 몸처럼 휘어 돕니다. 지휘자는 없습니다. 새마다 지키는 규칙은 셋뿐(부딪치지 말 것·옆과 방향 맞출 것·무리 가운데로 갈 것)이고, 그 셋은 모두 화살표(벡터)의 덧셈입니다. 값을 직접 바꿔 보며 확인하는 연구실 콘텐츠입니다.

글 · 안상선 ((주)M-Robo 대표) · Ahn Sangsun

생물 수학 시리즈 7편 · 1편 [해파리](https://github.com/adminmrobo/creature_math_01_jellyfish) · 3편 [아메바](https://github.com/adminmrobo/creature_math_03_amoeba)

![연구실 식구 표지](img/cover_starling.webp)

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
