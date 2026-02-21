import { Search, ArrowUpDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES } from "@/data/groceries";
import { cn } from "@/lib/utils";
import type { SortOption } from "@/types";

interface FilterBarProps {
  search:      string;
  setSearch:   (v: string)      => void;
  category:    string;
  setCategory: (v: string)      => void;
  sortBy:      SortOption;
  setSortBy:   (v: SortOption)  => void;
}

export default function FilterBar({
  search, setSearch, category, setCategory, sortBy, setSortBy,
}: FilterBarProps) {
  return (
    <div className="bg-white border-b border-cream-200 px-4 sm:px-6 py-4 sticky top-16 z-30">
      <div className="max-w-7xl mx-auto space-y-3">

        {/* Row 1 – Search + Sort */}
        <div className="flex gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search groceries…"
              className="pl-9"
            />
          </div>

          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
            <SelectTrigger className="w-48 shrink-0">
              <ArrowUpDown className="h-3.5 w-3.5 text-stone-400 mr-1" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Default order</SelectItem>
              <SelectItem value="price-asc">Price: Low → High</SelectItem>
              <SelectItem value="price-desc">Price: High → Low</SelectItem>
              <SelectItem value="name-asc">Name: A → Z</SelectItem>
              <SelectItem value="name-desc">Name: Z → A</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Row 2 – Category pills */}
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "category-pill px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all",
                category === cat
                  ? "bg-terracotta-400 text-white border-terracotta-400 shadow-sm shadow-terracotta-400/30"
                  : "bg-cream-50 text-stone-500 border-cream-200 hover:bg-cream-100 hover:text-stone-700"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}