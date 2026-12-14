# 우리 반 마니또 — 설치 순서

1. firebase-config.js 에 Firebase 콘솔의 firebaseConfig 값(apiKey 등)을 붙여 넣어요.
2. Firebase 콘솔 → Firestore Database → 규칙 탭에 firestore.rules 내용을 통째로 붙여 넣고 "게시"를 눌러요.
3. Authentication → 로그인 방법: 이메일/비밀번호, Google 둘 다 사용 설정.
4. 상점 은행과 같은 방법으로 배포해요 (firebase deploy, Hosting).
5. 배포된 주소로 들어가 "교사 로그인 (Google)" → 학생·인증번호 탭에서 학생 만들기 → 인증번호 카드 인쇄.
6. 매칭 탭에서 매칭 → 미션 탭에서 "기본 미션 30개 불러오기".

교사 이메일: yuyh1990@g.jbedu.kr (firebase-config.js 와 firestore.rules 두 곳에 들어 있어요)
