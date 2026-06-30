import { ScanLine, Search } from "lucide-react";
import { useEffect, useRef } from "react";

type ProductSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ProductSearch({ onChange, value }: ProductSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="flex items-center gap-3 rounded-md border border-stone-300 bg-white px-3 py-2 shadow-sm">
      <ScanLine className="h-5 w-5 text-emerald-700" aria-hidden="true" />
      <input
        ref={inputRef}
        aria-label="Scan barcode or search product"
        className="h-10 min-w-0 flex-1 border-0 bg-transparent text-base text-stone-950 outline-none placeholder:text-stone-400"
        placeholder="Scan barcode or search product"
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
      />
      <Search className="h-5 w-5 text-stone-400" aria-hidden="true" />
    </div>
  );
}
