# 등촌중 과학정보부 교직원 연수 발표 웹사이트

등촌중학교 과학정보부 연수용 발표 웹사이트입니다.

한 자료 안에 다음 세 주제를 포함합니다.

- 생태전환교육: AI-Green Road, 생태전환교육의 달, 센서·AI 기반 탐구
- 미세먼지 대응: 제7차 미세먼지 계절관리제, 학교 현장 점검, 민감군 보호
- 개인정보보호연수: 기존 개인정보보호 완성본 흐름을 유지하고 등촌중 로고로 교체

## 로컬 실행

```powershell
npm install
npm run dev
```

브라우저에서 표시되는 로컬 주소로 접속하면 발표 화면을 볼 수 있습니다.

## 발표 조작

- `Enter` 또는 `F`: 전체화면 시작/종료
- `Esc`: 전체화면 종료
- 오른쪽 방향키, PageDown, Space: 다음 장면
- 왼쪽 방향키, PageUp: 이전 장면
- Home: 처음 장면
- End: 마지막 장면
- 전체화면에서 마우스 클릭: 다음 장면
- 모바일 전체화면: 좌우 스와이프로 이전/다음 장면 이동

## Vercel 배포 설정

| 항목 | 값 |
| --- | --- |
| Framework Preset | Vite |
| Root Directory | 비워둠 |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

## 포함 자료

- 원본 PDF에서 잘라낸 생태전환교육 및 미세먼지 대응 자료 컷
- 등촌중학교 로고 및 파비콘
- 기존 개인정보보호 연수 배경·오브젝트·APM 실습 화면
- 장면별 텍스트 효과, 오브젝트 애니메이션, Web Audio 합성 효과음
