/* =============================================================
   inflate.js  備用的 gzip 解壓縮（純 JS，參考 tinf）
   瀏覽器內建的 DecompressionStream 失敗或不存在時才用，見 backup.js
   ============================================================= */
const LBASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
const LEXT = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const DBASE = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
const DEXT = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
const CLORD = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];

// 由各符號的碼長建表：counts[len]、symbols（依碼排序）
function tree(lengths) {
  const counts = new Uint16Array(16), offs = new Uint16Array(16), symbols = new Uint16Array(lengths.length);
  for (const l of lengths) counts[l]++;
  counts[0] = 0;
  for (let i = 1; i < 16; i++) offs[i] = offs[i - 1] + counts[i - 1];
  lengths.forEach((l, s) => { if (l) symbols[offs[l]++] = s; });
  return { counts, symbols };
}

export function inflateRaw(src, pos = 0) {
  let bit = 0, nb = 0, out = new Uint8Array(src.length * 4 + 1024), n = 0;
  const need = (k) => { while (n + k > out.length) { const o = new Uint8Array(out.length * 2); o.set(out); out = o; } };
  const bits = (k) => {
    while (nb < k) { if (pos >= src.length) throw new Error("eof"); bit |= src[pos++] << nb; nb += 8; }
    const v = bit & ((1 << k) - 1); bit >>>= k; nb -= k; return v;
  };
  const decode = (t) => {
    let code = 0, first = 0, index = 0;
    for (let len = 1; len < 16; len++) {
      code |= bits(1);
      const c = t.counts[len];
      if (code - c < first) return t.symbols[index + (code - first)];
      index += c; first += c; first <<= 1; code <<= 1;
    }
    throw new Error("bad code");
  };
  let fixedL, fixedD;
  for (;;) {
    const last = bits(1), type = bits(2);
    if (type === 0) {
      bit = 0; nb = 0;
      const len = src[pos] | (src[pos + 1] << 8); pos += 4;
      need(len); out.set(src.subarray(pos, pos + len), n); n += len; pos += len;
    } else if (type === 1 || type === 2) {
      let lt, dt;
      if (type === 1) {
        if (!fixedL) {
          const l = new Array(288).fill(8, 0, 144).fill(9, 144, 256).fill(7, 256, 280).fill(8, 280, 288);
          fixedL = tree(l); fixedD = tree(new Array(30).fill(5));
        }
        lt = fixedL; dt = fixedD;
      } else {
        const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4;
        const cl = new Array(19).fill(0);
        for (let i = 0; i < hc; i++) cl[CLORD[i]] = bits(3);
        const ct = tree(cl), lens = [];
        while (lens.length < hl + hd) {
          const s = decode(ct);
          if (s < 16) lens.push(s);
          else if (s === 16) { const p = lens[lens.length - 1]; for (let r = bits(2) + 3; r--;) lens.push(p); }
          else if (s === 17) for (let r = bits(3) + 3; r--;) lens.push(0);
          else for (let r = bits(7) + 11; r--;) lens.push(0);
        }
        lt = tree(lens.slice(0, hl)); dt = tree(lens.slice(hl));
      }
      for (;;) {
        const s = decode(lt);
        if (s === 256) break;
        if (s < 256) { need(1); out[n++] = s; continue; }
        const li = s - 257, len = LBASE[li] + bits(LEXT[li]);
        const di = decode(dt), dist = DBASE[di] + bits(DEXT[di]);
        if (dist > n) throw new Error("bad distance");
        need(len);
        for (let i = 0; i < len; i++, n++) out[n] = out[n - dist];
      }
    } else throw new Error("bad block");
    if (last) return out.subarray(0, n);
  }
}

// gzip 檔頭（RFC 1952）之後接 deflate 資料
export function gunzip(u) {
  if (u[0] !== 0x1f || u[1] !== 0x8b || u[2] !== 8) throw new Error("not gzip");
  const flg = u[3]; let p = 10;
  if (flg & 4) p += 2 + (u[p] | (u[p + 1] << 8));
  if (flg & 8) while (u[p++]);
  if (flg & 16) while (u[p++]);
  if (flg & 2) p += 2;
  return inflateRaw(u, p);
}
