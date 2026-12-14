// 매칭·파싱·인증번호 생성 (화면과 분리해서 테스트하기 쉽게 만든 파일)
export function makeMatch(nums, pairs = []) {
  const bad = new Set();
  pairs.forEach(([a, b]) => { bad.add(a + '_' + b); bad.add(b + '_' + a); });
  if (nums.length < 3) return null;
  const idx = [...nums];
  for (let t = 0; t < 3000; t++) {
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    if (idx.some((a, i) => bad.has(a + '_' + idx[(i + 1) % idx.length]))) continue;
    const m = {};
    idx.forEach((a, i) => { m[a] = idx[(i + 1) % idx.length]; });
    return m;
  }
  return null;
}
export const parsePairs = t => String(t).split('\n').map(l => l.match(/(\d+)\D+(\d+)/)).filter(Boolean).map(m => [+m[1], +m[2]]);
export function code6() {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return String(a[0] % 1000000).padStart(6, '0');
}
