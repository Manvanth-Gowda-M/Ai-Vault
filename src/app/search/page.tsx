import { Suspense } from "react";
import SearchContent from "./SearchContent";

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="page-shell">
          <div className="page-inner">
            <div className="pixel-panel p-10 text-center">
              <div className="section-title text-xl">Loading Search Realm...</div>
            </div>
          </div>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
