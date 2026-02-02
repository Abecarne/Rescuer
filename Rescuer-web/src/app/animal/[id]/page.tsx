'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MapPin, Phone, Mail, Calendar, Clock } from 'lucide-react';
import { useReport } from '@/hooks/useReports';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  formatSpecies,
  formatSize,
  formatGender,
  formatDate,
  formatRelativeDate,
  getDaysUntilExpiration,
} from '@rescuer/utils';

interface AnimalDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function AnimalDetailPage({ params }: AnimalDetailPageProps) {
  const { id } = use(params);
  const { data: report, isLoading, error } = useReport(id);

  if (isLoading) {
    return (
      <div className="container max-w-4xl py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 bg-muted rounded" />
          <div className="h-64 bg-muted rounded" />
          <div className="h-32 bg-muted rounded" />
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="container max-w-4xl py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Signalement non trouve</h1>
        <p className="text-muted-foreground mb-4">
          Ce signalement n'existe pas ou a ete supprime.
        </p>
        <Button asChild>
          <Link href="/">Retour a la carte</Link>
        </Button>
      </div>
    );
  }

  const isLost = report.type === 'lost';
  const daysLeft = getDaysUntilExpiration(report.expiresAt);

  return (
    <div className="container max-w-4xl py-8">
      <Button variant="ghost" asChild className="mb-4">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour a la carte
        </Link>
      </Button>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          {report.images.length > 0 ? (
            <div className="relative aspect-square rounded-lg overflow-hidden">
              <Image
                src={report.images[0]}
                alt={report.animal.name || formatSpecies(report.animal.species)}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="aspect-square rounded-lg bg-muted flex items-center justify-center">
              <p className="text-muted-foreground">Pas de photo</p>
            </div>
          )}

          {report.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2 mt-2">
              {report.images.slice(1).map((img, i) => (
                <div key={i} className="relative aspect-square rounded overflow-hidden">
                  <Image src={img} alt={`Photo ${i + 2}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Badge variant={isLost ? 'lost' : 'found'} className="text-sm">
              {isLost ? 'Perdu' : 'Trouve'}
            </Badge>
            <span className="text-sm text-muted-foreground">
              Publie {formatRelativeDate(report.createdAt)}
            </span>
          </div>

          <h1 className="text-3xl font-bold">
            {report.animal.name || formatSpecies(report.animal.species)}
          </h1>

          <div className="text-muted-foreground">
            <p>
              {formatSpecies(report.animal.species)}
              {report.animal.breed && ` - ${report.animal.breed}`}
            </p>
            <p>
              {formatSize(report.animal.size)} | {formatGender(report.animal.gender)} |{' '}
              {report.animal.color}
            </p>
          </div>

          {report.location.address && (
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
              <span>{report.location.address}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              {isLost ? 'Perdu le' : 'Trouve le'} {formatDate(report.incidentDate)}
            </span>
          </div>

          {daysLeft > 0 && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Expire dans {daysLeft} jours</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap">{report.description}</p>

            {report.animal.distinctiveFeatures && (
              <div className="mt-4">
                <h4 className="font-medium mb-1">Signes distinctifs</h4>
                <p className="text-muted-foreground">{report.animal.distinctiveFeatures}</p>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {report.animal.hasCollar && <Badge variant="outline">Porte un collier</Badge>}
              {report.animal.microchipped && <Badge variant="outline">Puce electronique</Badge>}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="font-medium">{report.contactInfo.name}</p>

            {report.contactInfo.phone && (
              <a
                href={`tel:${report.contactInfo.phone}`}
                className="flex items-center gap-2 text-primary hover:underline"
              >
                <Phone className="h-4 w-4" />
                {report.contactInfo.phone}
              </a>
            )}

            {report.contactInfo.email && (
              <a
                href={`mailto:${report.contactInfo.email}`}
                className="flex items-center gap-2 text-primary hover:underline"
              >
                <Mail className="h-4 w-4" />
                {report.contactInfo.email}
              </a>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
