import TargaAI from '../../components/TargaAI';

export const metadata = {
  title: 'Legal - TARGA',
  description: 'Policies and terms for TARGA, published by Targatek Inc.',
  alternates: { canonical: 'https://targa.ai/legal' },
};

export default function Page() {
  return <TargaAI page="legal" />;
}
