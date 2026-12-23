# 너구리 막기
- 현재 상태: 정보보안기사 필기 5과목 33단계, 실전(100문제, 150분)·과목별 모의고사, 내 약점, 앱 설치·오프라인(PWA), 265문제. 서버 없는 정적 페이지. 진도는 브라우저 localStorage 에만 저장.
- 배포: https://raccoon-quiz.vercel.app (Vercel 프로젝트 raccoon-quiz). main 에 push 하면 자동 배포.
- 미완성: 로그인과 기기 간 동기화 없음.
- 다음 할 일: 쓰는 사람이 늘면 로그인 검토.
- 주의: stages.json, exam.json 의 선택지는 첫 번째가 정답(화면에서 섞음). 법규 문제는 개정 여부 확인. 기출 원문은 넣지 않음.
- 실전 모의고사 문항 수·시간은 index.html 의 FULL. 2026년까지의 출제기준이며 2027년 기준은 확인 필요.
- sw.js 는 온라인이면 새 파일을 먼저 받음. 새 파일을 오프라인에도 쓰려면 FILES 에 추가하고 CACHE 이름을 올림.
- 파일: index.html(게임), stages.json(단계), exam.json(모의고사)
