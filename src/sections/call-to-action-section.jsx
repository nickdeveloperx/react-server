import { ArrowRightIcon } from 'lucide-react';
import SectionTitle from '../components/section-title';
import Action from '../components/action';

export default function CallToActionSection() {
    return (
        <section className='flex flex-col items-center justify-center py-20'>
            <SectionTitle title='Haz crecer tu negocio en línea' description='Conoce Tiendas Neo y explora las opciones disponibles para tu tienda.' />
            <Action as='a' href='#pricing' className='mt-4 flex items-center gap-2 rounded-full bg-gray-900 px-8 py-2.5 font-medium text-white transition hover:opacity-90'>
                Ver planes
                <ArrowRightIcon className='size-5' />
            </Action>
        </section>
    );
}
