import SectionTitle from '../components/section-title';
import { ChartNoAxesCombinedIcon, KeyRoundIcon, SquareDashedMousePointerIcon } from 'lucide-react';

export default function HowItWorksSection() {
    const data = [
        {
            title: 'Prepara tu catálogo',
            description: 'Organiza los productos que quieres mostrar en tu tienda.',
            icon: KeyRoundIcon,
        },
        {
            title: 'Presenta tu marca',
            description: 'Comparte una vitrina digital con la identidad de tu negocio.',
            icon: SquareDashedMousePointerIcon,
        },
        {
            title: 'Gestiona tus pedidos',
            description: 'Mantén la información de tus ventas al alcance de tu negocio.',
            icon: ChartNoAxesCombinedIcon,
        },
    ];
    return (
        <section id='how-it-works' className='flex flex-col items-center justify-center'>
            <SectionTitle title='¿Cómo funciona?' description='Tiendas Neo te acompaña a organizar tu presencia en línea y dar visibilidad a tu negocio.' />

            <div className='mt-20 flex flex-wrap items-center justify-center gap-10'>
                {data.map((item, index) => (
                    <div key={index} className='rounded-[14px] bg-gray-200/80 p-0.5 pt-4 transition-all duration-300 hover:-translate-y-1'>
                        <div className='relative flex max-w-80 flex-col items-center rounded-xl bg-white p-6 pb-10'>
                            <div className='absolute -top-6 rounded-full bg-gray-800 p-3'>
                                <item.icon className='size-6 text-white' />
                            </div>
                            <h3 className='mt-10 text-center text-base font-medium'>{item.title}</h3>
                            <p className='mt-6 text-center text-gray-500'>{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
