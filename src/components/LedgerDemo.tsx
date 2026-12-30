import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const LedgerDemo = () => {
  const { t } = useTranslation();
  const [balance, setBalance] = useState(1000);
  const [entries, setEntries] = useState<string[]>([]);
  const seen = useRef(new Set<string>());
  const counter = useRef(0);

  const transfer = (key: string, amount: number) => {
    if (seen.current.has(key)) {
      setEntries((e) => [`replay ${key}: ${t("ui.replay")}`, ...e].slice(0, 5));
      return;
    }
    seen.current.add(key);
    setBalance((b) => b - amount);
    setEntries((e) => [`-${amount} · ${key} · ${t("ui.ok")}`, ...e].slice(0, 5));
  };

  const doubleClick = () => { const k = `tx-${++counter.current}`; transfer(k, 100); transfer(k, 100); };
  const burst = () => { for (let i = 0; i < 50; i++) transfer(`burst-${++counter.current}`, 1); };

  return (
    <div className="border border-gruvbox-bg3 bg-gruvbox-bg p-3 font-mono text-[11px] space-y-2">
      <p className="text-gruvbox-fg4">{t("ui.sim")} <span className="text-gruvbox-orange font-bold">R$ {balance}</span></p>
      <div className="flex flex-wrap gap-2">
        <button onClick={doubleClick} className="px-2 py-1 border border-gruvbox-orange/40 text-gruvbox-orange hover:bg-gruvbox-orange/10 cursor-pointer">{t("ui.btn2x")}</button>
        <button onClick={burst} className="px-2 py-1 border border-gruvbox-bg3 text-gruvbox-fg4 hover:text-gruvbox-fg cursor-pointer">{t("ui.btn50")}</button>
      </div>
      {entries.map((e, i) => <p key={i} className="text-gruvbox-gray">{e}</p>)}
    </div>
  );
};
export default LedgerDemo;
