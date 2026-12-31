"""The two AI programs behind the opt-in AI gate. No network. Nothing here writes text or stores it.
MiniLM: BERT WordPiece (lower case), mean pooling, unit length. Contradiction model: SentencePiece Unigram, best split by Viterbi."""
import json, re, unicodedata
import numpy as np, onnxruntime as ort

def session(path):
    o = ort.SessionOptions(); o.intra_op_num_threads = 1   # one processor core on the server
    return ort.InferenceSession(path, o, providers=['CPUExecutionProvider'])

class MiniLM:
    def __init__(s, folder):
        with open(folder + '/vocab.txt', encoding='utf-8') as f: s.v = {w.rstrip('\n'): i for i, w in enumerate(f)}
        s.s = session(folder + '/model_int8.onnx'); s.names = [i.name for i in s.s.get_inputs()]
    def ids(s, t):
        t = ''.join(c for c in unicodedata.normalize('NFD', t.lower()) if unicodedata.category(c) != 'Mn')
        o = ''
        for c in t:
            p = unicodedata.category(c).startswith('P') or (33 <= ord(c) <= 126 and not c.isalnum())
            o += f' {c} ' if p else c
        out = [s.v['[CLS]']]
        for w in o.split():
            i = 0; ps = []
            while i < len(w):
                j = len(w)
                while j > i and ('##' if i else '') + w[i:j] not in s.v: j -= 1
                if j == i: ps = [s.v['[UNK]']]; break
                ps.append(s.v[('##' if i else '') + w[i:j]]); i = j
            out += ps
        return out[:255] + [s.v['[SEP]']]
    def __call__(s, t):
        x = np.array([s.ids(t)], dtype=np.int64)
        f = {'input_ids': x, 'attention_mask': np.ones_like(x), 'token_type_ids': np.zeros_like(x)}
        h = s.s.run(None, {k: f[k] for k in s.names})[0][0].mean(0)
        return h / np.linalg.norm(h)

class Contradiction:
    LABELS = ('contradicts', 'follows', 'neither')
    def __init__(s, folder):
        with open(folder + '/tokenizer.json', encoding='utf-8') as f: v = json.load(f)['model']
        s.unk = v['unk_id']; s.v = {p: (i, sc) for i, (p, sc) in enumerate(v['vocab'])}
        s.L = max(map(len, s.v)); s.low = min(sc for _, sc in v['vocab']) - 10
        s.s = session(folder + '/model_quint8_avx2.onnx'); s.names = [i.name for i in s.s.get_inputs()]
    def ids(s, t):
        t = '\u2581' + re.sub(r'\s+', ' ', unicodedata.normalize('NFKC', t)).strip().replace(' ', '\u2581')
        n = len(t); best = [(0, 0, 0)] + [None] * n
        for j in range(1, n + 1):
            c = (best[j-1][0] + s.low, j - 1, s.unk)
            for i in range(max(0, j - s.L), j):
                p = s.v.get(t[i:j])
                if p and best[i][0] + p[1] > c[0]: c = (best[i][0] + p[1], i, p[0])
            best[j] = c
        out = []; j = n
        while j: out.append(best[j][2]); j = best[j][1]
        return out[::-1]
    def __call__(s, a, b):
        a, b = s.ids(a)[:250], s.ids(b)[:250]; x = np.array([[1] + a + [2] + b + [2]], dtype=np.int64)
        f = {'input_ids': x, 'attention_mask': np.ones_like(x), 'token_type_ids': np.array([[0] * (len(a) + 2) + [1] * (len(b) + 1)], dtype=np.int64)}
        z = s.s.run(None, {k: f[k] for k in s.names})[0][0]; p = np.exp(z - z.max()); p /= p.sum()
        return dict(zip(s.LABELS, map(float, p)))
