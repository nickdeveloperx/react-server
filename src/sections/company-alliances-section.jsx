const companies = [
    { name: 'Claro', logo: '/assets/claro-transparent.svg' },
    { name: 'BCP', logo: '/assets/bcp-4.svg' },
];

export default function CompanyAlliancesSection() {
    return (
        <section className='company-alliances' aria-labelledby='company-alliances-title'>
            <h2 id='company-alliances-title' className='company-alliances__title'>Alianzas empresariales</h2>
            <ul className='alliance-3d-stage' aria-label='Empresas aliadas'>
                {companies.map((company, index) => (
                    <li className={`alliance-3d-logo alliance-3d-logo--${index + 1}`} key={company.name}>
                        <img src={company.logo} alt={company.name} />
                    </li>
                ))}
            </ul>
        </section>
    );
}
