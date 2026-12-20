import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { teamMembers, type TeamMember } from './teamMembers';

interface AlumniMember {
  name: string;
  designation: string;
  company: string;
  image: string;
}

interface AlumniYear {
  year: string;
  members: AlumniMember[];
}

// Replace names, designations, companies, and image paths; add or remove members freely and rows adjust automatically.
// Add another year by adding one object to this array.
const alumniByYear: AlumniYear[] = [
  {
    year: '2025-26',
    members: [
      { name: 'Neel Mannuel Sebastian', designation: 'Team Captain', company: 'JLR', image: '/Resources/ManCom2526/neel.jpeg' },
      { name: 'Samartha Rao H P', designation: 'Chief Engineer & LV Lead', company: '', image: '/Resources/ManCom2526/samartha.JPG' },
      { name: 'Akshay Gowda H K', designation: 'HV Lead', company: 'Mercedes-Benz RnD India', image: '/Resources/ManCom2526/akshay.jpeg' },
      { name: 'Gopika P Prasad', designation: 'Electrical & Finance Lead', company: 'Honeywell Technologies', image: '/Resources/ManCom2526/gopika.JPG' },
      { name: 'Srinith Srikrishna', designation: 'Chassis Lead', company: '', image: '/Resources/ManCom2526/srinith.jpeg' },
      { name: 'Lochankumar S', designation: 'Drivertrain Lead', company: 'Toyota Industries India Pvt. Ltd.', image: '/Resources/ManCom2526/lochan.jpeg' },
      { name: 'Nikhil Sharma', designation: 'Cooling Lead', company: 'Mercedes-Benz RnD India', image: '/Resources/ManCom2526/nikhil.jpeg' },
      { name: 'Ruth Mary Paul', designation: 'Corporate Lead', company: 'SIXT RnD Pvt. Ltd.', image: '/Resources/ManCom2526/ruth.jpg' },
      { name: 'Tarun S Navale', designation: 'Media Lead', company: 'Mercedes-Benz RnD India', image: '/Resources/ManCom2526/tarun.jpeg' },
    ],
  },
  {
    year: '2024-25',
    members: [
      { name: 'P M Varun Krishnan', designation: 'Team Captain', company: '', image: '/images/alumni/2024-25/member-01.jpg' },
      { name: 'Samath Rajan N', designation: 'Team Manager', company: '', image: '/images/alumni/2024-25/member-02.jpg' },
      { name: 'Nitish S Reddy', designation: 'Chief Engineer & Aero Lead', company: 'Bharat Forge Ltd.', image: '/images/alumni/2024-25/member-03.jpg' },
      { name: 'Veerendra Salimath', designation: 'Chassis Lead', company: 'Safran Engineering Services', image: '/images/alumni/2024-25/member-04.jpg' },
      { name: 'Aaradhya Malik', designation: 'Powertrain Lead', company: 'Caterpillar Inc. India', image: '/images/alumni/2024-25/member-05.jpg' },
      { name: 'Chidanand Swamy', designation: 'Manufacturing Lead', company: 'Ammunic Systems', image: '/images/alumni/2024-25/member-06.jpg' },
      { name: 'Syed Ashad', designation: 'Senior Engineer', company: 'Desapex', image: '/images/alumni/2024-25/member-07.jpg' },
      { name: 'Vikhram Sridhar', designation: 'Senior Engineer', company: 'Dassault Systèmes', image: '/images/alumni/2024-25/member-08.jpg' },
      { name: 'Naveen R Naik', designation: 'Senior Engineer', company: 'Titan Ltd.', image: '/images/alumni/2024-25/member-09.jpg' },
    ],
  },
  {
    year: '2023-24',
    members: [
      { name: 'K R Anupam Gowda', designation: 'Team Captain', company: 'Company Name', image: '/images/alumni/2023-24/member-01.jpg' },
      { name: 'Varun Thanashekar', designation: 'Team Manager', company: 'Company Name', image: '/images/alumni/2023-24/member-02.jpg' },
      { name: 'Hardhik Gurajala', designation: 'Powertrain Lead', company: 'Company Name', image: '/images/alumni/2023-24/member-03.jpg' },
      { name: 'Prajjwal Kumar', designation: 'Chassis & Aero Lead', company: 'Company Name', image: '/images/alumni/2023-24/member-04.jpg' },
      { name: 'Murugulla Yasovardhan', designation: 'Vehicle Dynamics Lead', company: 'Company Name', image: '/images/alumni/2023-24/member-05.jpg' },
      { name: 'Bhardwaj Bhat', designation: 'Electrical Lead', company: 'Company Name', image: '/images/alumni/2023-24/member-06.jpg' },
      { name: 'Vignesh Karthic G K', designation: 'Manufacturing Lead', company: 'Company Name', image: '/images/alumni/2023-24/member-07.jpg' },
    ],
  },
];

function MemberCard({
  member,
}: {
  member: TeamMember | AlumniMember;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const designation = 'role' in member ? member.role : member.designation;

  return (
    <article className="w-[calc((100%_-_24px)/2)] flex-none min-w-0 text-center md:w-[calc((100%_-_64px)/3)] lg:w-[calc((100%_-_96px)/4)]">
      <div className="mb-3 aspect-square w-full overflow-hidden rounded-lg border border-white/10 bg-dark-secondary">
        {!imageFailed && (
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
      <h2 className="break-words text-base font-semibold text-white md:text-lg">
        {member.name}
      </h2>
      <p className="mt-1 break-words text-sm text-neutral-400 md:text-base">
        {designation}
      </p>
      {'company' in member && member.company && (
        <>
          <p className="mt-2.5 text-[11px] uppercase tracking-[1px] text-neutral-400">
            Working at
          </p>
          <p className="break-words text-sm text-silver md:text-base">
            {member.company}
          </p>
        </>
      )}
    </article>
  );
}

export default function OurTeamPage() {
  const [openYears, setOpenYears] = useState<Set<string>>(() => new Set());

  const toggleYear = (year: string) => {
    setOpenYears((currentOpenYears) => {
      const nextOpenYears = new Set(currentOpenYears);
      if (nextOpenYears.has(year)) {
        nextOpenYears.delete(year);
      } else {
        nextOpenYears.add(year);
      }
      return nextOpenYears;
    });
  };

  useEffect(() => {
    const previousTitle = document.title;
    const existingDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = existingDescription?.content;
    const description = existingDescription ?? document.createElement('meta');

    document.title = 'Our Team | Bullz Racing';
    description.name = 'description';
    description.content = 'Meet the Bullz Racing Management Committee for 2026-27.';
    if (!existingDescription) {
      document.head.appendChild(description);
    }

    return () => {
      document.title = previousTitle;
      if (existingDescription) {
        existingDescription.content = previousDescription ?? '';
      } else {
        description.remove();
      }
    };
  }, []);

  return (
    <main className="min-h-screen w-full bg-dark py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-center text-4xl font-bold text-gold">
          Management Committee
        </h1>
        <div className="mx-auto mb-3 mt-2.5 h-px w-11 bg-gold" aria-hidden="true" />
        <p className="mb-5 text-center text-[27px] font-semibold text-white">2026-27</p>
        <p className="mx-auto mb-4 max-w-3xl text-center text-lg leading-relaxed text-silver">
          The Management Committee leads the strategic and operational direction of Bullz Racing, ensuring every subsystem works in sync towards a common goal. Bringing together leadership, technical expertise, and coordination, they drive the team forward through every stage of the build and beyond.
        </p>
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {teamMembers.map((member) => (
            <MemberCard key={member.image} member={member} />
          ))}
        </div>
        <section className="mt-20">
          <h2 className="text-center text-4xl font-bold text-gold">
            Our Alumni
          </h2>
          <div className="mx-auto mb-3 mt-2.5 h-px w-11 bg-gold" aria-hidden="true" />
          <p className="mx-auto mb-4 max-w-3xl text-center text-lg leading-relaxed text-silver">
            Our alumni are the pillars on which Bullz Racing stands. Through their dedication, technical excellence, and leadership, they laid the foundation we continue to build on today. We are grateful for everything they contributed, and proud to see them carry the Bullz spirit into their careers.
          </p>
          <div className="space-y-3">
            {alumniByYear
              .filter(({ year }) => year === '2025-26')
              .map(({ year, members }) => {
                const isOpen = openYears.has(year);
                const panelId = `alumni-${year}-members`;

                return (
                  <div key={year}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleYear(year)}
                      className={`flex w-full items-center justify-between rounded-lg border bg-dark-secondary px-5 py-4 text-left text-xl font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isOpen ? 'border-gold' : 'border-white/10'
                      }`}
                    >
                      <span>{year}</span>
                      <ChevronRight
                        aria-hidden="true"
                        className={`h-5 w-5 text-gold transition-transform duration-200 ${
                          isOpen ? '-rotate-90' : 'rotate-90'
                        }`}
                      />
                    </button>
                    <div id={panelId} hidden={!isOpen}>
                      <div className="mt-6 flex flex-wrap justify-center gap-6 md:gap-8">
                        {members.map((member) => (
                          <MemberCard key={member.image} member={member} />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      </div>
    </main>
  );
}
