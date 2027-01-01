# kdg-sw-contest

김동균 선생님의 SW 코딩 대회 학습자료입니다. 고등학생이 기초 문법을 응용하는 문제를 스스로 풀 수 있도록 10단원 44문제로 구성했습니다.
모르는 부분은 수업 시간에 선생님에게 질문해 주세요.

- **학습 사이트**: https://nabilera1.github.io/kdg-sw-contest/
- 문제마다 풀이 4가지와 설명이 있고, 브라우저에서 바로 파이썬 코드를 실행하고 채점합니다.

## 폴더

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

## 연락처

김동균 선생님 · nabilera1@naver.com · [teacher.wikidocs.net](https://teacher.wikidocs.net) · [blog.naver.com/nabilera1](https://blog.naver.com/nabilera1)
