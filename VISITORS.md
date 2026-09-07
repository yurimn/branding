# 방문자 집계

방문자 표시와 프론트 집계 요청은 사용자의 요청으로 현재 비활성화했다.
루트 레이아웃에서 `VisitorCounter`를 렌더링하지 않는다. API와 DB 구현은 유지하며,
원격 DB 연결을 완료한 뒤 컴포넌트를 다시 배치하면 오늘·전체 방문자를 표시할 수 있다.
`POST /api/visitor`는 방문을 등록하고 `GET /api/visitor`는 집계만 읽는다.

## 집계 기준

- `yurim_visitor_id` 무작위 UUID 쿠키 기준의 고유 브라우저 수다. 실제 사람 수와 같지는 않다.
- 전체: 식별 쿠키별 최초 방문 한 번. 오늘: 한국 시간 날짜별·식별 쿠키별 한 번.
- 새로고침, 같은 쿠키의 동시 요청은 DB의 기본키와 트랜잭션으로 중복 처리한다.
- 쿠키는 HttpOnly, SameSite=Lax, 1년 유지이며 HTTPS에서는 Secure를 사용한다.
- 쿠키 삭제·시크릿 창·다른 브라우저는 새 방문자로 집계된다.
- IP, User-Agent, 페이지 내용은 저장하지 않는다. 이전의 헤더 기반 카운터와 쿠키는 폐기한다.
- DB 장애 시 503을 반환하고 화면에는 대시와 연결 중단 상태를 표시한다. 가짜 수치를 표시하지 않는다.
- 별도의 봇 판별이나 부정 집계 방지 서비스는 포함하지 않는다.

## 로컬 DB

연결 환경변수가 없으면 프로젝트의 `.data/visitors.db`에 SQLite DB를 생성한다.
`@libsql/client`로 연결하며 첫 요청에 테이블을 초기화한다. 서버를 재시작해도 파일에 저장된다.
DB 파일과 보조 파일은 Git에서 제외한다. 로컬 검증 방문도 집계에 포함된다.

```sh
npm run dev -- --hostname 127.0.0.1 --port 3000
```

## 배포 DB 연결

배포 구성은 Vercel + Turso로 결정했지만 DB 연결 작업은 보류 중이다. Next.js 페이지와 방문자 API를 Vercel에
함께 배포하고, 방문 기록은 Turso의 원격 libSQL DB에 저장한다.
별도의 백엔드 서버는 운영하지 않는다.

연결 순서:

1. Turso 계정에서 이 사이트 전용 DB를 생성한다.
2. DB URL과 인증 토큰을 Vercel 프로젝트의 Production 환경변수에 등록한다.
3. 배포 후 `/api/visitor`의 정상 응답과 동일 쿠키의 중복 집계 방지를 확인한다.

로컬은 기존 SQLite를 유지한다. Preview 환경에서 집계를 사용할 때는 별도의
테스트 DB를 연결해 운영 방문 수와 섞이지 않게 한다. 인증 토큰은 채팅에
붙여넣지 않고 서비스 설정이나 로컬 비밀 환경변수로 전달한다.

`.env.example`을 참고해 로컬 `.env.local` 또는 배포 환경에 아래 변수를 설정한다.
비밀값은 `NEXT_PUBLIC_` 변수나 저장소에 넣지 않는다.

```text
VISITOR_DATABASE_URL=libsql://your-database.turso.io
VISITOR_DATABASE_AUTH_TOKEN=your-server-only-token
```

원격 libSQL DB가 연결되면 동일한 테이블이 자동 생성된다. Vercel에서는 로컬 파일을
영구 저장소로 사용하지 않도록 원격 URL을 필수로 검사한다. 일반 Node 서버에서
SQLite를 사용할 경우 `.data`가 영구 볼륨에 있어야 한다.

현재 확인 완료 범위는 로컬 SQLite다. 원격 DB는 아직 제공되거나 연결되지 않았다.

## 저장 구조

- `visitors(id PRIMARY KEY, first_seen)`: 최초 방문 브라우저.
- `visitor_days(day, visitor_id, PRIMARY KEY(day, visitor_id))`: 일별 방문 브라우저.

서버 코드: `app/lib/server/visitor.ts` · API: `app/api/visitor/route.ts`.
