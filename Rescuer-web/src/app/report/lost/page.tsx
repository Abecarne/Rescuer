import { ReportForm } from '@/components/forms/ReportForm';

export const metadata = {
  title: 'Signaler un animal perdu | Rescuer',
  description: 'Publiez un signalement pour retrouver votre animal perdu.',
};

export default function ReportLostPage() {
  return (
    <div className="container max-w-2xl py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-red-600">Signaler un animal perdu</h1>
        <p className="text-muted-foreground mt-2">
          Remplissez ce formulaire pour publier un signalement et aider a retrouver votre animal.
        </p>
      </div>

      <ReportForm type="lost" />
    </div>
  );
}
