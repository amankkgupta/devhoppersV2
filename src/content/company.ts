const whatsappNumber = '+91 8581832737'

export const company = {
  name: 'DevHoppers',
  email: 'contact@devhoppers.com',
  whatsapp: { number: whatsappNumber, href: `https://wa.me/${whatsappNumber.replace(/\D/g, '')}` },
  tagline: 'Hop into smart solutions',
  description:
    'DevHoppers is a software company building websites, mobile apps, custom software, and digital products for modern businesses.',
  location: 'Remote',
  socials: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/devhoppers/' },
    { name: 'Instagram', href: 'https://www.instagram.com/devhoppers.com/' },
    { name: 'Facebook', href: null },
    { name: 'X', href: null },
  ] as const,
}

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'How we work', href: '#process' },
  { label: 'Products', href: '#products' },
  { label: 'Contact', href: '#contact' },
  { label: 'About', href: '#about' },
]

export const hero = {
  titleLead: 'Have an idea?',
  titleAccent: "Let's discuss.",
  titleEnd: "Let's build.",
  description:
    "Bring the rough sketch. We'll shape the product, write the code, and ship it.",
  primaryCta: { label: "Let's discuss", href: '#contact' },
  secondaryCta: { label: 'Explore services', href: '#services' },
  stats: [
    { value: '13+', label: 'Clients' },
    { value: '14+', label: 'Apps' },
    { value: '20+', label: 'Websites' },
    { value: '1 lakh+', label: 'Customers served' },
  ],
}

export const servicesIntro = {
  eyebrow: 'Services',
  title: 'End-to-end',
  accent: 'software solutions',
  description: 'We design, build, launch, and maintain websites, mobile apps, and custom software.',
}

export const services = [
  {
    name: 'Website Development',
    description: 'Fast, responsive websites for marketing and SaaS.',
  },
  {
    name: 'Mobile App Development',
    description: 'Flutter apps for iOS and Android from one codebase.',
  },
  {
    name: 'Custom Software',
    description: 'Dashboards, CRMs, and internal tools built around your workflows.',
  },
  {
    name: 'API & Backend Systems',
    description: 'Secure APIs, authentication, databases, and integrations.',
  },
  {
    name: 'Deployment & DevOps',
    description: 'CI/CD, cloud hosting, monitoring, and performance tuning.',
  },
  {
    name: 'Maintenance & Scaling',
    description: 'Ongoing support, upgrades, and performance improvements.',
  },
]

export const processIntro = {
  eyebrow: 'How we work',
  title: 'From idea to',
  accent: 'launch',
  description:
    'We take your idea through design, development, testing, and launch, then support it as it grows.',
}

export const processSteps = ['Idea', 'Design', 'Development', 'Testing', 'Deployment', 'Support']

export const principles = [
  'Understand the business goal before shaping the technical solution.',
  'Design websites and applications that explain value clearly.',
  'Build software with a focus on maintainability and clean user experience.',
  'Keep improving through iteration as DevHoppers grows.',
]

export const productsIntro = {
  eyebrow: 'Products',
  title: 'What we’ve',
  accent: 'built',
  description:
    'We took our own ideas from concept to launch and reached thousands of customers. Now it’s your turn.',
}

export const products = [
  {
    name: 'Doorsy',
    summary: 'Fill out online forms, apply for government schemes, and access common cyber café services.',
    image: '/products/doorsy.png',
    href: 'https://play.google.com/store/apps/details?id=com.devhoppers.doorsy',
  },
  {
    name: 'Image Utils',
    summary: 'Compress, resize, crop, and convert images, including to PDF.',
    image: '/products/image-utils.jpg',
    href: 'https://play.google.com/store/apps/details?id=com.devhoppers.imageutils',
  },
]

const founder = { name: 'Aman Gupta', role: 'Founder & CEO', image: '/team/aman-gupta.jpg' }

export const team = [
  founder,
  { name: 'Ajaz Ahmed', role: 'Co-Founder & CMO', image: '/team/ajaz-ahmed.jpg' },
]

export const about = {
  eyebrow: 'About',
  title: 'The team',
  accent: 'behind the build',
  description:
    'We’re a remote-first team that builds software around your customers’ needs and keeps improving it after launch to help your business grow.',
  ceoMessage: {
    title: 'From the CEO’s desk',
    author: founder,
    opening: 'At DevHoppers, we start by understanding what your customers need and where you want your business to go. We',
    processLink: { label: 'design, build, and test', href: '#process' },
    closing:
      'around those needs, then keep improving the product after launch. Our goal is to give your customers a product they’ll want to return to and give your business the tools to grow many times over. If that’s what you’re aiming for, let’s build it together.',
    contactLink: { label: 'Build with us', href: '#contact' },
  },
}

type TestimonialQuote = { message: string; name: string; company: string }

export const testimonials = {
  eyebrow: 'Testimonials',
  title: 'What clients say',
  accent: 'about us',
  description: 'Feedback on what it’s like to plan, build, and launch with DevHoppers.',
  quotes: [
    {
      name: 'Rahul Sharma',
      company: 'Nexora Solutions',
      message: 'The team understood our requirements perfectly and delivered a fast, responsive website. Their attention to detail and communication throughout the project were excellent.',
    },
    {
      name: 'Priya Mehta',
      company: 'UrbanNest',
      message: 'Devhoppers turned our idea into a functional and user-friendly mobile application. The entire development process was smooth and well-organized.',
    },
    {
      name: 'Aditya Verma',
      company: 'ScaleBridge Technologies',
      message: 'We were impressed by their technical expertise and problem-solving approach. They delivered a reliable solution tailored to our business needs.',
    },
    {
      name: 'Neha Agarwal',
      company: 'BloomCart',
      message: 'From initial planning to final deployment, the team was professional, responsive, and committed to quality. We would definitely work with them again.',
    },
    {
      name: 'Rohan Kapoor',
      company: 'Vertex Digital',
      message: 'Devhoppers helped us streamline our business operations with custom software. Their ability to understand complex requirements and deliver practical solutions really stood out.',
    },
  ] satisfies TestimonialQuote[],
}

export const contact = {
  eyebrow: 'Contact',
  title: 'Bring the idea.',
  accent: "We'll bring the build.",
  description:
    'Tell us what you are planning — a website, an app, or something custom. We will reply with a clear next step.',
  formNote: 'This opens your email app with the message ready to send.',
}
