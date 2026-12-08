import SectionTitle from '../components/section-title';
import { CheckIcon } from 'lucide-react';
import Action from '../components/action';

export default function OurPricingSection() {
    const data = [
        {
            title: 'Plan Inicial',
            description: 'Una opción para comenzar',
            price: '$19',
            buttonText: 'Empezar',
            features: ['Crea hasta 10 proyectos gratis', 'Obtén 10 tareas de IA al mes', 'Genera contenido de texto con IA', 'Accede a una herramienta de chatbot', 'Recibe soporte por correo electrónico'],
        },
        {
            title: 'Plan Pro',
            description: 'Más opciones para tu negocio',
            price: '$49',
            mostPopular: true,
            buttonText: 'Mejorar plan',
            features: ['Disfruta tareas de IA ilimitadas', 'Integra una API a tu flujo de trabajo', 'Crea contenido de texto e imágenes', 'Obtén soporte prioritario por chat y correo', 'Consulta analíticas e informes detallados'],
        },
        {
            title: 'Plan Personalizado',
            description: 'Una opción para necesidades específicas',
            price: '$149',
            buttonText: 'Consultar',
            features: ['Crea modelos de IA personalizados', 'Gestiona equipos con acceso compartido', 'Cuenta con un gestor dedicado', 'Integra API privadas de forma segura', 'Obtén soporte con garantía de disponibilidad'],
        },
    ];

    return (
        <section id='pricing' className='flex flex-col items-center justify-center'>
            <SectionTitle title='Planes y precios' description='Compara las opciones disponibles y elige el plan que mejor se adapte a tus necesidades.' />
            <div className='mt-12 flex flex-wrap items-center justify-center gap-6'>
                {data.map((item, index) => (
                    <div key={index} className='group w-full max-w-80'>
                        <div className={`flex flex-col items-center justify-center rounded-xl border border-slate-200 p-6 text-center transition-all duration-300 group-hover:-translate-y-1 ${item.mostPopular ? 'bg-gray-800 text-white' : 'bg-white'}`}>
                            <h3 className='text-lg font-semibold'>{item.title}</h3>
                            <p className={item.mostPopular ? 'text-gray-400' : 'text-gray-500'}>{item.description}</p>
                            <p className='mt-4 text-2xl font-semibold'>
                                {item.price} <span className={`text-sm font-normal ${item.mostPopular ? 'text-gray-400' : 'text-gray-500'}`}>/month</span>
                            </p>
                            <Action as='a' href='#faq' className={`mt-4 w-full rounded-lg bg-gray-100 py-2.5 font-medium text-gray-800 transition ${item.mostPopular ? 'hover:opacity-90' : 'hover:bg-gray-200/70'}`}>{item.buttonText}</Action>
                        </div>
                        <div className='mt-2 flex flex-col'>
                            {item.features.map((feature, index) => (
                                <div key={index} className='flex items-center gap-2 border-b border-gray-200 py-2.5 text-gray-800'>
                                    <div className='rounded-full bg-gray-800 p-1'>
                                        <CheckIcon className='size-3 text-white' strokeWidth={2.5} />
                                    </div>
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
