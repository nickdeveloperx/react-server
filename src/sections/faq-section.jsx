import SectionTitle from '../components/section-title';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import Action from '../components/action';

export default function FaqSection() {
    const [isOpen, setIsOpen] = useState(false);
    const data = [
        {
            question: '¿Qué es Tiendas Neo?',
            answer: 'Tiendas Neo es una propuesta para ayudar a los negocios a organizar su presencia y explorar opciones de venta en línea.',
        },
        {
            question: '¿Cómo puedo empezar?',
            answer: 'Revisa los planes disponibles y compara sus características para encontrar la opción que mejor se adapte a tu negocio.',
        },
        {
            question: '¿Qué información necesito para preparar mi tienda?',
            answer: 'Puedes empezar organizando la información de tu negocio y el catálogo de productos que quieres presentar.',
        },
        {
            question: '¿Qué incluyen los planes?',
            answer: 'Consulta las características y condiciones indicadas en cada plan antes de elegir.',
        },
        {
            question: '¿Puedo cambiar de plan?',
            answer: 'Las condiciones para cambiar de plan dependen de la opción contratada. Revisa sus términos antes de continuar.',
        },
        {
            question: '¿Dónde puedo resolver otras dudas?',
            answer: 'Consulta la información de contacto que Tiendas Neo tenga disponible para tu cuenta.',
        },
    ];

    return (
        <section id='faq' className='flex flex-col items-center justify-center'>
            <SectionTitle title='Preguntas frecuentes' description='Resuelve algunas dudas comunes antes de elegir tu próximo paso.' />
            <div className='mx-auto mt-12 w-full max-w-xl'>
                {data.map((item, index) => (
                    <div key={index} className='flex flex-col border-b border-gray-200 bg-white'>
                        <h3>
                            <Action
                                className='flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left font-medium'
                                aria-expanded={isOpen === index}
                                aria-controls={`faq-answer-${index}`}
                                onClick={() => setIsOpen(isOpen === index ? null : index)}
                            >
                            {item.question}
                            {isOpen === index ? <MinusIcon className='size-5 text-gray-500' /> : <PlusIcon className='size-5 text-gray-500' />}
                            </Action>
                        </h3>
                        <p id={`faq-answer-${index}`} className={`pb-4 text-sm/6 text-gray-500 ${isOpen === index ? 'block' : 'hidden'}`}>{item.answer}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
