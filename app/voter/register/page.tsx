import VoterRegisterForm from '@/components/auth/VoterRegisterForm';

export default function VoterRegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-400 to-rose-600 dark:from-slate-950 dark:via-purple-900 dark:to-slate-900 flex items-center justify-center py-12 p-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 -left-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      
      <div className="w-full relative z-10">
        <VoterRegisterForm />
      </div>
    </div>
  );
}
