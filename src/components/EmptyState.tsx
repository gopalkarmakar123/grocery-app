import { PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onClear: () => void;
}

export default function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-28 text-center gap-5">
      <div className="w-20 h-20 rounded-2xl bg-cream-100 flex items-center justify-center">
        <PackageSearch className="h-10 w-10 text-stone-300" />
      </div>
      <div>
        <p className="font-display text-xl font-semibold text-stone-400">No items found</p>
        <p className="text-sm text-stone-400 mt-1.5">Try a different search term or category filter</p>
      </div>
      <Button variant="outline" size="sm" onClick={onClear}>Clear filters</Button>
    </div>
  );
}