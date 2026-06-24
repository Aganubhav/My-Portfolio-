import profile from '@/data/profile.json';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background py-8">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-zinc-500 font-medium">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="text-sm text-zinc-600">
          Designed & Built with <span className="text-primary">React</span> + <span className="text-accent">Tailwind</span>
        </p>
      </div>
    </footer>
  );
}
