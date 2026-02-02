import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatSpecies, formatRelativeDate } from '@rescuer/utils';
import type { AnimalReport } from '@rescuer/types';

interface MapPopupProps {
  report: AnimalReport;
}

export function MapPopup({ report }: MapPopupProps) {
  const isLost = report.type === 'lost';

  return (
    <div className="w-64">
      {report.images[0] && (
        <div className="relative w-full h-32">
          <Image
            src={report.images[0]}
            alt={report.animal.name || formatSpecies(report.animal.species)}
            fill
            className="object-cover"
          />
        </div>
      )}

      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <Badge variant={isLost ? 'lost' : 'found'}>{isLost ? 'Perdu' : 'Trouve'}</Badge>
          <span className="text-xs text-muted-foreground">
            {formatRelativeDate(report.createdAt)}
          </span>
        </div>

        <h3 className="font-semibold">
          {report.animal.name || formatSpecies(report.animal.species)}
        </h3>

        <p className="text-sm text-muted-foreground mb-2">
          {formatSpecies(report.animal.species)}
          {report.animal.breed && ` - ${report.animal.breed}`}
        </p>

        {report.location.city && (
          <p className="text-xs text-muted-foreground mb-3">{report.location.city}</p>
        )}

        <Button asChild size="sm" className="w-full">
          <Link href={`/animal/${report.id}`}>Voir les details</Link>
        </Button>
      </div>
    </div>
  );
}
