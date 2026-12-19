# 하루 시간표

아이의 학원, 숙제, 생활 일정을 시간 순서대로 보여 주는 시간표 앱이에요.

- 위쪽 요일을 누르면 그날 일정이 시간 순서대로 나와요. 동그라미를 누르면 끝낸 일로 체크돼요.
- "+ 일정 추가"에서 학원·숙제·생활·기타를 고르고, 매주 반복할 요일을 정할 수 있어요.
- 일정 블록을 누르면 고치거나 지울 수 있어요.
- 오른쪽(폰은 아래) "할 일 목록"에는 한 번만 하는 일을 마감일과 함께 적어요.
- 톱니바퀴에서 이름, 응원 문구, D-day, 가족 동기화를 설정해요.

## 홈 화면에 앱으로 추가하기
- 아이폰·아이패드(사파리): 공유 버튼 → 홈 화면에 추가
- 갤럭시(삼성 인터넷·크롬): 메뉴 → 홈 화면에 추가 (또는 "앱 설치")

## 가족 동기화
`config.js`에 Firebase 웹 설정값을 넣으면, 설정 → 가족 동기화에서 가족 코드로 여러 기기를 연결할 수 있어요.

---

# 우리 아이 스케줄러 (플레이스토어 앱 버전, `app/`)

하루 시간표와 학원 스케줄러를 하나로 합치고 가족 공유를 더한 앱이에요. 플레이스토어 출시용이에요.

- 탭: 오늘 · 주간 · 월간 · 할 일 · 관리
- 학원은 출석 도장, 숙제·생활 일정은 체크로 끝낸 일을 표시해요. 학원 쉬는 날에는 학원만 빠져요.
- 가족 공유: 관리 → 가족 공유에서 16글자 가족 코드를 만들고, 다른 폰에서 그 코드를 넣으면 같은 일정을 봐요.
  - `app/config.js` 에 Firebase 웹 설정값을 넣어야 켜져요.
  - Firestore 보안 규칙은 `firestore.rules` 내용을 Firebase 콘솔 → Firestore → 규칙에 붙여 넣어요.

## 안드로이드 앱 (`store-app/`)

Capacitor 로 `app/` 웹앱을 안드로이드 앱으로 포장해요. 빌드는 GitHub Actions(“안드로이드 앱 빌드”)가 해요.

- 테스트용 APK: 매번 만들어져요. Actions 실행 결과의 `test-apk` 를 받아 폰에 설치해 볼 수 있어요.
- 플레이스토어용 AAB: 저장소 Settings → Secrets and variables → Actions 에 아래 비밀값을 넣으면 `playstore-aab` 로 만들어져요.
  - `UPLOAD_KEYSTORE_BASE64` (업로드 키 파일을 base64 로 바꾼 값), `UPLOAD_KEYSTORE_PASSWORD`, `UPLOAD_KEY_ALIAS`, `UPLOAD_KEY_PASSWORD`
- 새 버전을 올릴 때는 `store-app/android/app/build.gradle` 의 `versionCode` 를 1씩 올려요.
- 직접 빌드: `cd store-app && npm ci && npm run sync` 후 Android Studio 로 `store-app/android` 를 열어요 (Node 24 이상 필요).
