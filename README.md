<!-- Header Section -->
<div align="center">
  <!-- Dynamic capsule render for header banner -->
  <img src="https://capsule-render.vercel.app/api?type=waving&color=auto&height=220&section=header&text=xoxo._.world&fontSize=45&animation=fadeIn&fontAlignY=38&desc=Full-Stack%20Developer&descAlignY=58&descSize=18" alt="Header Banner" />
  
</div>

<br/>

## 👤 About Me

안녕하세요, 풀스택 개발자 **xoxo**입니다.

프론트엔드에서 출발해 화면 뒤의 데이터 · 권한 · API까지 직접 설계하고 테스트하는 쪽으로 범위를 넓혀 왔습니다. 직접 퍼블리싱한 건설사 정적 사이트를 **Next.js + Supabase**로 다시 만든 **jayeon-platform**, 동시에 들어오는 예약 요청을 DB 제약으로 막는 **Express + PostgreSQL** 예약 API **visit-booking-api**처럼 — 보기 좋은 화면과 믿을 수 있는 서버를 함께 만드는 것을 목표로 합니다.

#### 📌 Key Highlights
- **풀스택 · jayeon-platform**: Next.js 16 App Router + Supabase(Postgres · RLS · Auth). 공개 견적문의 API(Zod 검증 · DB 트랜잭션 안의 요청 횟수 제한 · 허니팟)와 관리자 문의 관리(로그인 · 상태 · 담당자 · 메모)를 만들고, owner · staff · demo 역할별 권한을 화면이 아니라 **RLS와 컬럼 권한으로 DB에서 강제**. 공개 데모 계정 · 야간 자동 초기화, 단위 · 통합(실제 DB) · E2E 테스트를 GitHub Actions에서 실행. 방문 예약 화면은 따로 배포한 visit-booking-api를 브라우저에서 직접 호출(CORS · 콜드 스타트 안내 · 멱등성 키로 재시도 시 중복 예약 방지)
- **백엔드 · visit-booking-api**: Express 5 · TypeScript · PostgreSQL을 ORM 없이 SQL로 작성. 부분 유니크 인덱스로 동시 중복 예약 차단, 멱등성 키, JWT 관리자 인증, 같은 테스트를 실제 PostgreSQL 17에서도 실행. **Render + Neon에 배포**해 jayeon-platform이 실제로 사용하며, Cloudflare · Render 프록시 체인을 실측해 요청 횟수 제한이 진짜 클라이언트 IP를 보도록 고치고, GitHub Actions로 매일 데모 초기화
- **ESTsoft 프론트엔드 13기 수료**: 3차례 팀 프로젝트 완수. 파이널 '깃 깔나는 레시피'에서 메인 홈 · OpenAI Vision 식재료 인식(Edge Functions로 키 격리) · 스마트 장보기 담당
- **AI 활용**: 서비스에는 OpenAI API를, 개발에는 Claude · Gemini 등 AI 코딩 도구를 활용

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
      <td align="center" valign="top" width="33%">
        <a href="https://github.com/xoxoworld/jayeon-platform">
          <b>jayeon-platform</b>
        </a>
        <br/>
        <sub>건설사 정적 사이트를 Next.js + Supabase 풀스택으로 재구축 · 개인</sub>
        <br/>
        <sub>견적문의 API · 관리자 문의 관리 · 역할별 RLS · 방문 예약(외부 API 연동) · 단위/통합/E2E CI</sub>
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
      <td align="center" valign="top" width="33%">
        <a href="https://github.com/xoxoworld/visit-booking-api">
          <b>visit-booking-api</b>
        </a>
        <br/>
        <sub>건설사 현장 방문 견적 예약 REST API · 개인</sub>
        <br/>
        <sub>DB 제약으로 동시 중복 예약 차단 · 멱등성 키 · JWT · CORS · Render + Neon 배포</sub>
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
      <td align="center" valign="top" width="33%">
        <a href="https://github.com/xoxoworld/EST_fe_13_3rd_Finalproject">
          <b>깃 깔나는 레시피</b>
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
        <a href="http://s1.slowpage.shop">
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
  <img src="https://img.shields.io/badge/Supabase-1a1b26?style=flat-square&logo=supabase&logoColor=3ECF8E" alt="Supabase" />
  <img src="https://img.shields.io/badge/PostgreSQL-1a1b26?style=flat-square&logo=postgresql&logoColor=4169E1" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Zod-1a1b26?style=flat-square&logo=zod&logoColor=3E67B1" alt="Zod" />
  <img src="https://img.shields.io/badge/JWT-1a1b26?style=flat-square&logo=jsonwebtokens&logoColor=FFFFFF" alt="JWT" />
</p>

#### Test · CI/CD · Deploy

<p>
  <img src="https://img.shields.io/badge/Vitest-1a1b26?style=flat-square&logo=vitest&logoColor=6E9F18" alt="Vitest" />
  <img src="https://img.shields.io/badge/Playwright-1a1b26?style=flat-square&logoColor=2EAD33" alt="Playwright" />
  <img src="https://img.shields.io/badge/Testing%20Library-1a1b26?style=flat-square&logo=testinglibrary&logoColor=E33332" alt="Testing Library" />
  <img src="https://img.shields.io/badge/GitHub%20Actions-1a1b26?style=flat-square&logo=githubactions&logoColor=2088FF" alt="GitHub Actions" />
  <img src="https://img.shields.io/badge/Vercel-1a1b26?style=flat-square&logo=vercel&logoColor=FFFFFF" alt="Vercel" />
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

<details>
  <summary>🧩 <b>Full-Stack & Backend</b></summary>
  <br/>
  <div align="center">
    <table border="0">
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/jayeon-platform"><b>jayeon-platform</b></a>
          <br/>
          <sub>Next.js 16 · Supabase Auth · RLS · Zod · Vitest · Playwright</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/visit-booking-api"><b>visit-booking-api</b></a>
          <br/>
          <sub>Express 5 · TypeScript · PostgreSQL · Vitest</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/JAYEON-CONSTRUCTION"><b>JAYEON-CONSTRUCTION</b></a>
          <br/>
          <sub>jayeon-platform의 원본 — 직접 퍼블리싱한 건설사 정적 사이트 (Vite · SCSS · GSAP)</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/SBS%20Academy-React%20%2F%20FastAPI%20%2F%20Python-1a1b26?style=for-the-badge&logo=fastapi&logoColor=2dd4bf" alt="SBS Academy" />
          <br/>
          <sub>SBS 아카데미 컴퓨터아트학원 안산점 풀스택 실무 애플리케이션 (React + FastAPI)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
    </table>
  </div>
</details>

<details>
  <summary>💻 <b>Web Clones & Interactive Sites</b></summary>
  <br/>
  <div align="center">
    <table border="0">
      <tr>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/kakaomap-FastAPI%20%2F%20Rust%20WASM%20%2F%20Leaflet-1a1b26?style=for-the-badge&logo=fastapi&logoColor=2dd4bf" alt="kakaomap" />
          <br/>
          <sub>카카오맵 클론 코딩 (Rust Wasm Dijkstra 경로 최단 연산 고도화)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/HYUNDAI__CARD-Express%20%2F%20Node.js%20%2F%20JS-1a1b26?style=for-the-badge&logo=express&logoColor=2dd4bf" alt="HYUNDAI_CARD" />
          <br/>
          <sub>현대카드 공식 웹사이트 고정밀 클론 (Express 혜택 API & 인터랙티브 카드 시뮬레이션)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/POKEMON-Express%20%2F%20Axios%20%2F%20API%20Proxy-1a1b26?style=for-the-badge&logo=express&logoColor=2dd4bf" alt="POKEMON" />
          <br/>
          <sub>포켓몬 코리아 공식 웹사이트 고해상도 리플리카 (Live API 프록시 백엔드 미들웨어)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/shinhan__card-HTML%20%2F%20CSS%20%2F%20MockData-1a1b26?style=for-the-badge&logo=javascript&logoColor=2dd4bf" alt="shinhan_card" />
          <br/>
          <sub>신한카드 메인 페이지 고해상도 클론 (Vercel POST 제한 우회 Mock Data 파이프라인)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/PORSCHE-HTML%20%2F%20Astro%20%2F%20Vite-1a1b26?style=for-the-badge&logo=vite&logoColor=2dd4bf" alt="PORSCHE" />
          <br/>
          <sub>포르쉐코리아 공식 웹사이트 고정밀 클론 코딩 (PDS & Astro 통합)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/Ferrari-React%20%2F%20Vite%20%2F%20Oxlint-1a1b26?style=for-the-badge&logo=react&logoColor=2dd4bf" alt="Ferrari" />
          <br/>
          <sub>페라리 공식 웹사이트 고해상도 비주얼 및 인터랙션 클론 코딩</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/COCA__COLA-HTML%20%2F%20CSS%20%2F%20JS-1a1b26?style=for-the-badge&logo=javascript&logoColor=2dd4bf" alt="COCA_COLA" />
          <br/>
          <sub>한국 코카-콜라 공식 브랜드 웹사이트 트렌디 레이아웃 클론 코딩</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/SAMSUNG__CNT-HTML%20%2F%20CSS%20%2F%20JS-1a1b26?style=for-the-badge&logo=javascript&logoColor=2dd4bf" alt="SAMSUNG_CNT" />
          <br/>
          <sub>삼성물산 공식 웹사이트 반응형 네비게이션 및 스크롤 인터랙션 클론</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/BMW-HTML%20%2F%20CSS%20%2F%20Vite-1a1b26?style=for-the-badge&logo=vite&logoColor=2dd4bf" alt="BMW" />
          <br/>
          <sub>BMW 코리아 공식 홈페이지 메가 메뉴 & 고해상도 그리드 클론 코딩</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/apple.com-React%20%2F%20TS%20%2F%20Vite%20%2F%20Router-1a1b26?style=for-the-badge&logo=react&logoColor=2dd4bf" alt="apple.com" />
          <br/>
          <sub>애플 코리아 공식 홈페이지 프리미엄 레이아웃 & 네비게이션 클론</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/Starbucks-SCSS%20%2F%20TS%20%2F%20HTML-1a1b26?style=for-the-badge&logo=sass&logoColor=2dd4bf" alt="Starbucks" />
          <br/>
          <sub>스타벅스 코리아 공식 웹사이트 시즌 테마 & 메뉴 슬라이더 클론</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/KFC-React%20%2F%20Vite%20%2F%20Oxlint-1a1b26?style=for-the-badge&logo=react&logoColor=2dd4bf" alt="KFC" />
          <br/>
          <sub>KFC 딜리버리 및 메뉴 주문 레이아웃 픽셀 단위 정밀 클론 코딩</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/themuze.kr-JavaScript%20%2F%20HTML-1a1b26?style=for-the-badge&logo=javascript&logoColor=2dd4bf" alt="themuze.kr" />
          <br/>
          <sub>더뮤즈엔터테인먼트 공식 웹사이트 고해상도 클론 코딩</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
          <a href="https://themuze-kr.vercel.app">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/blue--ocean-Next.js%20%2F%20TS%20%2F%20Tailwind-1a1b26?style=for-the-badge&logo=nextdotjs&logoColor=2dd4bf" alt="blue-ocean" />
          <br/>
          <sub>비프의 푸른 바다 모험 - AI 인터랙티브 동화책</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
          <a href="https://blue-ocean-eight.vercel.app">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/acme">
            <b>acme</b>
          </a>
          <br/>
          <sub>Static Landing Page & Corporate Design</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://xoxoworld.github.io/acme/">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/HYUNDAI-1a1b26?style=for-the-badge" alt="HYUNDAI" />
          <br/>
          <sub>현대자동차그룹 메인 추천 기능 클론 코딩</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/SHINSEGAE-Vite%20%2F%20jQuery%20%2F%20TweenMax-1a1b26?style=for-the-badge&logo=vite&logoColor=2dd4bf" alt="SHINSEGAE" />
          <br/>
          <sub>신세계백화점 공식 홈페이지 메인 페이지 고해상도 클론 코딩 (VIP 로그인 시뮬레이션)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/THE%20HYUNDAI-Vite%20%2F%20HTML%20%2F%20CSS%20%2F%20JS-1a1b26?style=for-the-badge&logo=vite&logoColor=2dd4bf" alt="THE HYUNDAI" />
          <br/>
          <sub>현대백화점 공식 포털 사이트 정밀 클론 코딩 (Happiness-Sans 폰트 & API 미들웨어)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/SCENE--FLIX-HTML%20%2F%20SCSS%20%2F%20JS%20%2F%20Vite-1a1b26?style=for-the-badge&logo=vite&logoColor=2dd4bf" alt="SCENE-FLIX" />
          <br/>
          <sub>리센느(RESCENE) 팬메이드 아카이브 웹 애플리케이션 (극장식 모달 플레이어 & PWA)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/Spotify%20Web%20Player-React%2019%20%2F%20TS%20%2F%20Vite-1a1b26?style=for-the-badge&logo=react&logoColor=2dd4bf" alt="Spotify Web Player" />
          <br/>
          <sub>React 19과 TS 기반 스포티파이 웹 플레이어 클론 코딩 (가사 동기화 & 동적 테마)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/kakaobank__-HTML%20%2F%20SCSS%20%2F%20JS-1a1b26?style=for-the-badge&logo=sass&logoColor=2dd4bf" alt="kakaobank_" />
          <br/>
          <sub>카카오뱅크 공식 홈페이지 메인 페이지 클론 코딩 (스크롤 감지 & Swiper)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/Starfield-HTML%20%2F%20SCSS%20%2F%20Tailwind%20v4-1a1b26?style=for-the-badge&logo=tailwindcss&logoColor=2dd4bf" alt="Starfield" />
          <br/>
          <sub>스타필드 하남 공식 홈페이지 반응형 클론 코딩 (메가 메뉴 & Swiper 3D 카드)</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
    </table>
  </div>
</details>

<details>
  <summary>🎓 <b>ESTsoft Frontend Bootcamp (FE 13) Projects</b></summary>
  <br/>
  <div align="center">
    <table border="0">
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/EST_fe_13_3rd_Finalproject">
            <b>FE13 · 3rd Team Project (Final)</b>
          </a>
          <br/>
          <sub>'깃 깔나는 레시피' AI 맞춤형 레시피 & 요리 커뮤니티 (React 19, Supabase, MUI, Emotion, Oxlint)</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://est-fe-13-3st-finalproject.vercel.app">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/EST_fe_13_2nd_project">
            <b>FE13 · 2nd Team Project</b>
          </a>
          <br/>
          <sub>ROUNZ (Public Mirror)</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://xoxoworld.github.io/EST_fe_13_2nd_project/">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/EST_fe_13_1st_project">
            <b>FE13 · 1st Team Project</b>
          </a>
          <br/>
          <sub>EST CAMP (Public Mirror)</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://xoxoworld.github.io/EST_fe_13_1st_project/">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/news--app-Next.js%20%2F%20JS%20%2F%20Tailwind-1a1b26?style=for-the-badge&logo=nextdotjs&logoColor=2dd4bf" alt="news-app" />
          <br/>
          <sub>Bootcamp News App Project</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/EST_shop">
            <b>EST_shop</b>
          </a>
          <br/>
          <sub>Shopping Cart Practice</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://xoxoworld.github.io/EST_shop/">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%"></td>
      </tr>
    </table>
  </div>
</details>

<details>
  <summary>🧪 <b>React & API Labs Archive</b></summary>
  <br/>
  <div align="center">
    <table border="0">
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/Basic-Review-Mission-8">
            <b>Basic-Review-Mission-8</b>
          </a>
          <br/>
          <sub>React 19 & Oxlint Linter Review Mission 8</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://basic-review-mission-8.vercel.app">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/React-Basic-Review-Mission-7-">
            <b>React-Basic-Review-Mission-7-</b>
          </a>
          <br/>
          <sub>React Basic Review Mission 7</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://react-basic-review-mission-7-dusky.vercel.app">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/React-Basic-Mission---5">
            <b>React-Basic-Mission---5</b>
          </a>
          <br/>
          <sub>React Basic Mission 5</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://react-basic-mission-5.vercel.app">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/React-Basic-Mission---3">
            <b>React-Basic-Mission---3</b>
          </a>
          <br/>
          <sub>React Basic Mission 3</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://react-basic-mission-3.vercel.app">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/React-Basic-Mission---2">
            <b>React-Basic-Mission---2</b>
          </a>
          <br/>
          <sub>React Basic Mission 2</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://react-basic-mission-2.vercel.app">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/React-Basic-Mission-1">
            <b>React-Basic-Mission-1</b>
          </a>
          <br/>
          <sub>React Template Mission</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://xoxoworld.github.io/React-Basic-Mission-1/">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/map_api">
            <b>map_api</b>
          </a>
          <br/>
          <sub>Kakao Map API Practice</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://xoxoworld.github.io/map_api/">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/openweathermap">
            <b>openweathermap</b>
          </a>
          <br/>
          <sub>Weather API Practice</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/hooks-starter">
            <b>hooks-starter</b>
          </a>
          <br/>
          <sub>React Hooks Study Starter Template</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/usestate">
            <b>usestate</b>
          </a>
          <br/>
          <sub>React useState hook state management</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/lifeCycle">
            <b>lifeCycle</b>
          </a>
          <br/>
          <sub>React Class Component Lifecycle & useEffect Hook</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/contexAPI">
            <b>contexAPI</b>
          </a>
          <br/>
          <sub>React Context API global state management</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/ajax">
            <b>ajax</b>
          </a>
          <br/>
          <sub>React AJAX data fetching with axios & fetch API</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/todolist_ls">
            <b>todolist_ls</b>
          </a>
          <br/>
          <sub>Todo List application with LocalStorage persistence</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/Router">
            <b>Router</b>
          </a>
          <br/>
          <sub>React Router navigation & page transitions</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/Redux">
            <b>Redux</b>
          </a>
          <br/>
          <sub>Redux and global state management</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/swiper">
            <b>swiper</b>
          </a>
          <br/>
          <sub>Swiper library integration in React</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/NODEBOX">
            <b>NODEBOX</b>
          </a>
          <br/>
          <sub>React 19 컴포넌트, State & 이벤트 기초 실습</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://nodebox-nu.vercel.app">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
      </tr>
    </table>
  </div>
</details>

<details>
  <summary>📂 <b>Portfolio Sandbox & Architecture Lab</b></summary>
  <br/>
  <div align="center">
    <table border="0">
      <tr>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/Squarespace--Foundations-Node.js%20%2F%20TS%20%2F%20Python-1a1b26?style=for-the-badge&logo=typescript&logoColor=2dd4bf" alt="Squarespace-Foundations" />
          <br/>
          <sub>Squarespace Foundations 템플릿 모듈 아키텍처 리팩토링</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <img src="https://img.shields.io/badge/web__portfolio__ex-React%2019%20%2F%20Tailwind%20v4-1a1b26?style=for-the-badge&logo=react&logoColor=2dd4bf" alt="web_portfolio_ex" />
          <br/>
          <sub>React 19 + Tailwind v4 3대 브랜드(ESSENCE LAB, ROM&ND, SERENIQ) 포트폴리오</sub>
          <br/>
          <sub>🔒 Private Repo</sub>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/portfolio-nextjs_supabase">
            <b>portfolio-nextjs_supabase</b>
          </a>
          <br/>
          <sub>Next.js & Supabase Portfolio</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://portfolio-nextjs-supabase-tau.vercel.app">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/portfolio_ex">
            <b>portfolio_ex</b>
          </a>
          <br/>
          <sub>Vite React Portfolio</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
          <a href="https://portfolio-ex-two.vercel.app">
            <img src="https://img.shields.io/badge/Live_Demo-🚀-2dd4bf?style=flat-square" alt="Demo" />
          </a>
          <br/><br/>
        </td>
      </tr>
      <tr>
        <td align="center" valign="top" width="50%">
          <a href="https://github.com/xoxoworld/1st-project-ex">
            <b>1st-project-ex</b>
          </a>
          <br/>
          <sub>HTML/CSS Practice</sub>
          <br/>
          <sub>🔓 Public Repo</sub>
          <br/><br/>
        </td>
        <td align="center" valign="top" width="50%"></td>
      </tr>
    </table>
  </div>
</details>

---

## ⚡ Recent Activity

<!-- START_SECTION:activity -->

- 🔨 [`visit-booking-api`](https://github.com/xoxoworld/visit-booking-api/commits)에 **5개 커밋** 푸시 — *"Merge GitHub's initial commit (placeholder README replaced)"* · *"first commit"* · *"docs: README with design decisions, API and local setup"* (2026년 12월 7일)
- 🔨 [`EST_fe_13_3rd_Finalproject`](https://github.com/xoxoworld/EST_fe_13_3rd_Finalproject/commits)에 **4개 커밋** 푸시 — *"Merge pull request #119 from xoxoworld/fix/vision-cart-readme"* · *"docs: Add my contribution section to README"* · *"fix(home): Report photo recognition failures instead of inventi…"* (2026년 12월 7일)
- 🔀 [**EST_fe_13_3rd_Finalproject**](https://github.com/xoxoworld/EST_fe_13_3rd_Finalproject)에 PR [#119](https://github.com/xoxoworld/EST_fe_13_3rd_Finalproject/pull/119) 오픈 (2026년 12월 7일)
- 🔨 [`jayeon-platform`](https://github.com/xoxoworld/jayeon-platform/commits)에 **25개 커밋** 푸시 — *"Merge pull request #3 from xoxoworld/docs/demo-link"* · *"docs: Add live demo link to README"* · *"Merge pull request #2 from xoxoworld/fix/stage1-minors"* (2026년 12월 7일)
- 🔀 [**jayeon-platform**](https://github.com/xoxoworld/jayeon-platform)에 PR [#3](https://github.com/xoxoworld/jayeon-platform/pull/3) 오픈 (2026년 12월 7일)
- 🔀 [**jayeon-platform**](https://github.com/xoxoworld/jayeon-platform)에 PR [#2](https://github.com/xoxoworld/jayeon-platform/pull/2) 오픈 (2026년 12월 7일)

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
  <img src="./assets/weather.svg?v=2026120716" alt="오늘의 날씨 — 서울 (매일 자동 갱신)" width="840" />
  <!-- END_SECTION:weather -->
</div>

### 🎧 Now Spinning

<div align="center">
  <a href="https://music.youtube.com/watch?v=1OZDaRhHHyM">
    <img src="./assets/now-playing-banner-v9.gif" alt="Playlist player card - Merry Christmas Mr. Lawrence" width="760" />
  </a>
  <p><i>🎵 Ryuichi Sakamoto — Merry Christmas Mr. Lawrence</i></p>
</div>

### 🐍 Contribution Snake

<div align="center">
  <img src="./assets/snake.svg" alt="GitHub Contribution Snake" width="840" />
</div>
