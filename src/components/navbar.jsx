import { useEffect, useState } from 'react';
import {
    ArrowUpRight,
    ChevronDown,
    HelpCircle,
    MenuIcon,
    PackageCheck,
    Store,
    XIcon,
} from 'lucide-react';
import Action from './action';

const links = [
    { name: 'Inicio', href: '#inicio' },
    {
        name: 'Tu tienda',
        href: '#how-it-works',
        subLinks: [
            { name: 'Cómo funciona', href: '#how-it-works', icon: Store, description: 'Conoce el proceso' },
            { name: 'Planes', href: '#pricing', icon: PackageCheck, description: 'Explora las opciones' },
            { name: 'Preguntas frecuentes', href: '#faq', icon: HelpCircle, description: 'Resuelve tus dudas' },
        ],
    },
    { name: 'Cómo funciona', href: '#how-it-works', section: 'how-it-works' },
    { name: 'Planes', href: '#pricing', section: 'pricing' },
    { name: 'Preguntas frecuentes', href: '#faq', section: 'faq' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 12);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const sections = links
            .filter((link) => link.section)
            .map((link) => document.getElementById(link.section))
            .filter(Boolean);

        if (!sections.length) return undefined;

        const observer = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

            if (visible) setActiveSection(visible.target.id);
        }, { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.2, 0.5] });

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isOpen) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                setOpenDropdown(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    const closeMenus = () => {
        setIsOpen(false);
        setOpenDropdown(false);
    };

    return (
        <header className={`sticky top-0 z-50 px-3 transition-all duration-300 md:px-8 ${isScrolled ? 'py-2' : 'py-3'}`}>
            <nav className={`relative mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-3 transition-all duration-300 md:px-5 ${isScrolled ? 'border-gray-200 bg-white/95 shadow-md shadow-slate-900/5 backdrop-blur-xl' : 'border-gray-200/80 bg-white/90 shadow-sm shadow-slate-900/5 backdrop-blur-lg'}`}>
                <a href='#inicio' aria-label='Tiendas Neo, inicio' onClick={closeMenus} className='shrink-0'>
                    <img src='/assets/tiendas-neo-logo.svg' alt='Tiendas Neo' className='h-9 w-auto' width={205} height={48} />
                </a>

                <div className='hidden items-center gap-1 md:flex'>
                    {links.map((link) => link.subLinks ? (
                        <div
                            key={link.name}
                            className='relative'
                            onMouseEnter={() => setOpenDropdown(true)}
                            onMouseLeave={() => setOpenDropdown(false)}
                        >
                            <button
                                type='button'
                                aria-expanded={openDropdown}
                                aria-controls='neo-store-menu'
                                onClick={() => setOpenDropdown((open) => !open)}
                                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${openDropdown ? 'bg-orange-50 text-orange-800' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-950'}`}
                            >
                                {link.name}
                                <ChevronDown className={`size-4 transition-transform duration-200 ${openDropdown ? 'rotate-180' : ''}`} />
                            </button>
                            <div
                                id='neo-store-menu'
                                className={`absolute left-1/2 top-full z-50 w-[min(90vw,540px)] -translate-x-1/2 pt-3 transition-all duration-200 ${openDropdown ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}
                            >
                                <div className='rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl shadow-slate-900/10'>
                                    <div className='mb-3 flex items-center justify-between px-1'>
                                        <div>
                                            <p className='text-xs font-semibold uppercase tracking-[.16em] text-gray-400'>Descubre</p>
                                            <p className='mt-1 text-base font-semibold text-gray-900'>Todo lo que necesitas</p>
                                        </div>
                                        <span className='grid size-10 place-items-center rounded-xl bg-gray-900 text-white'>
                                            <Store className='size-5' />
                                        </span>
                                    </div>
                                    <div className='grid gap-1 sm:grid-cols-2'>
                                        {link.subLinks.map((sub) => (
                                            <a
                                                href={sub.href}
                                                key={sub.name}
                                                onClick={closeMenus}
                                                className='group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-gray-50 focus-visible:bg-gray-50'
                                            >
                                                <span className='grid size-10 shrink-0 place-items-center rounded-xl bg-gray-100 text-gray-700 transition-colors group-hover:bg-gray-900 group-hover:text-white'>
                                                    <sub.icon className='size-5' />
                                                </span>
                                                <span className='min-w-0'>
                                                    <span className='block text-sm font-medium text-gray-900'>{sub.name}</span>
                                                    <span className='mt-0.5 block text-xs text-gray-500'>{sub.description}</span>
                                                </span>
                                                <ArrowUpRight className='ml-auto size-4 shrink-0 text-gray-300 transition group-hover:text-gray-700' />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={closeMenus}
                            aria-current={link.section && activeSection === link.section ? 'location' : undefined}
                            className={`relative rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${link.section && activeSection === link.section ? 'bg-orange-50 text-orange-800' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-950'}`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                <div className='hidden items-center md:flex'>
                    <Action
                        as='a'
                        href='#pricing'
                        onClick={closeMenus}
                        className='group inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-gray-800 hover:shadow-md'
                    >
                        Ver planes
                        <ArrowUpRight className='size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                    </Action>
                </div>

                <Action
                    onClick={() => setIsOpen(true)}
                    aria-label='Abrir menú de navegación'
                    aria-expanded={isOpen}
                    aria-controls='neo-mobile-menu'
                    className='grid size-10 place-items-center rounded-xl text-gray-800 transition hover:bg-gray-100 active:scale-95 md:hidden'
                >
                    <MenuIcon className='size-5' />
                </Action>
            </nav>

            <button
                type='button'
                tabIndex={isOpen ? 0 : -1}
                aria-label='Cerrar menú'
                onClick={closeMenus}
                className={`fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm transition-opacity duration-300 md:hidden ${isOpen ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'}`}
            />
            <aside
                id='neo-mobile-menu'
                aria-label='Navegación móvil'
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`fixed inset-y-0 right-0 z-50 flex w-[min(88vw,390px)] flex-col border-l border-gray-200 bg-white p-6 shadow-2xl transition-transform duration-300 ease-out md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className='flex items-center justify-between border-b border-gray-100 pb-5'>
                    <a href='#inicio' onClick={closeMenus} aria-label='Tiendas Neo, inicio'>
                        <img src='/assets/tiendas-neo-logo.svg' alt='Tiendas Neo' className='h-8 w-auto' width={205} height={48} />
                    </a>
                    <Action
                        onClick={closeMenus}
                        aria-label='Cerrar menú de navegación'
                        className='grid size-10 place-items-center rounded-xl bg-gray-100 text-gray-700 transition hover:bg-gray-200'
                    >
                        <XIcon className='size-5' />
                    </Action>
                </div>

                <div className='mt-7 flex flex-col gap-1'>
                    {links.map((link) => link.subLinks ? (
                        <div key={link.name}>
                            <Action
                                onClick={() => setOpenDropdown((open) => !open)}
                                aria-expanded={openDropdown}
                                className='flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-base font-semibold text-gray-900 transition hover:bg-gray-50'
                            >
                                {link.name}
                                <ChevronDown className={`size-4 transition-transform ${openDropdown ? 'rotate-180' : ''}`} />
                            </Action>
                            <div className={`grid transition-all duration-200 ${openDropdown ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                <div className='overflow-hidden'>
                                    <div className='ml-3 border-l border-gray-200 py-1 pl-3'>
                                        {link.subLinks.map((sub) => (
                                            <a
                                                href={sub.href}
                                                key={sub.name}
                                                onClick={closeMenus}
                                                tabIndex={openDropdown ? 0 : -1}
                                                className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 transition hover:bg-gray-50 hover:text-gray-950'
                                            >
                                                <sub.icon className='size-4' />
                                                {sub.name}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={closeMenus}
                            aria-current={link.section && activeSection === link.section ? 'location' : undefined}
                            className={`rounded-xl px-3 py-3 text-base font-semibold transition ${link.section && activeSection === link.section ? 'bg-gray-100 text-gray-950' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-950'}`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                <Action
                    as='a'
                    href='#pricing'
                    onClick={closeMenus}
                    className='mt-auto flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800'
                >
                    Ver planes
                    <ArrowUpRight className='size-4' />
                </Action>
                <p className='mt-4 text-center text-xs text-gray-400'>Tu próximo paso empieza aquí.</p>
            </aside>
        </header>
    );
}
