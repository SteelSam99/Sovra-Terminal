"""/api/meaning : the only door to the two AI programs. The page calls it only when the visitor has turned AI on.
Text comes in, numbers go out. The text is not saved, logged by this code, or sent anywhere else."""
import json, os, sys
from http.server import BaseHTTPRequestHandler
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); AI = os.path.join(ROOT, 'ai'); sys.path.insert(0, AI)
import numpy as np
from models import MiniLM, Contradiction

CLOSE, SURE, MOST = 0.6, 0.9, 150      # same topic; sure of a contradiction; most pairs checked in one document
MAX_BODY, MAX_CHARS = 600_000, 2_000   # limits, so one request cannot tie up the server
_m = _n = _g = None                    # loaded on first use, then kept while the server is awake

def minilm():
    global _m
    if _m is None: _m = MiniLM(os.path.join(AI, 'minilm'))
    return _m
def contradiction():
    global _n
    if _n is None: _n = Contradiction(os.path.join(AI, 'contradiction'))
    return _n
def grid():
    global _g
    if _g is None:
        with np.load(os.path.join(AI, 'grid_vectors.npz')) as z: _g = {k: z[k] for k in z.files}
    return _g
def texts(x, most): return [str(t)[:MAX_CHARS] for t in x[:most]] if isinstance(x, list) else []
def vectors(ts): m = minilm(); return np.array([m(t) for t in ts])

def inside(S):
    """Contradictions inside ONE document. MiniLM keeps sentence pairs on the same topic; the second model must then say 'contradicts' in BOTH reading orders."""
    if len(S) < 2: return {'found': [], 'checked': 0, 'close': 0}
    E = vectors(S); X = E @ E.T; n = contradiction(); out = []
    I = [(float(X[i, j]), i, j) for i in range(len(S)) for j in range(i + 1, len(S)) if CLOSE <= X[i, j] < 0.995]
    I.sort(reverse=True)
    for c, i, j in I[:MOST]:
        a = n(S[i], S[j])['contradicts']
        if a < SURE: continue
        b = n(S[j], S[i])['contradicts']
        if b >= SURE: out.append({'i': i, 'j': j, 'close': round(c, 3), 'sure': round(min(a, b), 3)})
    return {'found': out, 'checked': min(len(I), MOST), 'close': len(I)}

def answer(d):
    if 'document' in d: return inside(texts(d['document'], 400))
    if 'left' in d:
        L, R = texts(d['left'], 60), texts(d.get('right'), 60)
        return {'matrix': np.round(vectors(L) @ vectors(R).T, 3).tolist() if L and R else [[] for _ in L]}
    if 'question' in d:
        g = grid(); v = (g['Q'] @ minilm()(str(d['question'])[:MAX_CHARS])).mean(1)
        return {'ranked': [{'domain': str(g['areas'][i]), 'score': round(float(v[i]), 3)} for i in v.argsort()[::-1]]}
    D = grid()['D']; return {'scores': [round(float((D @ e).max()), 3) for e in map(minilm(), texts(d.get('texts'), 60))]}

class handler(BaseHTTPRequestHandler):
    def reply(s, code, body):
        b = json.dumps(body).encode(); s.send_response(code); s.send_header('content-type', 'application/json')
        s.send_header('cache-control', 'no-store'); s.send_header('content-length', str(len(b))); s.end_headers(); s.wfile.write(b)
    def do_GET(s): s.reply(405, {'error': 'METHOD_NOT_ALLOWED'})
    def do_POST(s):
        try:
            size = int(s.headers.get('content-length') or 0)
            if size > MAX_BODY: s.close_connection = True; return s.reply(413, {'error': 'TOO_LARGE'})
            d = json.loads(s.rfile.read(size))
            if not isinstance(d, dict): raise ValueError
        except ValueError: return s.reply(400, {'error': 'BAD_REQUEST'})
        try: s.reply(200, answer(d))
        except Exception as e: print('meaning failed:', type(e).__name__); s.reply(500, {'error': 'FAILED'})
