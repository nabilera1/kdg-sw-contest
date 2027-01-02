# 저장소 관리 안내

## 교재 (위키독스 책)

| 폴더 | 내용 |
|---|---|
| `TOC.md` | 책의 목차. 페이지 제목은 여기에서 정합니다. |
| `pages/` | 위키독스 원고. 본문에 `#` 제목을 쓰지 않습니다. |
| `assets/` | 원고에 넣는 그림 |
| `src/chNN/` | 차시별 소스코드와 테스트케이스 |
| `worksheets/` | 학생 활동지 |

`README.md`의 첫 제목 아래 글은 위키독스에서 책 소개로 쓰입니다. 교재를 고친 뒤에는 다음을 실행합니다.

```bash
python tools/check_book.py
```

## 학습 사이트 폴더

| 폴더 | 내용 |
|---|---|
| `content/` | 원고. 문제와 풀이를 고칠 때는 이 폴더의 마크다운만 수정합니다. |
| `docs/` | GitHub Pages로 공개되는 사이트 |
| `book/` | 위키독스용 책 원고 (자동 생성) |
| `tools/` | 풀이 검증(`check.py`), 그림(`figures.py`), 생성(`build.py`) |

## 원고를 고친 뒤

```bash
python tools/check.py   # 모든 풀이를 실제로 실행해 확인
python tools/build.py   # 사이트와 책 원고 다시 만들기
```

파이썬 3.10 이상이 필요합니다.

## GitHub Pages 켜기

저장소의 Settings → Pages에서 Branch를 `main`, 폴더를 `/docs`로 고르고 Save를 누릅니다.

## 사용한 오픈소스

[Pyodide](https://pyodide.org)(MPL-2.0), [Pretendard](https://github.com/orioncactus/pretendard)(OFL-1.1), [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono)(OFL-1.1)
