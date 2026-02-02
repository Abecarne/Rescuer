import { MapView } from '@/components/map/MapView';
import { FilterSidebar } from '@/components/layout/FilterSidebar';

export default function HomePage() {
  return (
    <div className="flex h-[calc(100vh-64px)]">
      <FilterSidebar />
      <div className="flex-1 relative">
        <MapView />
      </div>
    </div>
  );
}
