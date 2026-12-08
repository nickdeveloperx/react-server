import SectionTitle from '../components/section-title';
import { StarIcon } from 'lucide-react';

export default function OurTestimonialSection() {
    const data = [
        {
            review: 'Muy limpio y fácil de usar. Estos componentes de Tailwind y React me ahorraron horas de desarrollo y muchas líneas de código.',
            name: 'Richard Nelson',
            date: '12 ene 2025',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200',
        },
        {
            review: 'La calidad del diseño es excelente. Un equilibrio perfecto entre sencillez y estilo. ¡Muy recomendable para cualquier desarrollador creativo!',
            name: 'Sophia Martinez',
            date: '15 mar 2025',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200',
        },
        {
            review: 'Me encanta que estos componentes se puedan reutilizar. Ahora trabajo mucho más rápido y mis diseños son más limpios y consistentes.',
            name: 'Ethan Roberts',
            date: '20 feb 2025',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60',
        },
        {
            review: 'Limpios, elegantes y eficientes. Estos componentes son ideales para quienes valoran el código bien cuidado.',
            name: 'Isabella Kim',
            date: '20 sep 2025',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60',
        },
        {
            review: 'He probado muchos kits de interfaz, pero este se siente perfecto. Todo funciona sin problemas y tiene un acabado excelente.',
            name: 'Liam Johnson',
            date: '04 oct 2025',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&h=100&auto=format&fit=crop',
        },
        {
            review: 'Componentes muy bien estructurados, con un estilo moderno y limpio. Facilitan el desarrollo y agilizan los cambios de diseño.',
            name: 'Ava Patel',
            date: '01 nov 2025',
            rating: 5,
            image: 'https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/userImage/userImage1.png',
        },
    ];

    return (
        <section id='testimonials' className='flex flex-col items-center justify-center'>
            <SectionTitle title='Opiniones de clientes' description='Experiencias compartidas sobre herramientas digitales y diseño.' />

            <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
                {data.map((item, index) => (
                    <div key={index} className='w-full max-w-88 space-y-4 rounded-md border border-gray-200 bg-white p-3 text-gray-500 transition-all duration-300 hover:-translate-y-1'>
                        <div className='flex items-center justify-between'>
                            <div className='flex gap-1'>
                                {Array(item.rating)
                                    .fill('')
                                    .map((_, index) => <StarIcon key={index} className='size-4 fill-gray-800 text-gray-800' />)}
                            </div>
                            <p>{item.date}</p>
                        </div>
                        <p>“{item.review}”</p>
                        <div className='flex items-center gap-2 pt-3'>
                            <img className='h-8 w-8 rounded-full' src={item.image} alt={item.name} width='32' height='32' loading='lazy' decoding='async' />
                            <p className='font-medium text-gray-800'>{item.name}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
