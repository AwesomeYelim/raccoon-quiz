# 너구리 막기
- 현재 상태: 정보보안기사 필기 5과목 33단계(모두 열려 있음), 실전(100문제, 150분)·과목별 모의고사, 내 약점, 효과음, 앱 설치·오프라인(PWA), 465문제(과목별 시험용 60개씩). 서버 없는 정적 페이지. 진도는 브라우저 localStorage 에만 저장.
- 배포: https://raccoon-quiz.vercel.app (Vercel 프로젝트 raccoon-quiz). main 에 push 하면 자동 배포.
- 미완성: 로그인과 기기 간 동기화 없음.
- 다음 할 일: 쓰는 사람이 늘면 로그인 검토.
- 주의: stages.json, exam.json 의 선택지는 첫 번째가 정답(화면에서 섞음). 법규 문제는 개정 여부 확인. 기출 원문은 넣지 않음.
- 실전 모의고사 문항 수·시간은 index.html 의 FULL. 2027~2029년 출제기준 원문(cq.or.kr 자료실)도 100문항, 2시간 30분으로 같음. 법규 문제는 2026-12-23 현행 조문 기준이며, 2027년에 바뀔 예정인 ISMS-P 의무화·정보보호 공시 대상·CSAP 등급은 넣지 않음.
- sw.js 는 온라인이면 새 파일을 먼저 받음. 새 파일을 오프라인에도 쓰려면 FILES 에 추가하고 CACHE 이름을 올림.
- 효과음: js/sfx.js 와 assets/sfx/ 는 공용 라이브러리 복사본이라 여기서 고치지 않음. 언제 무슨 소리인지는 index.html 의 SOUND 와 cue. 녹음을 다시 복사했으면 sw.js 의 SOUNDS 를 폴더와 맞추고 CACHE 이름을 올림. 실제 iPhone 소리는 미확인.
- 파일: index.html(게임), stages.json(단계), exam.json(모의고사), js/sfx.js·assets/sfx/(효과음)
