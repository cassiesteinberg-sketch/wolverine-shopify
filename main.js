// Wolverine Shop Pay calculator
const $ = (id) => document.getElementById(id);
const gmv = $("gmv"), adopt = $("adopt"), lift = $("lift");
const gmvOut = $("gmvOut"), adoptOut = $("adoptOut"), liftOut = $("liftOut");
const result = $("resultValue");

const fmtMoney = (m) => {
  if (m >= 1000) return `$${(m / 1000).toFixed(2)}B`;
  if (m >= 100) return `$${Math.round(m)}M`;
  if (m >= 10) return `$${m.toFixed(1)}M`;
  return `$${m.toFixed(2)}M`;
};
const fmtGmv = (m) => (m >= 1000 ? `$${(m / 1000).toFixed(2)}B` : `$${m}M`);

function recalc() {
  const g = +gmv.value;
  const a = +adopt.value / 100;
  const l = +lift.value / 100;
  const incremental = g * a * l;
  gmvOut.textContent = fmtGmv(g);
  adoptOut.textContent = `${adopt.value}%`;
  liftOut.textContent = `${lift.value}%`;
  result.textContent = fmtMoney(incremental);
}

[gmv, adopt, lift].forEach((el) => el.addEventListener("input", recalc));
recalc();
