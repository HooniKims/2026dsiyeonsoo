import { assetPath } from "./assetPath";

export type CinematicVisual = {
  src: string;
  alt: string;
};

const asset = (index: number) => assetPath(`/assets/cinematic/page-${String(index).padStart(2, "0")}.webp`);

export const cinematicVisuals: Record<string, CinematicVisual> = {
  "training-opening": {
    src: asset(1),
    alt: "네 가지 연수 주제를 연결하는 역동적인 이미지",
  },
  "eco-opening": {
    src: asset(2),
    alt: "생태전환교육의 달을 표현한 살아 움직이는 달력 이미지",
  },
  "eco-definition": {
    src: asset(3),
    alt: "학교 운영과 생태 실천이 연결되는 생태 교육 이미지",
  },
  "eco-ai-programs": {
    src: asset(4),
    alt: "스마트팜과 센서, AI 분석이 연결되는 생태 탐구 이미지",
  },
  "eco-data-loop": {
    src: asset(5),
    alt: "센서 수집과 분석, 실천이 순환하는 데이터 루프 이미지",
  },
  "eco-schedule": {
    src: asset(6),
    alt: "수업과 캠페인을 하나로 묶는 행사 일정 이미지",
  },
  "eco-actions": {
    src: asset(7),
    alt: "생태전환교육 실행 기준과 AI 활용을 표현한 이미지",
  },
  "dust-opening": {
    src: asset(8),
    alt: "미세먼지 주의와 보호 행동을 표현한 이미지",
  },
  "dust-plan": {
    src: asset(9),
    alt: "월 1회 미세먼지 대응 점검을 표현한 이미지",
  },
  "dust-checklist": {
    src: asset(10),
    alt: "장비와 사람, 수업, 학생 보호를 함께 점검하는 이미지",
  },
  "dust-sensor": {
    src: asset(11),
    alt: "미세먼지 측정기와 공기질 변화를 표현한 이미지",
  },
  "dust-leaflet-front": {
    src: asset(12),
    alt: "배출 관리와 계절관리제 방향을 표현한 이미지",
  },
  "dust-leaflet-back": {
    src: asset(13),
    alt: "실내 공기 관리와 민감군 보호를 표현한 이미지",
  },
  "dust-actions": {
    src: asset(14),
    alt: "고농도 미세먼지 상황에서 순서대로 대응하는 이미지",
  },
};
