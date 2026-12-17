import TargaAI from '../../components/TargaAI';

export const metadata = {
  title: 'Get the app - TARGA',
  description: 'Install TARGA on iPhone, iPad or Android.',
  alternates: { canonical: 'https://targa.ai/get' },
};

export default function Page() {
  return <TargaAI page="get" />;
}
