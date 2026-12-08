import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Action from './action';

const footerLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Cómo funciona', href: '#how-it-works' },
    { name: 'Planes', href: '#pricing' },
    { name: 'Preguntas frecuentes', href: '#faq' },
];

export default function Footer() {
    const [subscriptionMessage, setSubscriptionMessage] = useState('');

    const handleSubscribe = (event) => {
        event.preventDefault();
        setSubscriptionMessage('La suscripción por correo estará disponible próximamente.');
    };

    return (
        <footer className='mt-24 border-t border-gray-200 bg-gray-50/70 px-4 py-14 text-gray-600 md:px-8 md:py-16'>
            <div className='mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.2fr_.7fr_1fr] md:gap-16'>
                <div>
                    <a href='#inicio' aria-label='Tiendas Neo, inicio' className='inline-flex rounded-lg bg-white p-2 ring-1 ring-gray-200/80'>
                        <img src='/assets/tiendas-neo-logo.svg' alt='Tiendas Neo' className='h-8 w-auto' width={205} height={48} loading='lazy' decoding='async' />
                    </a>
                    <p className='mt-5 max-w-sm text-sm leading-6 text-gray-600'>
                        Tiendas Neo te acompaña a organizar la presencia digital de tu negocio y explorar opciones para vender en línea.
                    </p>
                </div>

                <nav aria-label='Enlaces del pie de página'>
                    <h2 className='mb-4 text-sm font-semibold text-gray-900'>Tiendas Neo</h2>
                    <ul className='space-y-2.5'>
                        {footerLinks.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} className='text-sm text-gray-600 transition-colors hover:text-gray-950'>
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className='rounded-2xl border border-gray-200 bg-white p-5 shadow-sm shadow-slate-900/[.03] sm:p-6'>
                    <h2 className='text-base font-semibold text-gray-900'>Recibe novedades</h2>
                    <p className='mt-2 text-sm leading-6 text-gray-600'>
                        Novedades y recursos de Tiendas Neo directamente en tu correo.
                    </p>
                    <form className='mt-5 flex flex-col gap-2 sm:flex-row' onSubmit={handleSubscribe}>
                        <label htmlFor='footer-email' className='sr-only'>Correo electrónico</label>
                        <input
                            id='footer-email'
                            className='min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-4 focus:ring-gray-100'
                            type='email'
                            placeholder='Tu correo electrónico'
                            required
                        />
                        <Action type='submit' className='inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800'>
                            Suscribirme
                            <ArrowUpRight className='size-4' />
                        </Action>
                    </form>
                    <p className='mt-3 min-h-5 text-xs text-gray-500' role='status' aria-live='polite'>
                        {subscriptionMessage}
                    </p>
                </div>
            </div>

            <div className='mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-gray-200 pt-5 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between'>
                <p>© {new Date().getFullYear()} Tiendas Neo. Todos los derechos reservados.</p>
                <a href='#inicio' className='inline-flex items-center gap-1 transition-colors hover:text-gray-900'>
                    Volver al inicio
                    <ArrowUpRight className='size-3.5' />
                </a>
            </div>
        </footer>
    );
}
