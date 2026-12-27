# AI Project Portfolio

인하대학교 인공지능공학과에서 진행한 두 팀 프로젝트와 후속 모델 검증, 관련 학회 연구를 정리했습니다.

[포트폴리오 열기](https://tommy02622.github.io/ai-project-portfolio/) · [4쪽 PDF](output/pdf/AI_Project_Portfolio_tommy02622.pdf) · [논문 요약 PDF](output/pdf/CIASC-research.pdf)

![AI Project Portfolio](assets/preview.jpg)

| 사례 | 담당 작업과 근거 | 상세 자료 |
|---|---|---|
| [Industrial Safety Vision](https://tommy02622.github.io/ai-project-portfolio/safety.html) · 2025 최우수상 | 데이터 구축, YOLOv8 학습, PC 추론. 후속 실험에서 작업자 재현율 31.4% → 87.9%. Orion O6는 X2 시뮬레이션까지 확인 | [실험 코드](https://github.com/tommy02622/Smart-Construction-Safety/tree/codex/safety-portfolio) |
| [EcoCache](https://tommy02622.github.io/ai-project-portfolio/ecocache.html) · 2026 우수상 | RAG 검색·평가, 시맨틱 캐시. 정답 문서가 있는 학사 질의 42건 중 38건에서 상위 3개에 정답 포함. 별도 중요도 분류 실험 F1 0.758 → 0.856 | [실험 코드](https://github.com/tommy02622/EcoCache/tree/codex/ecocache-portfolio) |

## 연구

[탄소 집약도 적응형 시맨틱 캐시 임계값 조정을 통한 RAG 파이프라인의 탄소 절감](https://tommy02622.github.io/ai-project-portfolio/research.html)

제7회 한국 인공지능 학술대회 학부생 논문 경진대회 · 학회 발표 기준 제2저자 · 2026.09.16 게재 수락. 학사 문서 검색과 파라미터별 실험을 담당했습니다.

## 시연 자료

- [영상 두 편과 사진 8개 탭](https://tommy02622.github.io/ai-project-portfolio/safety.html#videos)에서 프레임별 검출, 넘어짐 경고, 항목별 검출 점수를 확인할 수 있습니다.
- [캐시 재생](https://tommy02622.github.io/ai-project-portfolio/ecocache.html#replay)은 31개 답변을 준비한 뒤 501건을 처리한 실험을 재현합니다. 유사도와 중요도 분류 결과, 적중 여부, 생성 토큰만 표시하며 고객 원문은 포함하지 않습니다. 각 요청의 최근접 점수는 소수점 다섯 자리까지 표시했습니다.

## 영상 및 사진 출처

아래 자료의 출처와 변경 사항을 [상세 페이지](https://tommy02622.github.io/ai-project-portfolio/safety.html#sources)에도 표시했습니다. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Nesnad · Excavators – Kanagawa – 2026 Jan 16](https://commons.wikimedia.org/wiki/File:Excavators_-_Kanagawa_-_2026_Jan_16.webm)의 첫 330프레임을 무음으로 변환했습니다. 재학습한 YOLOv8n earth.onnx를 프레임마다 실행해 가장 높은 검출 점수와 해당 박스의 최근 4프레임 평균 좌표를 표시했습니다. 실제 위험 거리 판단이나 장비별 추적 ID는 사용하지 않았습니다.
- [Alam 외 · GMDCSA-24](https://zenodo.org/records/10889217)의 Subject 1 / Fall / 05를 음성 없이 변환했습니다. 해당 인물을 제외한 세 명의 영상으로 학습한 분류기의 누적 점수를 표시했습니다. 0.50 이상 3회 연속일 때 경고합니다. 2.70초는 경고가 처음 켜진 시각입니다. [저자 저장소의 라이선스](assets/gmd-license.txt)
- [Ultralytics Construction-PPE](https://docs.ultralytics.com/datasets/detect/construction-ppe/)의 작업자·보호구·지게차, [keremberke / Roboflow](https://huggingface.co/datasets/keremberke/construction-safety-object-detection)의 굴착기·덤프트럭, [Wu 외 · ARGus gold](https://doi.org/10.5281/zenodo.21535053) © China Construction Third Engineering Bureau (Shenzhen) Co., Ltd.의 개구부 사진입니다. 검토용 크기로 변환하고 브라우저에서 박스를 표시합니다.

## 사이트 구성

정적 HTML, CSS, JavaScript로 구현했습니다. 저장소 루트에서 `python -m http.server 8000` 실행 후 `http://localhost:8000`에서 확인할 수 있습니다. 글꼴은 [Geist](assets/geist-license.txt), [Instrument Serif](assets/serif-license.txt)와 [Noto Sans KR](assets/noto-license.txt)의 일부 글리프를 사용합니다. 추가 자료는 [Kickboard Safety Detection](https://github.com/tommy02622/Kickboard)에서 확인할 수 있습니다.
