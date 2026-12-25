import { createHmac, timingSafeEqual } from 'node:crypto';
function sign(v) {
  const { SESSION_SECRET: s, ADMIN_PASSWORD: p } = process.env;
  if (!s || !p) throw new Error('Set SESSION_SECRET and ADMIN_PASSWORD');
  return createHmac('sha256', s + p).update(v).digest('hex');
}
export const createToken = () => { const exp = String(Date.now() + 6048e5); return `${exp}.${sign(exp)}`; };
export function validToken(t = '') {
  const [exp, mac = ''] = t.split('.');
  const good = sign(exp);
  return mac.length === good.length && timingSafeEqual(Buffer.from(mac), Buffer.from(good)) && Number(exp) > Date.now();
}
