// Events shown on the Time Orrery (orrery.html), in groups the reader can switch off.
//
//   ring      the wave the group rides on, as an index into RADII (0 = Smihula)
//   date      YYYY-MM-DD; add `when` to show other text, e.g. for approximate dates
//   priority  1 = most important. When events crowd together, the higher number
//             fades first: label, then dot.
var EVENT_GROUPS = [
  { name: 'Technology', ring: 0, events: [
    { date: '1440-01-01', when: 'around 1440', priority: 1, title: 'Printing press', text: 'Gutenberg develops movable-type printing in Europe, making books cheap to copy.' },
    { date: '1769-01-05', priority: 1, title: 'Steam engine', text: 'James Watt patents the separate condenser, making steam power efficient enough to drive industry.' },
    { date: '1800-03-20', priority: 2, title: 'Battery', text: 'Alessandro Volta describes the first battery, a steady source of electric current.' },
    { date: '1844-05-24', priority: 3, title: 'Telegraph', text: 'Samuel Morse sends “What hath God wrought” from Washington to Baltimore.' },
    { date: '1876-03-10', priority: 2, title: 'Telephone', text: 'Alexander Graham Bell makes the first intelligible telephone call, to his assistant next door.' },
    { date: '1879-10-22', when: 'October 1879', priority: 3, title: 'Light bulb', text: 'Thomas Edison tests a carbon-filament bulb that lasts long enough to be practical.' },
    { date: '1886-01-29', priority: 2, title: 'Automobile', text: 'Karl Benz applies for a patent on his petrol-powered motor car.' },
    { date: '1901-12-12', priority: 3, title: 'Radio', text: 'Guglielmo Marconi reports receiving the first radio signal sent across the Atlantic.' },
    { date: '1903-12-17', priority: 1, title: 'First flight', text: 'The Wright brothers make the first controlled, powered flight, lasting 12 seconds.' },
    { date: '1932-04-14', priority: 1, title: 'Atom split', text: 'John Cockcroft and Ernest Walton split the atomic nucleus with artificially accelerated particles.' },
    { date: '1942-12-02', priority: 3, title: 'Nuclear reactor', text: 'Chicago Pile-1 reaches the first self-sustaining nuclear chain reaction.' },
    { date: '1946-02-14', when: 'February 1946', priority: 2, title: 'Computer', text: 'ENIAC, the first general-purpose electronic digital computer, is shown to the public.' },
    { date: '1947-12-16', priority: 1, title: 'Transistor', text: 'John Bardeen and Walter Brattain get the first transistor working at Bell Labs.' },
    { date: '1957-10-04', priority: 2, title: 'Sputnik', text: 'The Soviet Union launches the first artificial satellite.' },
    { date: '1958-09-12', priority: 3, title: 'Integrated circuit', text: 'Jack Kilby demonstrates a complete circuit on a single piece of semiconductor.' },
    { date: '1969-07-20', priority: 1, title: 'Moon landing', text: 'Apollo 11 lands the first people on the Moon.' },
    { date: '1969-10-29', priority: 3, title: 'ARPANET', text: 'The first message is sent over the network that grew into the internet.' },
    { date: '1971-11-15', priority: 3, title: 'Microprocessor', text: 'Intel announces the 4004, a computer processor on one commercial chip.' },
    { date: '1983-01-01', priority: 1, title: 'Internet', text: 'ARPANET switches to TCP/IP, the common language that joins networks into the internet.' },
    { date: '1991-08-06', priority: 2, title: 'World Wide Web', text: 'Tim Berners-Lee announces the World Wide Web project to the public.' },
    { date: '2003-04-14', priority: 3, title: 'Human genome', text: 'The Human Genome Project is declared complete.' },
    { date: '2007-01-09', priority: 2, title: 'iPhone', text: 'Apple introduces the iPhone, setting the pattern for the modern smartphone.' },
    { date: '2015-12-21', priority: 3, title: 'Reusable rocket', text: 'SpaceX lands an orbital rocket booster upright after launch for the first time.' },
    { date: '2022-11-30', priority: 1, title: 'ChatGPT', text: 'OpenAI releases ChatGPT, bringing conversational AI to a mass audience.' },
  ] },
];
