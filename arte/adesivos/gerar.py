"""Gera os adesivos 3D do kit com o image_gen do Codex (cota do plano ChatGPT).

Prompt final = estilo.txt + prompts/<slug>.txt. Saída: out/<slug>.png (1024x1024).
Retomável: pula o que já existe em out/. Para refazer um, apague out/<slug>.png.
Uso: python3 gerar.py [slug,slug|todos] [paralelo]
"""
import pathlib
import subprocess
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor

W = pathlib.Path(__file__).resolve().parent
CODEX = str(pathlib.Path.home() / ".local/node/bin/codex")
STOP = threading.Event()

sel = sys.argv[1] if len(sys.argv) > 1 else "todos"
PAR = int(sys.argv[2]) if len(sys.argv) > 2 else 4
nomes = sorted(p.stem for p in (W / "prompts").glob("*.txt")) if sel == "todos" else sel.split(",")
estilo = (W / "estilo.txt").read_text().strip()


def instrucao(n: str) -> str:
    return (
        "Use the $imagegen skill with the built-in image_gen tool (not the CLI fallback).\n"
        f"Step 1 — read work/{n}.prompt.txt and pass its full text VERBATIM as the prompt of ONE image_gen call, "
        "requesting a square 1024x1024 output. Do not rewrite, shorten or augment it.\n"
        f"Step 2 — copy the exact output file path that image_gen returned to out/{n}.png with cp "
        "(do not re-encode or resize). Do nothing else; create no other files."
    )


def um(n: str):
    saida = W / "out" / f"{n}.png"
    if saida.exists():
        return n, "já existia", 0
    if STOP.is_set():
        return n, "adiado (limite de uso)", 0
    objeto = (W / "prompts" / f"{n}.txt").read_text().strip()
    (W / "work" / f"{n}.prompt.txt").write_text(f"{objeto}\n\n{estilo}\n")
    t0 = time.time()
    for tentativa in (1, 2):
        log = W / "work" / f"{n}.log"
        with open(log, "w") as lg:
            subprocess.run(
                [CODEX, "exec", "-C", str(W), "-c", "project_doc_max_bytes=0", "--skip-git-repo-check",
                 "-s", "workspace-write", "-o", f"work/{n}.last.txt", instrucao(n)],
                stdin=subprocess.DEVNULL, stdout=lg, stderr=subprocess.STDOUT, timeout=900, cwd=str(W),
            )
        if saida.exists():
            return n, f"ok (tentativa {tentativa})", round(time.time() - t0)
        if "usage limit" in log.read_text(errors="ignore"):
            STOP.set()
            return n, "LIMITE DE USO", round(time.time() - t0)
    return n, "FALHOU", round(time.time() - t0)


with ThreadPoolExecutor(PAR) as ex:
    for n, st, s in ex.map(um, nomes):
        print(f"{n}: {st} {s}s", flush=True)
