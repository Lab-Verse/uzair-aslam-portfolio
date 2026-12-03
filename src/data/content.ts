export const profile = {
  name: 'Muhammad Uzair Aslam',
  headline: 'Network Engineer & Technical Project Manager',
  location: 'Brescia, Italy',
  linkedIn: 'https://www.linkedin.com/in/muhammaduzair11/',
  intro: 'I design and troubleshoot service-provider networks at INTRED and coordinate web and app delivery at Labverse.',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
]

export const disciplines = [
  { title: 'Service-provider networking', description: 'Network design, BGP route optimization, MPLS, and day-to-day troubleshooting across routers, switches, and firewalls.', tags: ['BGP', 'MPLS', 'LAN / WAN'] },
  { title: 'Cloud & automation', description: 'Repeatable infrastructure and virtual environments for deploying, testing, and understanding networked systems.', tags: ['OpenStack', 'Terraform', 'Vagrant', 'Python'] },
  { title: 'Technical project delivery', description: 'Turning requirements into delivery plans and coordinating design, engineering, and testing through launch.', tags: ['Requirements', 'Coordination', 'Quality'] },
]

export type Project = {
  id: 'cloud' | 'vagrant'
  title: string
  period: string
  affiliation: string
  summary: string
  tags: string[]
  details: { title: string; text: string }[]
}

export const projects: Project[] = [
  {
    id: 'cloud',
    title: 'Linux on demand',
    period: 'May – Jun 2021',
    affiliation: 'Università di Trento',
    summary: 'Cloud infrastructure for on-demand Linux sandboxes, with repeatable provisioning and containerized workloads.',
    tags: ['OpenStack', 'Docker', 'Kubernetes', 'Terraform'],
    details: [
      { title: 'The problem', text: 'Provide a Linux sandbox environment on demand for development and experimentation.' },
      { title: 'The design', text: 'The team used OpenStack for infrastructure, Docker and Kubernetes for the containerized application, and Terraform to automate provisioning.' },
      { title: 'What it demonstrates', text: 'The project brings infrastructure and application deployment together in a single provisioning workflow.' },
    ],
  },
  {
    id: 'vagrant',
    title: 'Automated network labs',
    period: 'Nov 2020 – Jan 2021',
    affiliation: 'Università di Trento',
    summary: 'A graphical tool for building repeatable virtual network topologies from scratch or from templates.',
    tags: ['Vagrant', 'Network automation', 'Virtualization'],
    details: [
      { title: 'The problem', text: 'Make it easier for developers to create isolated network environments for testing without configuring each machine by hand.' },
      { title: 'The design', text: 'The graphical interface let users define and deploy virtual machines as servers, routers, switches, and hosts. It supported original topologies and reusable templates.' },
      { title: 'What it demonstrates', text: 'Once deployed, individual machines could be accessed or monitored, giving developers a repeatable way to work with the topology they designed.' },
    ],
  },
]

export const experience = [
  { company: 'INTRED S.p.A.', role: 'Network Engineer', period: 'Jul 2021 – Present', type: 'Full-time', description: 'Design and improve network solutions, configure routing and switching equipment and firewalls, and investigate network faults.' },
  { company: 'Labverse', role: 'Technical Project Manager', period: 'Jan 2026 – Present', type: 'Freelance', description: 'Coordinate web and app projects from discovery and requirements to design, development, testing, and launch.' },
  { company: 'SAIT Srl', role: 'IT Support Engineer', period: 'Jun 2018 – Jul 2021', type: 'Full-time', description: 'Installed and maintained RFID devices and computer systems, resolved network and software issues, and supported application rollouts.' },
  { company: 'Università degli Studi di Brescia', role: 'International Mobility Office Tutor', period: 'Sep 2015 – Sep 2017', type: 'Part-time' },
  { company: 'S.P.E. Sistemi e Progetti Elettronici', role: 'Intern', period: 'Feb – Jul 2017', type: 'Internship' },
  { company: 'Pakistan Telecommunication Company Limited', role: 'Intern', period: 'Aug – Sep 2012', type: 'Internship' },
]

export const education = [
  { title: 'ICT Innovation, Cloud and Network Infrastructure', institution: 'Università di Trento', period: '2020 – 2021' },
  { title: 'Start-up Lab, Entrepreneurship', institution: 'CLab Trento', period: '2021' },
  { title: 'Master’s, Digital Communication and Media / Multimedia', institution: 'Università degli Studi di Brescia', period: '2015 – 2017' },
  { title: 'Bachelor’s, Computer Systems Networking and Telecommunications', institution: 'COMSATS Institute of Information Technology', period: '2010 – 2014' },
  { title: 'Certificate, GSM Wireless Technology', institution: 'Huawei UET Telecom IT Center', period: '2012' },
]

export const credentials = [
  { title: 'Managing Cisco Network Operating Systems (CNIOS)', issuer: 'Cisco', issued: 'Jun 2025' },
  { title: 'Understanding Cisco Network Automation Essentials (DEVNAE)', issuer: 'Cisco', issued: 'Mar 2025' },
  { title: 'HCIA-Datacom V1.0', issuer: 'Huawei', issued: 'Mar 2025' },
  { title: 'AI Solutions on Cisco Infrastructure Essentials (DCAIE) 1.0', issuer: 'Cisco', issued: 'Mar 2025' },
  { title: 'Cisco Certified Specialist – Enterprise Core', issuer: 'Cisco', issued: 'Mar 2023' },
  { title: 'CCNA', issuer: 'Cisco', issued: 'Jun 2022' },
  { title: 'Linux Essentials', issuer: 'Cisco Networking Academy', issued: 'Jul 2020' },
  { title: 'Introduction to Cyber Security', issuer: 'Cisco Networking Academy', issued: 'Jun 2020' },
]
