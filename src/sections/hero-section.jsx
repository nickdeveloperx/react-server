import { ArrowRightIcon, CheckIcon, ChevronRight } from 'lucide-react';
import Action from '../components/action';

export default function HeroSection() {
    const specialFeatures = ['Tu tienda en línea', 'Productos organizados', 'Pedidos en un solo lugar'];

    return (
        <section id='inicio' className='relative isolate flex flex-col items-center justify-center overflow-hidden px-4 pb-8 md:px-16 lg:px-24'>
            <svg aria-hidden='true' className='pointer-events-none absolute inset-0 -z-10 hidden h-full w-full md:block' width='1440' height='720' viewBox='0 0 1440 720' fill='none' xmlns='http://www.w3.org/2000/svg'>
                <path stroke='var(--color-gray-200)' strokeOpacity='.5' d='M-15.227 702.342H1439.7' />
                <circle cx='711.819' cy='372.562' r='308.334' stroke='var(--color-gray-200)' strokeOpacity='.5' />
                <circle cx='16.942' cy='20.834' r='308.334' stroke='var(--color-gray-200)' strokeOpacity='.5' />
                <path stroke='var(--color-gray-200)' strokeOpacity='.5' d='M-15.227 573.66H1439.7M-15.227 164.029H1439.7' />
                <circle cx='782.595' cy='411.166' r='308.334' stroke='var(--color-gray-200)' strokeOpacity='.5' />
            </svg>
            <Action as='a' href='#how-it-works' className='mt-16 flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium transition hover:bg-gray-100/80 sm:mt-20 sm:text-sm md:mt-28'>
                <svg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
                    <g clipPath='url(#a)' stroke='#1D293D' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
                        <path d='M6.626 10.333a1.33 1.33 0 0 0-.958-.958l-4.09-1.054a.333.333 0 0 1 0-.642l4.09-1.055a1.33 1.33 0 0 0 .958-.957l1.055-4.09a.333.333 0 0 1 .642 0l1.054 4.09a1.33 1.33 0 0 0 .958.958l4.09 1.054a.333.333 0 0 1 0 .642l-4.09 1.054a1.33 1.33 0 0 0-.958.958l-1.055 4.09a.334.334 0 0 1-.642 0zM13.336 2v2.667m1.331-1.334H12m-9.336 8v1.333M3.333 12H2' />
                    </g>
                    <defs>
                        <clipPath id='a'>
                            <path fill='#fff' d='M0 0h16v16H0z' />
                        </clipPath>
                    </defs>
                </svg>
                <p className='flex items-center gap-1'>
                    <span>Una nueva forma de impulsar tu negocio</span>
                    <ChevronRight className='size-4' />
                </p>
            </Action>

            <h1 className='mt-4 max-w-3xl bg-gradient-to-r from-black to-[#748298] bg-clip-text text-center text-4xl/11 font-bold text-transparent sm:text-5xl/14 md:text-6xl/20'>Tu tienda en línea, lista para crecer.</h1>
            <p className='mt-3 max-w-xl text-center text-sm/6 text-gray-700 sm:text-base/7'>Organiza tu catálogo y gestiona las ventas de tu negocio desde una experiencia simple.</p>

            <Action as='a' href='#pricing' className='mt-8 flex items-center gap-2 rounded-full bg-gray-900 px-8 py-2.5 font-medium text-white transition hover:opacity-90'>
                <span>Conoce los planes</span>
                <ArrowRightIcon className='size-5' />
            </Action>

            <div className='mt-9 flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-3 pb-3 text-xs text-gray-500 sm:mt-12 sm:gap-x-8 sm:text-sm md:gap-x-14'>
                {specialFeatures.map((feature) => (
                    <p className='flex items-center gap-2' key={index}>
                        <CheckIcon className='size-5' />
                        <span>{feature}</span>
                    </p>
                ))}
            </div>
        </section>
    );
}
