import { ReportForm } from '@/components/forms/ReportForm';

export const metadata = {
  title: 'Signaler un animal trouve | Rescuer',
  description: 'Publiez un signalement si vous avez trouve un animal errant.',
};

export default function ReportFoundPage() {
  return (
    <div className="container max-w-2xl py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-green-600">Signaler un animal trouve</h1>
        <p className="text-muted-foreground mt-2">
          Vous avez croise ou recueilli un animal errant ? Publiez un signalement pour aider son
          proprietaire a le retrouver.
        </p>
      </div>

      <ReportForm type="found" />
    </div>
  );
}
