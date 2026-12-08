import SectionTitle from '../components/section-title';

export default function MeetOurTeamSection() {
    const data = [
        {
            name: 'Donald Jackman',
            title: 'Fundador y CEO',
            image: '/assets/team-user-1.png',
        },
        {
            name: 'Michael Brown',
            title: 'Líder de Ingeniería',
            image: '/assets/team-user-2.png',
        },
        {
            name: 'David Thompson',
            title: 'Desarrollador Full Stack',
            image: '/assets/team-user-3.png',
        },
        {
            name: 'Eliana Jade',
            title: 'Diseñadora UI/UX',
            image: '/assets/team-user-4.png',
        },
    ];
    return (
        <section className='flex flex-col items-center justify-center'>
            <SectionTitle title='Conoce a nuestro equipo' description='Personas que trabajan para acercar herramientas digitales a los negocios.' />
            <div className='mt-12 flex flex-wrap items-center justify-center gap-8'>
                {data.map((item, index) => (
                    <div key={index} className='flex flex-col transition-all duration-300 hover:-translate-y-1'>
                        <img src={item.image} alt={item.name} width='208' height='256' loading='lazy' decoding='async' className='h-64 w-52 object-cover' />
                        <h3 className='mt-2 text-base font-medium'>{item.name}</h3>
                        <p className='text-sm text-gray-500'>{item.title}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
