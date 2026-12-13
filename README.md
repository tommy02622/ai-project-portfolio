# AI Project Portfolio

인하대학교 인공지능공학과에서 RAG 검색 평가와 컴퓨터비전 모델 개발 프로젝트를 진행했습니다. 프로젝트별로 제가 맡은 구현, 검증 결과, 아직 검증하지 못한 범위를 정리했습니다.

[웹 포트폴리오](https://tommy02622.github.io/ai-project-portfolio/) · [포트폴리오 PDF](https://tommy02622.github.io/ai-project-portfolio/output/pdf/AI_Project_Portfolio_tommy02622.pdf)

## EcoCache | 교내 공지 RAG와 시맨틱 캐시

- 교내 공지를 검색해 출처를 반환하고, 충분히 유사한 질문에는 저장된 답변을 재사용하는 팀 프로젝트입니다.
- **담당:** 공지·QA 데이터 구성, Qdrant 검색과 캐시 경로 구현, 검색·캐시 조건 평가에 참여했습니다.
- **검증:** 검색 조건 실험에서 정답 문서 ID가 있는 42문항의 Top-3 적중률은 90.48%였습니다. 별도 25문항 실험의 출처 정확도 24/25와는 측정 조건과 지표가 다릅니다.
- [코드와 평가지표](https://github.com/tommy02622/EcoCache) · [RAG 구현 및 실행 안내](https://github.com/tommy02622/EcoCache/tree/feat/langchain-rag)

## Smart Construction Safety | 건설 현장 위험 탐지

- 공개 안전 데이터를 선별하고 YOLOv8을 학습해 PC에서 사진·영상의 위험 요소를 확인하는 팀 프로젝트입니다.
- **담당:** 탐지 시나리오 설계, 데이터셋 구성, 학습, PC 추론 구현을 맡았습니다.
- **검증 범위:** 저장소에는 PC 추론 예시와 학습 로그가 있습니다. 보드용 RKNN 변환 파일은 NPU 실시간 동작이나 전력 절감 검증 결과가 아닙니다.
- [코드와 실행 제약](https://github.com/tommy02622/Smart-Construction-Safety) · [PC 추론 예시](https://github.com/tommy02622/Smart-Construction-Safety/blob/main/videos_output/output_hazard.mp4)

## Additional Work

[Kickboard Safety Detection](https://github.com/tommy02622/Kickboard) — 직접 촬영한 영상의 프레임 추출, 데이터 라벨링, 탐지 모델 학습. 실제 도로에서의 체계적 성능 검증은 후속 과제로 남겼습니다.
