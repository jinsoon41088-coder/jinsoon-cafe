# ☕ Jinsoon Cafe

나만의 따뜻하고 향기로운 홈카페 레시피 기록 서비스입니다.

## 👩‍💻 프로젝트 소개

- 개발자: 배진순
- 프로젝트명: Jinsoon Cafe
- 분야: AI/SW 기초
- 구분: 웹 기초와 프론트엔드
- 개발 목적: React 기반 SPA 웹 서비스 구현
- 디자인 테마: 따뜻한 핑크색 홈카페

## 🎯 프로젝트 목표

- React 컴포넌트와 Props 이해
- State를 활용한 화면 상태 관리
- React Router를 활용한 페이지 이동
- Firebase를 활용한 실제 데이터 관리
- CRUD 기능 구현
- 반응형 웹사이트 제작

## 🛠️ 기술 스택

- React
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- Firebase Authentication
- Cloud Firestore
- ESLint
- Git / GitHub

## 📚 주요 기능

### 1. 홈카페 레시피 관리

- Create: 새로운 레시피 등록
- Read: 레시피 목록 및 상세 조회
- Update: 기존 레시피 수정
- Delete: 레시피 삭제 및 삭제 확인

### 2. 사용자 인증 및 보안

- Firebase 익명 인증
- 사용자별 레시피 데이터 분리
- Firestore 보안 규칙 적용
- 환경변수를 활용한 Firebase 설정 관리

### 3. 사용자 편의 기능

- 필수 입력값 유효성 검사
- 입력 오류 메시지 표시
- 제출 중 상태 표시
- 로딩 스피너
- 오류 상태 표시
- 빈 데이터 상태 표시
- 반응형 디자인

## 🗺️ 페이지 구성

| 경로 | 페이지 |
|---|---|
| / | 홈 |
| /recipes | 레시피 목록 |
| /recipes/new | 레시피 등록 |
| /recipes/:id | 레시피 상세 |
| /recipes/:id/edit | 레시피 수정 |
| /about | 카페 소개 |
| * | Not Found |

## 🧩 재사용 컴포넌트

- Header
- Footer
- Button
- PageTitle
- RecipeCard
- FormInput
- FormTextarea
- Loading
- ErrorMessage
- EmptyState

## 🪝 Custom Hooks

- useAuth: Firebase 사용자 인증 상태 관리
- useRecipes: 레시피 목록 및 요청 상태 관리

## 📂 프로젝트 구조

```text
jinsoon-cafe/
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   │   ├── useAuth.js
│   │   └── useRecipes.js
│   ├── lib/
│   │   ├── firebase.js
│   │   └── recipes.js
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## 🚀 로컬 실행 방법

### 1. 패키지 설치

```bash
npm ci
```

### 2. Firebase 설정

프로젝트 최상위 폴더에 .env.local 파일을 생성합니다.

```env
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
```

Firebase 웹 앱 설정값을 입력하고
Authentication에서 익명 인증을 활성화합니다.

Cloud Firestore를 생성하고 사용자별 접근을
제한하는 보안 규칙을 적용합니다.

.env.local 파일은 GitHub에 업로드하지 않습니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 다음 주소로 접속합니다.

http://localhost:5173/

Windows PowerShell에서 npm 실행 정책 오류가
발생하면 npm 대신 npm.cmd를 사용합니다.

## 🧪 코드 검사

```bash
npm run lint
```

## 📦 프로덕션 빌드

```bash
npm run build
```

빌드 결과물은 dist 폴더에 생성됩니다.

## 🔒 보안 및 데이터 관리

- 환경변수 파일 Git 추적 제외
- Firebase 익명 인증 적용
- 사용자 본인의 레시피만 접근 가능
- 삭제 전 확인 메시지 제공
- Firestore 보안 규칙을 통한 접근 제한

익명 인증 데이터는 브라우저의 인증 상태에
연결되므로 브라우저나 접속 주소가 달라지면
기존 레시피가 표시되지 않을 수 있습니다.

## ✅ 테스트 결과

- 레시피 등록 검사 통과
- 레시피 조회 검사 통과
- 레시피 수정 검사 통과
- 레시피 삭제 검사 통과
- Firebase 실제 데이터 확인 완료
- 필수 입력값 검사 통과
- 대표 로딩 / 오류 / 빈 상태 검사 통과
- 다른 사용자 레시피 조회 차단 확인
- ESLint 오류 및 경고 0개
- 프로덕션 빌드 성공

## 🌐 프로젝트 링크

- GitHub: 업로드 후 추가 예정
- 배포 URL: Vercel 배포 후 추가 예정

## 💗 학습 소감

React의 컴포넌트, Props, State와 라우팅을
직접 실습하며 웹 서비스의 동작 원리를 배웠습니다.

Firebase를 연결하여 실제 데이터를 등록하고
조회하고 수정하고 삭제하는 경험을 쌓았습니다.

오류가 발생했을 때 원인을 확인하고 해결하면서
웹 개발에 대한 이해와 자신감을 키웠습니다.

---

© 2026 Jinsoon Cafe | Developed by 배진순

---

## 🔗 최종 제출 링크

### GitHub 소스 코드

- https://github.com/jinsoon41088-coder/jinsoon-cafe

### Vercel 배포 웹사이트

- https://jinsoon-cafe.vercel.app

### 서비스 이용 안내

Jinsoon Cafe는 React와 Firebase를 기반으로 제작한 홈카페 레시피 기록 웹서비스입니다.

사용자는 별도의 회원가입 없이 Firebase 익명 인증을 통해 자신의 레시피를 등록, 조회, 수정, 삭제 할 수 있습니다.

다른 브라우저나 기기에서는 새로운 익명 사용자로 접속할 수 있으므로 기존 레시피가 표시되지 않을 수도 있습니다.