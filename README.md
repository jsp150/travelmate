# TripMate AI

TripMate AI는 여행 국가, 도시, 일정, 예산, 여행 스타일을 입력하면 mock AI 데이터 기반으로 항공권, 호텔, 부가 서비스, Plus 일정 추천을 보여주는 Next.js MVP입니다.

## 로컬 실행

```bash
npm.cmd install
npm.cmd run dev
```

브라우저에서 `http://127.0.0.1:3000`으로 접속합니다.

## 배포 추천: Vercel

1. GitHub에 이 프로젝트를 push합니다.
2. Vercel에서 `New Project`를 선택합니다.
3. 이 GitHub repository를 import합니다.
4. Framework Preset은 `Next.js`를 선택합니다.
5. Build Command는 `npm run build`를 사용합니다.
6. Output Directory는 비워둡니다.
7. `Deploy`를 누릅니다.

현재 앱은 실제 API와 환경 변수를 사용하지 않으므로 Vercel 환경 변수 설정은 필요 없습니다.

## 배포 전 확인

```bash
npm.cmd run build
npm.cmd run lint
```

둘 다 성공하면 배포 준비가 된 상태입니다.

## 지원 여행지

- 일본: 도쿄, 오사카, 후쿠오카
- 프랑스: 파리, 니스, 리옹
- 미국: 뉴욕, 로스앤젤레스, 샌프란시스코
- 태국: 방콕, 푸켓, 치앙마이
