export interface ModuleData {
  id: number;
  title: string;
  isLocked: boolean;
  statusText: string;
  description?: string;
  buttonText: string;
  imageUrl: string;
  accentColor: string; // Tailwind class prefix or hex
  coverType?: 'vacuum' | 'manual' | 'mixtures' | 'checklist';
}
