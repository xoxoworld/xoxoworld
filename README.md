<!-- Header Section -->
<div align="center">
  <!-- Dynamic capsule render for header banner -->
  <img src="https://capsule-render.vercel.app/api?type=waving&color=auto&height=220&section=header&text=xoxo._.world&fontSize=45&animation=fadeIn&fontAlignY=38&desc=Full-Stack%20Developer&descAlignY=58&descSize=18" alt="Header Banner" />
  
</div>

<br/>

## 👤 About Me

안녕하세요, 풀스택 개발자 **xoxo**입니다.

웹디자인 · 퍼블리싱에서 출발해 프론트엔드를 거쳐, 지금은 화면 뒤의 데이터 · 권한 · API까지 직접 설계하고 테스트합니다. 보기 좋은 화면과 믿을 수 있는 서버를 함께 만드는 것이 목표입니다.

- **jayeon-platform**: 직접 퍼블리싱한 건설사 정적 사이트를 **Next.js + Supabase** 풀스택으로 다시 만들었습니다.
- **visit-booking-api**: 동시에 들어온 예약 중 하나만 받도록 DB 제약으로 막는 **Express + PostgreSQL** 예약 API입니다.
- **sitequote**: 여러 시공사가 함께 쓰는 견적 · 공정 관리 B2B SaaS를 **NestJS + Next.js**로 만들어 공개 데모로 배포했습니다.
- **harucourse**: 동네와 취향을 고르면 AI가 서울 하루 코스를 짜고, 시간과 영업 여부는 코드가 검사하는 **Next.js + Gemini** 앱입니다.

#### 📌 Key Highlights
- **풀스택 · [jayeon-platform](https://github.com/xoxoworld/jayeon-platform)** ([라이브](https://jayeon-platform.vercel.app)): 건설사 정적 사이트를 Next.js 16 + Supabase로 다시 만들어 배포 · 운영
  - **DB가 강제하는 권한**: owner · staff · demo 역할을 화면이 아니라 RLS와 컬럼 권한으로 나누고, 공개 데모 계정은 밤마다 다시 만드는 자기 사본만 수정
  - **관리 기능**: 견적문의 API(Zod · 허니팟 · 트랜잭션 안의 요청 횟수 제한)와 문의 관리, 시공실적 CMS(서명 URL 업로드 → `sharp` WebP → `updateTag`로 즉시 반영), FAQ · 메인 숫자 관리
  - **서비스 연동**: 방문 예약은 visit-booking-api에 역할이 담긴 Supabase 토큰을 넘겨 호출하고, 견적문의는 응답 뒤 sitequote로 전달. 실패하면 5분 ~ 12시간 간격으로 다시 보내고 `for update skip locked`로 한 번만
  - **품질**: 단위 · 통합(실제 DB) · E2E를 GitHub Actions에서 실행. Lighthouse 모바일 성능 메인 74 → 93 · 서브 페이지 94~97, 접근성 100
- **백엔드 · [visit-booking-api](https://github.com/xoxoworld/visit-booking-api)**: Express 5 · TypeScript · PostgreSQL(ORM 없이 SQL), Render + Neon 배포
  - 부분 유니크 인덱스로 동시 중복 예약 차단(동시 요청 10개 중 1개만 성공), 멱등성 키로 재시도 시 중복 방지
  - jayeon-platform의 **Supabase 토큰을 JWKS(ES256)로 검증**해, 비밀값을 공유하지 않고 역할별 권한 적용
  - Outbox 패턴 **이메일 알림**(일시적 오류만 재시도 · 중복 발송 방지 · 하루 상한), 요청 ID로 Vercel · Render 로그를 한 요청으로 연결
- **B2B SaaS · [sitequote](https://github.com/xoxoworld/sitequote)** ([라이브 데모](https://sitequote-web.vercel.app)): 여러 시공사가 함께 쓰는 견적 · 공정 관리 서비스. NestJS 12 · Prisma 7 · PostgreSQL 17 · Redis, 웹은 Next.js 16
  - **회사 격리 · 승인 흐름**: 모든 회사 데이터가 회사 범위를 강제하는 한 계층을 거치고 `(tenant_id, id)` 복합 키로 DB에서도 막음. 견적은 전이표 하나와 조건부 갱신이라 두 사람이 동시에 승인해도 한 명만 성공(409)
  - **고객 링크 · PDF · 알림**: 고객은 로그인 없이 링크에서 승인(토큰은 해시만 저장), 승인과 같은 트랜잭션에 남긴 작업이 PDF를 한 번만 생성. 상태 변경은 커밋 뒤 Redis → Socket.IO로 받는 사람에게만 실시간 알림
  - **공정 관리 · 현장 사진**: 승인되면 공종별 공정을 만들고 진행률 · 사진을 고객 링크에 공개(메모는 직원만). 사진은 앞 바이트로 형식 확인 후 큐가 방향 보정 · 위치 정보 제거 WebP로 변환
  - **연동 · 결제**: jayeon 문의가 연동 키(해시만 저장) · `Idempotency-Key`로 들어와 견적 요청이 됨. 고객은 링크에서 계약금 10%를 Toss(테스트 키)로 결제하고, 상태는 웹훅 본문이 아니라 Toss에 다시 조회한 결과로만 바꾸며 5분 점검이 놓친 승인 · 환불을 맞춤
  - **기성 청구 · 계약 변경**: 진행률만큼 회차별로 청구하는 별도 서비스 [sitequote-billing](https://github.com/xoxoworld/sitequote-billing)(Spring Boot 4 · Java 21)을 만들어 HMAC 서명 요청으로 연결. 마지막 회차가 남은 금액을 맞춰 합계가 계약 총액과 같고, 같은 `Idempotency-Key`로 다시 눌러도 한 회차. 고객이 변경을 승인하면 다음 청구부터 새 계약 금액으로 계산
  - **배포 · 테스트**: Vercel · Render · Neon · R2 무료 배포, 가입 없는 역할별 데모를 매일 자동 초기화. 단위 441 · 통합 477(실제 Postgres · Redis · S3) · E2E 49개를 CI에서 실행하고, 배포 후 실제 주소에서만 보인 문제 4가지를 찾아 고침 ([기록](https://github.com/xoxoworld/sitequote#배포하고-나서야-보인-문제))
- **AI 서비스 · [harucourse](https://github.com/xoxoworld/harucourse)** ([라이브](https://harucourse-one.vercel.app)): 서울 35개 동네의 하루 코스를 지도와 일정으로 짜 주는 앱. Next.js 16 · Prisma 7 · PostgreSQL · Better Auth · Gemini API · 카카오맵
  - **AI와 코드의 역할 분리**: AI는 후보 번호 · 순서 · 머무는 시간 · 이유만 고르고, 시각 · 이동 시간 · 영업 여부는 코드가 계산해 갈 수 없는 곳을 뺌
  - **코스 고쳐 쓰기**: 순서 변경과 한 곳 교체는 AI 없이 코드가 시각을 다시 계산하고, 고정한 곳을 뺀 나머지만 AI가 다시 짬. 꼭 갈 곳을 3곳까지 미리 넣을 수 있고, AI가 빼거나 순서를 틀리면 코드가 자리를 찾아 넣음. 실패하면 지금 코스를 그대로 둠
  - **로그인 · 저장 · 공유**: 구글로 로그인해 코스와 직접 찾은 팝업을 저장하고, 로그인 없이 보는 링크로 공유. 브라우저가 보낸 장소 번호와 머무는 시간만 받고 나머지는 서버가 다시 계산
  - **무료 한도 안에서 운영**: 모델이 바쁘거나 한도가 차면 다른 모델에 묻고, 그래도 안 되면 같은 검사를 거친 예시 코스를 안내와 함께 표시
  - **정확도 측정**: 실제 Gemini로 75번 재어 AI 답의 규칙 위반을 찾고, 코드 검사를 거친 최종 코스 75개에서는 위반을 찾지 못함([기록](https://github.com/xoxoworld/harucourse/blob/main/docs/stage4-accuracy.md)). 두 시간 넘게 일찍 끝나던 코스는 코드가 채우게 고쳐 75개 중 17개 → 70개 중 0개([기록](https://github.com/xoxoworld/harucourse/blob/main/docs/stage5-result.md)). 동네를 3곳에서 12곳, 19곳, 35곳(서울 25개 구 모두)으로 넓힐 때마다 다시 재어, AI가 짠 55개, 60개, 111개에서 위반을 찾지 못함. 35곳으로 넓히기 전, 이동 시간 계산을 실제 길에 맞춰 고친 뒤 19곳 모두에서 잰 57개에서도 찾지 못함([기록](https://github.com/xoxoworld/harucourse/blob/main/docs/stage6-result.md), [이동 시간](https://github.com/xoxoworld/harucourse/blob/main/docs/stage8b-result.md)). 꼭 갈 곳을 넣은 20번 중 19번은 모두 들어간 코스가 나오고 1번은 이유를 알리고 멈춤([기록](https://github.com/xoxoworld/harucourse/blob/main/docs/stage7b-result.md))
  - **실제 이동 시간**: 카카오 길찾기로 구간마다 걷기 · 대중교통 길과 시간을 받아, 늦어질 때만 시각을 다시 맞춤. 받지 못하면 직선거리로 어림한 값을 그대로 씀. 길 자료는 저장하지 않고 AI에도 보내지 않음
  - **화면과 접근성**: 지하철역 이름 표지판을 본뜬 화면. 휴대폰은 아래쪽 메뉴, PC는 조건 옆에 예시 코스와 지도를 배치. 일정을 스크롤하면 노선 위의 열차가 나아가고 지도가 지금 장소로 움직이며, 당일에는 지금 있을 곳과 출발 · 도착 시각을 표시. 다크 모드, 고대비 설정, 글자 200% 확대, 아이폰의 글자 크기 설정을 지원하고 홈 화면에 앱처럼 추가할 수 있음
  - **테스트**: 단위 290 · 통합 107(실제 Postgres) · E2E 127개를 CI에서 실행
- **교육**: ESTsoft 프론트엔드 13기 수료(팀 프로젝트 3회, 파이널 프로젝트 '깃깔나는 레시피'에서 메인 홈 · OpenAI Vision 식재료 인식 · 스마트 장보기 담당), SBS아카데미컴퓨터아트학원 웹디자인 · 웹퍼블리셔 과정 이수
- **AI 활용**: 서비스에는 OpenAI · Gemini API를, 개발에는 Claude · Gemini 같은 AI 코딩 도구를 활용

<br/>

<!-- Contact & Channel bar -->
<div align="center">
  <a href="mailto:sung021125@gmail.com">
    <img src="https://img.shields.io/badge/Gmail-sung021125%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white" alt="Gmail" />
  </a>
  &nbsp;
  <a href="https://github.com/xoxoworld">
    <img src="https://img.shields.io/badge/GitHub-xoxoworld-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub" />
  </a>
  &nbsp;
  <a href="https://square-digestion-18d.notion.site/xoxo-42fc202fe43c8142bbdcdf74ef60424e">
    <img src="https://img.shields.io/badge/Notion-Portfolio-000000?style=flat-square&logo=notion&logoColor=white" alt="Notion Portfolio" />
  </a>
  &nbsp;
  <a href="https://velog.io/@xoxoworld/posts">
    <img src="https://img.shields.io/badge/Velog-Tech_Blog-20C997?style=flat-square&logo=velog&logoColor=white" alt="Velog Tech Blog" />
  </a>
</div>

---

## ⭐ Featured Projects

#### 풀스택 · 백엔드

<div align="center">
  <table border="0">
    <tr>
      <td align="center" valign="top" width="50%">
        <a href="https://github.com/xoxoworld/sitequote">
          <b>sitequote</b>
        </a>
        <br/>
        <sub>여러 시공사가 함께 쓰는 건설 견적 · 공정 관리 B2B SaaS · 개인</sub>
        <br/>
        <sub>회사별 데이터 격리 · 역할별 견적 승인 · 로그인 없는 고객 링크 · PDF · 실시간 알림 · 공정 사진 · jayeon 문의 연동 · Toss 계약금 결제 · Spring Boot 기성 청구 · 계약 변경 · Vercel + Render 배포</sub>
        <br/><br/>
        <img src="https://img.shields.io/badge/NestJS%2012-1a1b26?style=flat-square&logo=nestjs&logoColor=2dd4bf" alt="NestJS 12" />
        <img src="https://img.shields.io/badge/Next.js%2016-1a1b26?style=flat-square&logo=nextdotjs&logoColor=2dd4bf" alt="Next.js 16" />
        <br/>
        <img src="https://img.shields.io/badge/Prisma%207-1a1b26?style=flat-square&logo=prisma&logoColor=2dd4bf" alt="Prisma 7" />
        <img src="https://img.shields.io/badge/PostgreSQL-1a1b26?style=flat-square&logo=postgresql&logoColor=2dd4bf" alt="PostgreSQL" />
        <img src="https://img.shields.io/badge/Redis-1a1b26?style=flat-square&logo=redis&logoColor=2dd4bf" alt="Redis" />
        <br/><br/>
        <a href="https://sitequote-web.vercel.app">
          <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Live Demo" />
        </a>
        <br/>
        <sub>🔓 Public Repo · 가입 없이 역할별 체험</sub>
      </td>
      <td align="center" valign="top" width="50%">
        <a href="https://github.com/xoxoworld/jayeon-platform">
          <b>jayeon-platform</b>
        </a>
        <br/>
        <sub>건설사 정적 사이트를 Next.js + Supabase 풀스택으로 재구축 · 개인</sub>
        <br/>
        <sub>견적문의 API · 관리자 문의 · 시공실적 CMS · 실적 필터 · 지역별 실적 · 상담 동선 · FAQ · 사이트 설정 · 방문 예약 · 알림 관리 · 역할별 RLS · 외부 API 연동 · sitequote 문의 전달 · 단위/통합/E2E CI</sub>
        <br/><br/>
        <img src="https://img.shields.io/badge/Next.js%2016-1a1b26?style=flat-square&logo=nextdotjs&logoColor=2dd4bf" alt="Next.js 16" />
        <img src="https://img.shields.io/badge/TypeScript-1a1b26?style=flat-square&logo=typescript&logoColor=2dd4bf" alt="TypeScript" />
        <br/>
        <img src="https://img.shields.io/badge/Supabase-1a1b26?style=flat-square&logo=supabase&logoColor=2dd4bf" alt="Supabase" />
        <img src="https://img.shields.io/badge/PostgreSQL-1a1b26?style=flat-square&logo=postgresql&logoColor=2dd4bf" alt="PostgreSQL" />
        <img src="https://img.shields.io/badge/Playwright-1a1b26?style=flat-square&logoColor=2dd4bf" alt="Playwright" />
        <br/><br/>
        <a href="https://jayeon-platform.vercel.app">
          <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Live Demo" />
        </a>
        <a href="https://jayeon-platform.vercel.app/admin">
          <img src="https://img.shields.io/badge/Admin_Demo-🔑-2dd4bf?style=flat-square" alt="Admin Demo" />
        </a>
        <br/>
        <sub>🔓 Public Repo · 원본 <a href="https://github.com/xoxoworld/JAYEON-CONSTRUCTION">정적 사이트</a></sub>
      </td>
    </tr>
    <tr>
      <td align="center" valign="top" width="50%">
        <a href="https://github.com/xoxoworld/visit-booking-api">
          <b>visit-booking-api</b>
        </a>
        <br/>
        <sub>건설사 현장 방문 견적 예약 REST API · 개인</sub>
        <br/>
        <sub>DB 제약으로 동시 중복 예약 차단 · 멱등성 키 · Supabase 토큰 JWKS 검증 · Outbox 이메일 알림 · 요청 ID · 구조화 로그 · Render + Neon 배포</sub>
        <br/><br/>
        <img src="https://img.shields.io/badge/Node.js-1a1b26?style=flat-square&logo=nodedotjs&logoColor=2dd4bf" alt="Node.js" />
        <img src="https://img.shields.io/badge/Express%205-1a1b26?style=flat-square&logo=express&logoColor=2dd4bf" alt="Express 5" />
        <br/>
        <img src="https://img.shields.io/badge/TypeScript-1a1b26?style=flat-square&logo=typescript&logoColor=2dd4bf" alt="TypeScript" />
        <img src="https://img.shields.io/badge/PostgreSQL-1a1b26?style=flat-square&logo=postgresql&logoColor=2dd4bf" alt="PostgreSQL" />
        <img src="https://img.shields.io/badge/Vitest-1a1b26?style=flat-square&logo=vitest&logoColor=2dd4bf" alt="Vitest" />
        <br/><br/>
        <a href="https://jayeon-platform.vercel.app/contact/visit">
          <img src="https://img.shields.io/badge/Live_Booking-🚀-2dd4bf?style=flat-square" alt="Live Booking" />
        </a>
        <a href="https://github.com/xoxoworld/visit-booking-api#api">
          <img src="https://img.shields.io/badge/API_Docs-📄-2dd4bf?style=flat-square" alt="API Docs" />
        </a>
        <br/>
        <sub>🔓 Public Repo</sub>
      </td>
      <td align="center" valign="top" width="50%">
        <a href="https://github.com/xoxoworld/harucourse">
          <b>harucourse</b>
        </a>
        <br/>
        <sub>AI가 짜 주는 서울 하루 코스 · 개인</sub>
        <br/>
        <sub>후보 안에서만 고르는 AI · 영업시간 검사 · 구글 로그인 · 코스 저장 · 공유 링크 · 팝업 등록 · 모델 전환과 예시 코스 · 정확도 측정 · 호출 한도 · 카카오맵 노선 · Vercel + Neon 배포</sub>
        <br/><br/>
        <img src="https://img.shields.io/badge/Next.js%2016-1a1b26?style=flat-square&logo=nextdotjs&logoColor=2dd4bf" alt="Next.js 16" />
        <img src="https://img.shields.io/badge/TypeScript-1a1b26?style=flat-square&logo=typescript&logoColor=2dd4bf" alt="TypeScript" />
        <br/>
        <img src="https://img.shields.io/badge/Gemini%20API-1a1b26?style=flat-square&logo=googlegemini&logoColor=2dd4bf" alt="Gemini API" />
        <img src="https://img.shields.io/badge/Prisma%207-1a1b26?style=flat-square&logo=prisma&logoColor=2dd4bf" alt="Prisma 7" />
        <img src="https://img.shields.io/badge/PostgreSQL-1a1b26?style=flat-square&logo=postgresql&logoColor=2dd4bf" alt="PostgreSQL" />
        <br/><br/>
        <a href="https://harucourse-one.vercel.app">
          <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Live Demo" />
        </a>
        <br/>
        <sub>🔓 Public Repo</sub>
      </td>
    </tr>
    <tr>
      <td align="center" valign="top" width="50%">
        <a href="https://github.com/xoxoworld/EST_fe_13_3rd_Finalproject">
          <b>깃깔나는 레시피</b>
        </a>
        <br/>
        <sub>AI 맞춤형 레시피 &amp; 요리 커뮤니티 · 4인 팀</sub>
        <br/>
        <sub>담당: 메인 홈 · OpenAI Vision 식재료 인식 · 스마트 장보기</sub>
        <br/><br/>
        <img src="https://img.shields.io/badge/React%2019-1a1b26?style=flat-square&logo=react&logoColor=2dd4bf" alt="React 19" />
        <img src="https://img.shields.io/badge/Supabase-1a1b26?style=flat-square&logo=supabase&logoColor=2dd4bf" alt="Supabase" />
        <br/>
        <img src="https://img.shields.io/badge/MUI-1a1b26?style=flat-square&logo=mui&logoColor=2dd4bf" alt="MUI" />
        <img src="https://img.shields.io/badge/Emotion-1a1b26?style=flat-square&logo=emotion&logoColor=2dd4bf" alt="Emotion" />
        <img src="https://img.shields.io/badge/OpenAI%20API-1a1b26?style=flat-square" alt="OpenAI" />
        <br/><br/>
        <a href="https://est-fe-13-3st-finalproject.vercel.app">
          <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Live Demo" />
        </a>
        <br/>
        <sub>🔓 Public Repo</sub>
      </td>
    </tr>
  </table>
</div>

#### UI · 인터랙션

<div align="center">
  <table border="0">
    <tr>
      <td align="center" valign="top" width="50%">
        <b>TOSS</b>
        <br/>
        <sub>토스 메인 &amp; 금융 상품 소개 페이지 리플리카</sub>
        <br/><br/>
        <img src="https://img.shields.io/badge/Next.js-1a1b26?style=flat-square&logo=nextdotjs&logoColor=2dd4bf" alt="Next.js" />
        <img src="https://img.shields.io/badge/TypeScript-1a1b26?style=flat-square&logo=typescript&logoColor=2dd4bf" alt="TypeScript" />
        <br/>
        <img src="https://img.shields.io/badge/Tailwind-1a1b26?style=flat-square&logo=tailwindcss&logoColor=2dd4bf" alt="Tailwind CSS" />
        <br/><br/>
        <a href="https://toss-flax.vercel.app">
          <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Live Demo" />
        </a>
        <br/>
        <sub>🔒 Private Repo</sub>
      </td>
      <td align="center" valign="top" width="50%">
        <b>slowpage</b>
        <br/>
        <sub>감성 북 아카이브 — GSAP 가로 스크롤 &amp; 3D 북 플립</sub>
        <br/><br/>
        <img src="https://img.shields.io/badge/GSAP-1a1b26?style=flat-square&logo=greensock&logoColor=2dd4bf" alt="GSAP" />
        <img src="https://img.shields.io/badge/SCSS-1a1b26?style=flat-square&logo=sass&logoColor=2dd4bf" alt="SCSS" />
        <br/>
        <img src="https://img.shields.io/badge/JavaScript-1a1b26?style=flat-square&logo=javascript&logoColor=2dd4bf" alt="JavaScript" />
        <br/><br/>
        <a href="https://s1.slowpage.shop">
          <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Live Demo" />
        </a>
        <br/>
        <sub>🔒 Private Repo</sub>
      </td>
    </tr>
  </table>
</div>

---

## ✍️ Tech Blog

프로젝트를 만들며 실제로 겪은 문제를 원인과 확인 과정까지 정리합니다. → [velog.io/@xoxoworld](https://velog.io/@xoxoworld/posts)

- [**배포했더니 요청 제한이 안 걸렸다**](https://velog.io/@xoxoworld/%EB%B0%B0%ED%8F%AC%ED%96%88%EB%8D%94%EB%8B%88-%EC%9A%94%EC%B2%AD-%EC%A0%9C%ED%95%9C%EC%9D%B4-%EC%95%88-%EA%B1%B8%EB%A0%B8%EB%8B%A4-Express-trust-proxy%EB%A5%BC-%EC%A7%90%EC%9E%91-%EB%8C%80%EC%8B%A0-%EC%8B%A4%EC%B8%A1%EC%9C%BC%EB%A1%9C-%EC%A0%95%ED%95%9C-%EA%B8%B0%EB%A1%9D) — 프록시 3단계를 실측해 Express `trust proxy`를 정하고, 그 근거를 테스트로 고정
- [**동시에 들어온 예약 10개 중 1개만 성공시키기**](https://velog.io/@xoxoworld/%EB%8F%99%EC%8B%9C%EC%97%90-%EB%93%A4%EC%96%B4%EC%98%A8-%EC%98%88%EC%95%BD-10%EA%B0%9C-%EC%A4%91-1%EA%B0%9C%EB%A7%8C-%EC%84%B1%EA%B3%B5%EC%8B%9C%ED%82%A4%EA%B8%B0-%EB%B6%80%EB%B6%84-%EC%9C%A0%EB%8B%88%ED%81%AC-%EC%9D%B8%EB%8D%B1%EC%8A%A4%EC%99%80-%EB%A9%B1%EB%93%B1%EC%84%B1-%ED%82%A4) — 부분 유니크 인덱스와 멱등성 키로 중복 예약을 DB에서 차단
- [**RLS 정책을 만들었는데 permission denied**](https://velog.io/@xoxoworld/RLS-%EC%A0%95%EC%B1%85%EC%9D%84-%EB%A7%8C%EB%93%A4%EC%97%88%EB%8A%94%EB%8D%B0-permission-denied-Supabase%EC%97%90%EC%84%9C-RLS%EC%99%80-GRANT%EB%8A%94-%EB%8B%A4%EB%A5%B8-%EB%AC%B8%EC%9D%B4%EB%8B%A4) — RLS는 "어떤 행", GRANT는 "어떤 동작" — 환경마다 다른 기본 권한에 기대지 않기
- [**E2E는 통과했는데 예약 완료 화면이 안 보였다**](https://velog.io/@xoxoworld/E2E%EB%8A%94-%ED%86%B5%EA%B3%BC%ED%96%88%EB%8A%94%EB%8D%B0-%EC%98%88%EC%95%BD-%EC%99%84%EB%A3%8C-%ED%99%94%EB%A9%B4%EC%9D%B4-%EC%95%88-%EB%B3%B4%EC%98%80%EB%8B%A4-%EC%8A%A4%ED%81%AC%EB%A1%A4-%EB%93%B1%EC%9E%A5-%EC%95%A0%EB%8B%88%EB%A9%94%EC%9D%B4%EC%85%98%EA%B3%BC-toBeVisible%EC%9D%98-%ED%95%A8%EC%A0%95) — 스크롤 등장 애니메이션과 `toBeVisible`이 `opacity: 0`을 놓친 이유
- [**다른 서비스의 로그인을 믿는 법**](https://velog.io/@xoxoworld/%EB%8B%A4%EB%A5%B8-%EC%84%9C%EB%B9%84%EC%8A%A4%EC%9D%98-%EB%A1%9C%EA%B7%B8%EC%9D%B8%EC%9D%84-%EB%AF%BF%EB%8A%94-%EB%B2%95-%EB%B9%84%EB%B0%80%EA%B0%92-%EA%B3%B5%EC%9C%A0-%EC%97%86%EC%9D%B4-Supabase-%ED%86%A0%ED%81%B0%EC%9D%84-JWKS%EB%A1%9C-%EA%B2%80%EC%A6%9D%ED%95%98%EA%B8%B0) — 비밀값 공유 없이 Supabase 토큰을 JWKS(ES256)로 검증하고, Custom Access Token Hook으로 역할 전달
- [**예약은 저장됐는데 알림 메일이 빠진다면?**](https://velog.io/@xoxoworld/%EC%98%88%EC%95%BD%EC%9D%80-%EC%A0%80%EC%9E%A5%EB%90%90%EB%8A%94%EB%8D%B0-%EC%95%8C%EB%A6%BC-%EB%A9%94%EC%9D%BC%EC%9D%B4-%EB%B9%A0%EC%A7%84%EB%8B%A4%EB%A9%B4-Outbox-%ED%8C%A8%ED%84%B4%EC%9C%BC%EB%A1%9C-%EB%88%84%EB%9D%BD-%EC%97%86%EC%9D%B4-%EB%91%90-%EB%B2%88-%EA%B0%80%EC%A7%80-%EC%95%8A%EA%B2%8C-%EB%B3%B4%EB%82%B4%EA%B8%B0) — Outbox 패턴으로 누락 없이, skip locked · 잠금 토큰 · Idempotency-Key로 두 번 가지 않게 이메일 알림 보내기
- [**공개 데모 계정에게 진짜 데이터를 숨기는 법**](https://velog.io/@xoxoworld/%EA%B3%B5%EA%B0%9C-%EB%8D%B0%EB%AA%A8-%EA%B3%84%EC%A0%95%EC%97%90%EA%B2%8C-%EC%A7%84%EC%A7%9C-%EB%8D%B0%EC%9D%B4%ED%84%B0%EB%A5%BC-%EC%88%A8%EA%B8%B0%EB%8A%94-%EB%B2%95-RLS-%EC%A0%95%EC%B1%85%EC%9D%80-OR%EB%A1%9C-%ED%95%A9%EC%B3%90%EC%A7%84%EB%8B%A4) — RLS 정책은 OR로 합쳐진다: 공개 읽기 정책을 anon 전용으로 좁히고, 데모는 밤마다 다시 만드는 자기 사본만 수정
- [**실제로는 0.2초에 보이는데 Lighthouse는 왜 6초라고 할까**](https://velog.io/@xoxoworld/%EC%8B%A4%EC%A0%9C%EB%A1%9C%EB%8A%94-0.2%EC%B4%88%EC%97%90-%EB%B3%B4%EC%9D%B4%EB%8A%94%EB%8D%B0-Lighthouse%EB%8A%94-%EC%99%9C-6%EC%B4%88%EB%9D%BC%EA%B3%A0-%ED%95%A0%EA%B9%8C-%EB%A9%94%EC%9D%B8-%ED%8E%98%EC%9D%B4%EC%A7%80-LCP%EB%A5%BC-%EC%AB%93%EC%95%84%EA%B0%84-%EA%B8%B0%EB%A1%9D) — LCP 요소를 직접 찍고, 요청을 종류별로 막아 시뮬레이션이 무엇을 세는지 확인해 메인 모바일 LCP를 7.6초 → 3.1~5.0초로(측정 주소에 따라 다름)
- [**Vercel 로그에서 본 오류를 Render 로그에서 어떻게 찾을까**](https://velog.io/@xoxoworld/Vercel-%EB%A1%9C%EA%B7%B8%EC%97%90%EC%84%9C-%EB%B3%B8-%EC%98%A4%EB%A5%98%EB%A5%BC-Render-%EB%A1%9C%EA%B7%B8%EC%97%90%EC%84%9C-%EC%96%B4%EB%96%BB%EA%B2%8C-%EC%B0%BE%EC%9D%84%EA%B9%8C-%EC%9A%94%EC%B2%AD-ID-%ED%95%98%EB%82%98%EB%A1%9C-%EB%91%90-%EC%84%9C%EB%B2%84-%EC%9E%87%EA%B8%B0) — 요청 ID를 jayeon(Vercel)→API(Render)로 넘기고 JSON 로그로 맞춰 두 서버 로그를 잇기. 확인하다 10분 주기 keep-alive가 하루 1~2회만 돌던 것도 발견
- [**로컬과 CI를 모두 통과했는데 배포하니 네 군데가 깨졌다**](https://velog.io/@xoxoworld/%EB%A1%9C%EC%BB%AC%EA%B3%BC-CI%EB%A5%BC-%EB%AA%A8%EB%91%90-%ED%86%B5%EA%B3%BC%ED%96%88%EB%8A%94%EB%8D%B0-%EB%B0%B0%ED%8F%AC%ED%95%98%EB%8B%88-%EB%84%A4-%EA%B5%B0%EB%8D%B0%EA%B0%80-%EA%B9%A8%EC%A1%8C%EB%8B%A4-Vercel-Render-R2%EC%97%90%EC%84%9C-%EC%B0%BE%EC%9D%80-%EB%AC%B8%EC%A0%9C%EB%93%A4) — 이유를 가린 사전 확인, 프록시 수, 환경 변수 속 공백, 여러 웹 서버의 동시 로그인 갱신을 실제 주소에서 찾아 고친 기록
- [**잠든 서버에 문의를 넘기면서 방문자는 기다리지 않게**](https://velog.io/@xoxoworld/%EC%9E%A0%EB%93%A0-%EC%84%9C%EB%B2%84%EC%97%90-%EB%AC%B8%EC%9D%98%EB%A5%BC-%EB%84%98%EA%B8%B0%EB%A9%B4%EC%84%9C-%EB%B0%A9%EB%AC%B8%EC%9E%90%EB%8A%94-%EA%B8%B0%EB%8B%A4%EB%A6%AC%EC%A7%80-%EC%95%8A%EA%B2%8C-after-%EC%9E%AC%EC%8B%9C%EB%8F%84-%EA%B7%B8%EB%A6%AC%EA%B3%A0-%EB%B0%B0%ED%8F%AC-%EC%88%9C%EC%84%9C) — `after()`로 응답 뒤에 보내고, UptimeRobot 재시도 · `for update skip locked` 차지 · 멱등성 키로 한 번만 넘기기. 재시도 주소도 잠든 서버를 기다리던 것과 배포 순서를 바꿨다가 겪은 일까지
- [**테스트 키인데 왜 결제가 안 끝날까**](https://velog.io/@xoxoworld/%ED%85%8C%EC%8A%A4%ED%8A%B8-%ED%82%A4%EC%9D%B8%EB%8D%B0-%EC%99%9C-%EA%B2%B0%EC%A0%9C%EA%B0%80-%EC%95%88-%EB%81%9D%EB%82%A0%EA%B9%8C-Toss-%EA%B2%B0%EC%A0%9C%EC%B0%BD-sandbox%EC%99%80-API-%ED%82%A4-%ED%97%88%EC%9A%A9-IP) — Toss 결제창은 테스트 키에서도 카드 앱 인증을 요구해 `sandbox` 옵션으로 해결하고, 같은 실패 문구 뒤의 원인을 네트워크 기록 → 서버 로그로 좁혀 API 키 허용 IP(403)를 찾은 기록
- [**응답을 못 받았다고 실패한 건 아니다**](https://velog.io/@xoxoworld/%EC%9D%91%EB%8B%B5%EC%9D%84-%EB%AA%BB-%EB%B0%9B%EC%95%98%EB%8B%A4%EA%B3%A0-%EC%8B%A4%ED%8C%A8%ED%95%9C-%EA%B1%B4-%EC%95%84%EB%8B%88%EB%8B%A4-%EC%9E%A0%EB%93%A0-%EC%B2%AD%EA%B5%AC-%EC%84%9C%EB%B2%84-%EC%95%9E%EC%9D%98-%ED%83%80%EC%9E%84%EC%95%84%EC%9B%83-%EC%88%9C%EC%84%9C%EC%99%80-%EC%9E%AC%EC%8B%9C%EB%8F%84) — 잠든 Spring Boot 청구 서버 앞에서 안쪽 타임아웃(25초)을 바깥쪽(30초)보다 짧게 두고, 응답이 끊긴 청구를 같은 `Idempotency-Key`로 다시 보냈을 때 200만 보고 빠뜨리던 감사 기록을 실제 기록 기준으로 한 번만 남기게 고친 기록

---

## 🛠️ Tech Stack

#### Frontend

<p>
  <img src="https://img.shields.io/badge/TypeScript-1a1b26?style=flat-square&logo=typescript&logoColor=3178C6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/JavaScript-1a1b26?style=flat-square&logo=javascript&logoColor=F7DF1E" alt="JavaScript" />
  <img src="https://img.shields.io/badge/React%2019-1a1b26?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Next.js-1a1b26?style=flat-square&logo=nextdotjs&logoColor=FFFFFF" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind--CSS%20v4-1a1b26?style=flat-square&logo=tailwindcss&logoColor=06B6D4" alt="Tailwind-CSS v4" />
  <img src="https://img.shields.io/badge/Sass%20%2F%20SCSS-1a1b26?style=flat-square&logo=sass&logoColor=CC6699" alt="Sass / SCSS" />
  <img src="https://img.shields.io/badge/GSAP-1a1b26?style=flat-square&logo=greensock&logoColor=88CE02" alt="GSAP" />
  <img src="https://img.shields.io/badge/HTML5-1a1b26?style=flat-square&logo=html5&logoColor=E34F26" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1a1b26?style=flat-square&logo=css3&logoColor=1572B6" alt="CSS3" />
</p>

#### Backend · Database

<p>
  <img src="https://img.shields.io/badge/Node.js-1a1b26?style=flat-square&logo=nodedotjs&logoColor=5FA04E" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-1a1b26?style=flat-square&logo=express&logoColor=FFFFFF" alt="Express" />
  <img src="https://img.shields.io/badge/NestJS-1a1b26?style=flat-square&logo=nestjs&logoColor=E0234E" alt="NestJS" />
  <img src="https://img.shields.io/badge/Java-1a1b26?style=flat-square&logo=openjdk&logoColor=FFFFFF" alt="Java" />
  <img src="https://img.shields.io/badge/Spring%20Boot-1a1b26?style=flat-square&logo=springboot&logoColor=6DB33F" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/Prisma-1a1b26?style=flat-square&logo=prisma&logoColor=FFFFFF" alt="Prisma" />
  <img src="https://img.shields.io/badge/Supabase-1a1b26?style=flat-square&logo=supabase&logoColor=3ECF8E" alt="Supabase" />
  <img src="https://img.shields.io/badge/PostgreSQL-1a1b26?style=flat-square&logo=postgresql&logoColor=4169E1" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Redis-1a1b26?style=flat-square&logo=redis&logoColor=FF4438" alt="Redis" />
  <img src="https://img.shields.io/badge/Zod-1a1b26?style=flat-square&logo=zod&logoColor=3E67B1" alt="Zod" />
  <img src="https://img.shields.io/badge/JWT-1a1b26?style=flat-square&logo=jsonwebtokens&logoColor=FFFFFF" alt="JWT" />
  <img src="https://img.shields.io/badge/Resend-1a1b26?style=flat-square&logo=resend&logoColor=FFFFFF" alt="Resend" />
</p>

#### Test · CI/CD · Deploy

<p>
  <img src="https://img.shields.io/badge/Vitest-1a1b26?style=flat-square&logo=vitest&logoColor=6E9F18" alt="Vitest" />
  <img src="https://img.shields.io/badge/Playwright-1a1b26?style=flat-square&logoColor=2EAD33" alt="Playwright" />
  <img src="https://img.shields.io/badge/Testing%20Library-1a1b26?style=flat-square&logo=testinglibrary&logoColor=E33332" alt="Testing Library" />
  <img src="https://img.shields.io/badge/GitHub%20Actions-1a1b26?style=flat-square&logo=githubactions&logoColor=2088FF" alt="GitHub Actions" />
  <img src="https://img.shields.io/badge/Vercel-1a1b26?style=flat-square&logo=vercel&logoColor=FFFFFF" alt="Vercel" />
  <img src="https://img.shields.io/badge/Render-1a1b26?style=flat-square&logo=render&logoColor=FFFFFF" alt="Render" />
  <img src="https://img.shields.io/badge/Neon-1a1b26?style=flat-square&logo=neon&logoColor=00E599" alt="Neon" />
  <img src="https://img.shields.io/badge/Git-1a1b26?style=flat-square&logo=git&logoColor=F05032" alt="Git" />
</p>

#### 사용해 본 기술

<p>
  <img src="https://img.shields.io/badge/FastAPI-1a1b26?style=flat-square&logo=fastapi&logoColor=009688" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Firebase-1a1b26?style=flat-square&logo=firebase&logoColor=FFCA28" alt="Firebase" />
  <img src="https://img.shields.io/badge/Astro-1a1b26?style=flat-square&logo=astro&logoColor=FF5D01" alt="Astro" />
  <img src="https://img.shields.io/badge/Vite-1a1b26?style=flat-square&logo=vite&logoColor=646CFF" alt="Vite" />
  <img src="https://img.shields.io/badge/Redux-1a1b26?style=flat-square&logo=redux&logoColor=764ABC" alt="Redux" />
  <img src="https://img.shields.io/badge/React%20Router-1a1b26?style=flat-square&logo=reactrouter&logoColor=CA4245" alt="React Router" />
  <img src="https://img.shields.io/badge/styled--components-1a1b26?style=flat-square&logo=styledcomponents&logoColor=DB7093" alt="styled-components" />
  <img src="https://img.shields.io/badge/Swiper-1a1b26?style=flat-square&logo=swiper&logoColor=6332F6" alt="Swiper" />
  <img src="https://img.shields.io/badge/Axios-1a1b26?style=flat-square&logo=axios&logoColor=5A29E4" alt="Axios" />
  <img src="https://img.shields.io/badge/Three.js-1a1b26?style=flat-square&logo=threedotjs&logoColor=FFFFFF" alt="Three.js" />
  <img src="https://img.shields.io/badge/WebGL-1a1b26?style=flat-square&logo=webgl&logoColor=990000" alt="WebGL" />
  <img src="https://img.shields.io/badge/Jest-1a1b26?style=flat-square&logo=jest&logoColor=C21325" alt="Jest" />
  <img src="https://img.shields.io/badge/Oxlint-1a1b26?style=flat-square&logo=oxlint&logoColor=F0B429" alt="Oxlint" />
  <img src="https://img.shields.io/badge/ESLint-1a1b26?style=flat-square&logo=eslint&logoColor=4B32C3" alt="ESLint" />
  <img src="https://img.shields.io/badge/Prettier-1a1b26?style=flat-square&logo=prettier&logoColor=F7B93E" alt="Prettier" />
</p>

#### Design · AI

<p>
  <img src="https://img.shields.io/badge/Figma-1a1b26?style=flat-square&logo=figma&logoColor=F24E1E" alt="Figma" />
  <img src="https://img.shields.io/badge/OpenAI%20API-1a1b26?style=flat-square&logoColor=FFFFFF" alt="OpenAI API" />
  <img src="https://img.shields.io/badge/Claude-1a1b26?style=flat-square&logo=claude&logoColor=D97756" alt="Claude" />
  <img src="https://img.shields.io/badge/Gemini-1a1b26?style=flat-square&logo=googlegemini&logoColor=8E75C2" alt="Gemini" />
</p>

---

## 🚀 Projects & Showcases

대표 프로젝트를 포함한 작업 목록입니다. 비공개 저장소는 코드 링크 없이 표시했습니다.

<details>
<summary><b>🧩 풀스택 · 백엔드</b> (7)</summary>

| 프로젝트 | 내용 | 기술 | 링크 |
| --- | --- | --- | --- |
| jayeon-platform | 건설사 정적 사이트를 풀스택으로 재구축 (대표 프로젝트) | Next.js 16 / Supabase Auth · Storage / RLS / sharp / Zod / Vitest / Playwright | [코드](https://github.com/xoxoworld/jayeon-platform) · [데모](https://jayeon-platform.vercel.app) |
| visit-booking-api | 현장 방문 예약 REST API (대표 프로젝트) | Express 5 / TypeScript / PostgreSQL / Resend / Vitest / Render + Neon | [코드](https://github.com/xoxoworld/visit-booking-api) · [예약 화면](https://jayeon-platform.vercel.app/contact/visit) |
| sitequote | 여러 시공사가 함께 쓰는 견적 · 공정 관리 B2B SaaS, 대표 프로젝트 (인증 · 회사 격리 · 견적 승인 · 직원 화면 · 고객 링크 · PDF · 실시간 알림 · 공정 관리 · jayeon 연동 · Toss 계약금 결제 · 기성 청구 · 계약 변경 · 공개 데모) | NestJS 12 / Prisma 7 / PostgreSQL 17 / Redis · BullMQ / Socket.IO / S3 / sharp / Next.js 16 / Spring Boot 4 / Vitest / Playwright | [데모](https://sitequote-web.vercel.app) · [코드](https://github.com/xoxoworld/sitequote) |
| sitequote-billing | sitequote의 기성 청구를 맡는 내부 API (회차 계산 · 계약 변경 반영 · HMAC 서명 검증) | Spring Boot 4 / Java 21 / JPA / Flyway / PostgreSQL / Testcontainers | [코드](https://github.com/xoxoworld/sitequote-billing) |
| harucourse | AI가 짜 주는 서울 하루 코스 (대표 프로젝트) | Next.js 16 / Prisma 7 / PostgreSQL / Better Auth / Gemini API / 카카오맵 / Vitest / Playwright | [코드](https://github.com/xoxoworld/harucourse) · [데모](https://harucourse-one.vercel.app) |
| JAYEON-CONSTRUCTION | jayeon-platform의 원본 — 직접 퍼블리싱한 건설사 정적 사이트 | Vite / SCSS / GSAP | [코드](https://github.com/xoxoworld/JAYEON-CONSTRUCTION) |
| SBS Academy | SBS 아카데미 컴퓨터아트학원 안산점 풀스택 실무 애플리케이션 | React / FastAPI / Python | 비공개 |

</details>

<details>
<summary><b>💻 웹 클론 · 인터랙티브 사이트</b> (22)</summary>

| 프로젝트 | 내용 | 기술 | 링크 |
| --- | --- | --- | --- |
| kakaomap | 카카오맵 클론 코딩 (Rust Wasm Dijkstra 경로 최단 연산 고도화) | FastAPI / Rust WASM / Leaflet | 비공개 |
| HYUNDAI_CARD | 현대카드 공식 웹사이트 클론 (Express 혜택 API & 인터랙티브 카드 시뮬레이션) | Express / Node.js / JS | 비공개 |
| POKEMON | 포켓몬 코리아 공식 웹사이트 리플리카 (Live API 프록시 백엔드 미들웨어) | Express / Axios / API Proxy | 비공개 |
| shinhan_card | 신한카드 메인 페이지 클론 (Vercel POST 제한 우회 Mock Data 파이프라인) | HTML / CSS / MockData | 비공개 |
| PORSCHE | 포르쉐코리아 공식 웹사이트 클론 코딩 (PDS & Astro 통합) | HTML / Astro / Vite | 비공개 |
| Ferrari | 페라리 공식 웹사이트 비주얼 및 인터랙션 클론 코딩 | React / Vite / Oxlint | 비공개 |
| COCA_COLA | 한국 코카-콜라 공식 브랜드 웹사이트 레이아웃 클론 코딩 | HTML / CSS / JS | 비공개 |
| SAMSUNG_CNT | 삼성물산 공식 웹사이트 반응형 네비게이션 및 스크롤 인터랙션 클론 | HTML / CSS / JS | 비공개 |
| BMW | BMW 코리아 공식 홈페이지 메가 메뉴 & 그리드 클론 코딩 | HTML / CSS / Vite | 비공개 |
| apple.com | 애플 코리아 공식 홈페이지 레이아웃 & 네비게이션 클론 | React / TS / Vite / Router | 비공개 |
| Starbucks | 스타벅스 코리아 공식 웹사이트 시즌 테마 & 메뉴 슬라이더 클론 | SCSS / TS / HTML | 비공개 |
| KFC | KFC 딜리버리 및 메뉴 주문 레이아웃 클론 코딩 | React / Vite / Oxlint | 비공개 |
| themuze.kr | 더뮤즈엔터테인먼트 공식 웹사이트 클론 코딩 | JavaScript / HTML | [데모](https://themuze-kr.vercel.app) (비공개) |
| blue-ocean | 비프의 푸른 바다 모험 - AI 인터랙티브 동화책 | Next.js / TS / Tailwind | [데모](https://blue-ocean-eight.vercel.app) (비공개) |
| acme | Static Landing Page & Corporate Design | — | [코드](https://github.com/xoxoworld/acme) · [데모](https://xoxoworld.github.io/acme/) |
| HYUNDAI | 현대자동차그룹 메인 추천 기능 클론 코딩 | — | 비공개 |
| SHINSEGAE | 신세계백화점 공식 홈페이지 메인 페이지 클론 코딩 (VIP 로그인 시뮬레이션) | Vite / jQuery / TweenMax | 비공개 |
| THE HYUNDAI | 현대백화점 공식 포털 사이트 클론 코딩 (Happiness-Sans 폰트 & API 미들웨어) | Vite / HTML / CSS / JS | 비공개 |
| SCENE-FLIX | 리센느(RESCENE) 팬메이드 아카이브 웹 애플리케이션 (극장식 모달 플레이어 & PWA) | HTML / SCSS / JS / Vite | 비공개 |
| Spotify Web Player | React 19과 TS 기반 스포티파이 웹 플레이어 클론 코딩 (가사 동기화 & 동적 테마) | React 19 / TS / Vite | 비공개 |
| kakaobank | 카카오뱅크 공식 홈페이지 메인 페이지 클론 코딩 (스크롤 감지 & Swiper) | HTML / SCSS / JS | 비공개 |
| Starfield | 스타필드 하남 공식 홈페이지 반응형 클론 코딩 (메가 메뉴 & Swiper 3D 카드) | HTML / SCSS / Tailwind v4 | 비공개 |

</details>

<details>
<summary><b>🎓 ESTsoft 프론트엔드 13기 프로젝트</b> (5)</summary>

| 프로젝트 | 내용 | 기술 | 링크 |
| --- | --- | --- | --- |
| FE13 · 3rd Team Project (Final) | '깃깔나는 레시피' AI 맞춤형 레시피 & 요리 커뮤니티 | React 19 / Supabase / MUI / Emotion / Oxlint | [코드](https://github.com/xoxoworld/EST_fe_13_3rd_Finalproject) · [데모](https://est-fe-13-3st-finalproject.vercel.app) |
| FE13 · 2nd Team Project | ROUNZ (팀 저장소 공개 미러) | — | [코드](https://github.com/xoxoworld/EST_fe_13_2nd_project) · [데모](https://xoxoworld.github.io/EST_fe_13_2nd_project/) |
| FE13 · 1st Team Project | EST CAMP (팀 저장소 공개 미러) | — | [코드](https://github.com/xoxoworld/EST_fe_13_1st_project) · [데모](https://xoxoworld.github.io/EST_fe_13_1st_project/) |
| news-app | Bootcamp News App Project | Next.js / JS / Tailwind | 비공개 |
| EST_shop | Shopping Cart Practice | — | [코드](https://github.com/xoxoworld/EST_shop) · [데모](https://xoxoworld.github.io/EST_shop/) |

</details>

<details>
<summary><b>🧪 React · API 실습</b> (18)</summary>

| 저장소 | 내용 | 링크 |
| --- | --- | --- |
| Basic-Review-Mission-8 | React 19 & Oxlint Linter Review Mission 8 | [코드](https://github.com/xoxoworld/Basic-Review-Mission-8) · [데모](https://basic-review-mission-8.vercel.app) |
| React-Basic-Review-Mission-7- | React Basic Review Mission 7 | [코드](https://github.com/xoxoworld/React-Basic-Review-Mission-7-) · [데모](https://react-basic-review-mission-7-dusky.vercel.app) |
| React-Basic-Mission---5 | React Basic Mission 5 | [코드](https://github.com/xoxoworld/React-Basic-Mission---5) · [데모](https://react-basic-mission-5.vercel.app) |
| React-Basic-Mission---3 | React Basic Mission 3 | [코드](https://github.com/xoxoworld/React-Basic-Mission---3) · [데모](https://react-basic-mission-3.vercel.app) |
| React-Basic-Mission---2 | React Basic Mission 2 | [코드](https://github.com/xoxoworld/React-Basic-Mission---2) · [데모](https://react-basic-mission-2.vercel.app) |
| React-Basic-Mission-1 | React Template Mission | [코드](https://github.com/xoxoworld/React-Basic-Mission-1) · [데모](https://xoxoworld.github.io/React-Basic-Mission-1/) |
| map_api | Kakao Map API Practice | [코드](https://github.com/xoxoworld/map_api) · [데모](https://xoxoworld.github.io/map_api/) |
| openweathermap | Weather API Practice | [코드](https://github.com/xoxoworld/openweathermap) |
| hooks-starter | React Hooks Study Starter Template | [코드](https://github.com/xoxoworld/hooks-starter) |
| usestate | React useState hook state management | [코드](https://github.com/xoxoworld/usestate) |
| lifeCycle | React Class Component Lifecycle & useEffect Hook | [코드](https://github.com/xoxoworld/lifeCycle) |
| contexAPI | React Context API global state management | [코드](https://github.com/xoxoworld/contexAPI) |
| ajax | React AJAX data fetching with axios & fetch API | [코드](https://github.com/xoxoworld/ajax) |
| todolist_ls | Todo List application with LocalStorage persistence | [코드](https://github.com/xoxoworld/todolist_ls) |
| Router | React Router navigation & page transitions | [코드](https://github.com/xoxoworld/Router) |
| Redux | Redux and global state management | [코드](https://github.com/xoxoworld/Redux) |
| swiper | Swiper library integration in React | [코드](https://github.com/xoxoworld/swiper) |
| NODEBOX | React 19 컴포넌트, State & 이벤트 기초 실습 | [코드](https://github.com/xoxoworld/NODEBOX) · [데모](https://nodebox-nu.vercel.app) |

</details>

<details>
<summary><b>📂 포트폴리오 · 템플릿 실험</b> (5)</summary>

| 프로젝트 | 내용 | 기술 | 링크 |
| --- | --- | --- | --- |
| Squarespace-Foundations | Squarespace Foundations 템플릿 모듈 아키텍처 리팩토링 | Node.js / TS / Python | 비공개 |
| web_portfolio_ex | React 19 + Tailwind v4 3대 브랜드(ESSENCE LAB, ROM&ND, SERENIQ) 포트폴리오 | React 19 / Tailwind v4 | 비공개 |
| portfolio-nextjs_supabase | Next.js & Supabase Portfolio | — | [코드](https://github.com/xoxoworld/portfolio-nextjs_supabase) · [데모](https://portfolio-nextjs-supabase-tau.vercel.app) |
| portfolio_ex | Vite React Portfolio | — | [코드](https://github.com/xoxoworld/portfolio_ex) · [데모](https://portfolio-ex-two.vercel.app) |
| 1st-project-ex | HTML/CSS Practice | — | [코드](https://github.com/xoxoworld/1st-project-ex) |

</details>

---

## ⚡ Recent Activity

<!-- START_SECTION:activity -->

- 🔨 [`harucourse`](https://github.com/xoxoworld/harucourse/commits)에 **77개 커밋** 푸시 — *"Merge pull request #27 from xoxoworld/fix/faster-map"* · *"perf: Load a small font subset first and keep zod out of the br…"* · *"Merge pull request #26 from xoxoworld/stage9f-standard"* (2026년 12월 25일)
- 🔀 [**harucourse**](https://github.com/xoxoworld/harucourse)에 PR [#27](https://github.com/xoxoworld/harucourse/pull/27) 오픈 (2026년 12월 25일)
- 🔀 [**harucourse**](https://github.com/xoxoworld/harucourse)에 PR [#26](https://github.com/xoxoworld/harucourse/pull/26) 오픈 (2026년 12월 25일)
- 🔀 [**harucourse**](https://github.com/xoxoworld/harucourse)에 PR [#25](https://github.com/xoxoworld/harucourse/pull/25) 오픈 (2026년 12월 25일)
- 🔀 [**harucourse**](https://github.com/xoxoworld/harucourse)에 PR [#24](https://github.com/xoxoworld/harucourse/pull/24) 오픈 (2026년 12월 25일)
- 🔀 [**harucourse**](https://github.com/xoxoworld/harucourse)에 PR [#23](https://github.com/xoxoworld/harucourse/pull/23) 오픈 (2026년 12월 25일)

<!-- END_SECTION:activity -->

---

## 📊 GitHub Insights

<div align="center">
  <table border="0">
    <tr>
      <td>
        <img src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=xoxoworld&theme=tokyonight" alt="GitHub Stats" height="160" />
      </td>
      <td>
        <img src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=xoxoworld&theme=tokyonight" alt="Top Languages" height="160" />
      </td>
    </tr>
  </table>
  
  <br/>
  
  <img src="https://streak-stats.demolab.com/?user=xoxoworld&theme=tokyonight&ring=2dd4bf&fire=2dd4bf&currStreakNum=2dd4bf&currStreakLabel=2dd4bf&sideNums=a9b1d6&sideLabels=a9b1d6&dates=a9b1d6&hide_border=true" alt="Streak Stats" />

  <!-- 3D Contribution Graph -->
  <img src="./profile-3d-contrib/profile-night-rainbow.svg" alt="3D Contribution Graph" />
</div>

---

## ☕ Off Duty

### 🌤️ 오늘의 서울 날씨

<div align="center">
  <!-- START_SECTION:weather -->
  <img src="./assets/weather.svg?v=2026122700" alt="오늘의 날씨 — 서울 (매일 자동 갱신)" width="840" />
  <!-- END_SECTION:weather -->
</div>

### 🐍 Contribution Snake

<div align="center">
  <img src="./assets/snake.svg" alt="GitHub Contribution Snake" width="840" />
</div>
