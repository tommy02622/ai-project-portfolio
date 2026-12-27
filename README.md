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

## 사이트 구성

정적 HTML, CSS, JavaScript로 구현했습니다. 저장소 루트에서 `python -m http.server 8000` 실행 후 `http://localhost:8000`에서 확인할 수 있습니다. 영상은 기존 저장소의 [생성형 영상 추론 예시](https://github.com/tommy02622/Smart-Construction-Safety/blob/codex/safety-portfolio/videos_output/output_danger_zone_fixed.mp4)를 웹 재생용으로 변환했습니다. 그래프는 프로젝트의 측정 결과를 사용합니다.

글꼴은 [Geist](assets/geist-license.txt)와 [Noto Sans KR](assets/noto-license.txt)의 일부 글리프를 사용합니다. 추가 자료는 [Kickboard Safety Detection](https://github.com/tommy02622/Kickboard)에서 확인할 수 있습니다.
