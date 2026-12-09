export const company: { name: string; email: string | null } = {
  name: 'DevHoppers',
  email: null,
}

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const services = [
  { name: 'Mobile apps', description: 'Put a repeat task within reach on a phone. Give customers a focused place to book, check an update, or manage an account.', symbol: '◫' },
  { name: 'Websites', description: 'Explain what you offer and give visitors a clear next step, whether they need to compare services, find information, or make an inquiry.', symbol: '▤' },
  { name: 'Custom software', description: 'Replace scattered spreadsheets and manual handoffs with a tool shaped around your team’s approvals, records, and everyday work.', symbol: '〈〉' },
  { name: 'Digital products', description: 'Turn an idea into a first usable version. Focus on the most important user journey so there’s something concrete to try and improve.', symbol: '◈' },
]

export const projects = [
  { service: 'Mobile app', name: 'Appointment booking', problem: 'Customers have to call to find an available time.', solution: 'A mobile flow to browse open slots, book a visit, and view the reservation.' },
  { service: 'Custom software', name: 'Approval workspace', problem: 'Requests and decisions are scattered across inboxes.', solution: 'A shared workspace to submit requests, assign reviewers, and see what’s waiting on whom.' },
  { service: 'Website', name: 'Service discovery', problem: 'Prospects aren’t sure which service matches their needs.', solution: 'A website that explains each offering and leads visitors to a relevant inquiry.' },
]

type Testimonial = {
  quote: string
  attribution: string
}

// Add only approved quotes and attribution.
export const testimonials: readonly Testimonial[] = []
