import { useRef, useState } from "react";

const LedgerDemo = () => {
  const [balance, setBalance] = useState(1000);
  const [entries, setEntries] = useState<string[]>([]);
  const seen = useRef(new Set<string>());
  const counter = useRef(0);

  const transfer = (key: string, amount: number) => {
    if (seen.current.has(key)) {
      setEntries((e) => [`replay ${key}: ignorado (idempotência)`, ...e].slice(0, 5));
      return;
    }
    seen.current.add(key);
    setBalance((b) => b - amount);
    setEntries((e) => [`-${amount} · ${key} · saldo ok`, ...e].slice(0, 5));
  };

  const doubleClick = () => { const k = `tx-${++counter.current}`; transfer(k, 100); transfer(k, 100); };
  const burst = () => { for (let i = 0; i < 50; i++) transfer(`burst-${++counter.current}`, 1); };

  return (
    <div className="border border-gruvbox-bg3 bg-gruvbox-bg p-3 font-mono text-[11px] space-y-2">
      <p className="text-gruvbox-fg4">simulação · saldo: <span className="text-gruvbox-orange font-bold">R$ {balance}</span></p>
      <div className="flex flex-wrap gap-2">
        <button onClick={doubleClick} className="px-2 py-1 border border-gruvbox-orange/40 text-gruvbox-orange hover:bg-gruvbox-orange/10 cursor-pointer">enviar a mesma transferência 2x</button>
        <button onClick={burst} className="px-2 py-1 border border-gruvbox-bg3 text-gruvbox-fg4 hover:text-gruvbox-fg cursor-pointer">disparar 50 ao mesmo tempo</button>
      </div>
      {entries.map((e, i) => <p key={i} className="text-gruvbox-gray">{e}</p>)}
    </div>
  );
};
export default LedgerDemo;
