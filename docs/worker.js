// 학생 코드를 브라우저 안의 파이썬(Pyodide)으로 실행한다. 메인 화면과 분리되어 무한 반복도 안전하게 끊을 수 있다.
import { loadPyodide } from "./vendor/pyodide/pyodide.mjs";

const RUN = `
import io, sys, traceback
def _run(code, text):
    sys.stdin, out = io.StringIO(text + "\\n"), io.StringIO()
    old, sys.stdout = sys.stdout, out
    try:
        exec(compile(code, "내 코드", "exec"), {"__name__": "__main__"})
        err = ""
    except SystemExit:
        err = ""
    except BaseException as e:
        lines = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == "내 코드"]
        no = e.lineno if isinstance(e, SyntaxError) else (lines[-1] if lines else None)
        err = (f"{no}번째 줄: " if no else "") + f"{type(e).__name__}: {e}"
    finally:
        sys.stdout = old
    return out.getvalue()[:20000], err
_run
`;
const ready = loadPyodide().then(py => {
  const run = py.runPython(RUN);
  postMessage({ ready: true });
  return run;
});
ready.catch(e => postMessage({ fail: String(e) }));

onmessage = async ({ data: { job, code, inputs } }) => {
  const run = await ready;
  for (let i = 0; i < inputs.length; i++) {
    const r = run(code, inputs[i]);
    const [out, err] = r.toJs();
    r.destroy();
    postMessage({ job, i, out, err });
  }
};
