import instructor1Img from '../assets/instructor-1.jpg';
import instructor2Img from '../assets/instructor-2.jpg';
import instructor3Img from '../assets/instructor-3.jpg';

import hathaImg from '../assets/class-hatha.jpg';
import vinyasaImg from '../assets/class-vinyasa.jpg';
import pranayamaImg from '../assets/class-pranayama.jpg';
import meditationImg from '../assets/class-meditation.jpg';
import restorativeImg from '../assets/class-restorative.jpg';
import beginnerImg from '../assets/class-beginner.jpg';

export const CENTER_INFO = {
  name: 'Prana Sanctuary Yoga Center',
  address: '42 Lotus Courtyard Lane, Greenview District, City 560001 (Placeholder Address)',
  phoneDisplay: '+91 98000 12345 (Placeholder)',
  phoneHref: '+919800012345',
  whatsappDisplay: '+91 98000 12345 (Placeholder)',
  whatsappNumber: '919800012345',
  email: 'hello@pranasanctuary-example.org',
  hours: [
    { days: 'Monday – Friday', time: '6:00 AM – 11:30 AM & 4:30 PM – 8:30 PM' },
    { days: 'Saturday', time: '6:30 AM – 1:00 PM & 4:00 PM – 6:30 PM' },
    { days: 'Sunday', time: '7:00 AM – 10:30 AM (Morning Meditation & Gentle Flow)' },
  ],
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=77.5800%2C12.9600%2C77.6100%2C12.9850&layer=mapnik',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Yoga+Center',
  socials: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    facebook: 'https://facebook.com',
  },
};

export const INSTRUCTORS_DATA = [
  {
    id: 'ananya-sharma',
    name: 'Ananya Sharma',
    role: 'Lead Hatha & Alignment Instructor',
    photo: instructor1Img,
    intro:
      'Placeholder bio: Ananya guides foundational Hatha and therapeutic alignment sessions with quiet precision, helping students build sustainable posture and joint stability.',
    specializations: ['Classical Hatha Yoga', 'Postural Alignment', 'Beginner Foundations'],
    experience: '11 Years Teaching Experience',
    certifications: 'E-RYT 500, Diploma in Yogic Science & Anatomy',
    philosophy:
      'Yoga begins the moment you stop forcing the posture and start listening to the steadiness of your breath.',
  },
  {
    id: 'rohan-menon',
    name: 'Rohan Menon',
    role: 'Vinyasa & Pranayama Specialist',
    photo: instructor2Img,
    intro:
      'Placeholder bio: Rohan blends fluid breath-synchronized Vinyasa sequences with classical Pranayama techniques to cultivate focused energy and inner resilience.',
    specializations: ['Vinyasa Flow', 'Pranayama & Breathwork', 'Guided Meditation'],
    experience: '9 Years Teaching Experience',
    certifications: 'RYT 500, Certified Pranayama & Meditation Facilitator',
    philosophy:
      'When movement follows breath rather than haste, strength and stillness arise naturally together.',
  },
  {
    id: 'meera-kulkarni',
    name: 'Meera Kulkarni',
    role: 'Restorative Yoga & Mindfulness Teacher',
    photo: instructor3Img,
    intro:
      'Placeholder bio: Meera creates deeply supportive, unhurried restorative and meditation practices tailored for stress recovery, deep rest, and nervous system balance.',
    specializations: ['Restorative Yoga', 'Mindfulness Meditation', 'Gentle Mobility'],
    experience: '7 Years Teaching Experience',
    certifications: 'RYT 500, Restorative & Yoga Nidra Teacher Training',
    philosophy:
      'True renewal rarely comes from pushing harder; it unfolds when the body feels safe enough to soften.',
  },
];

export const YOGA_CLASSES_DATA = [
  {
    id: 'hatha-yoga',
    name: 'Hatha Yoga',
    image: hathaImg,
    description:
      'A classic, steady-paced practice focusing on foundational postures held with conscious breathing and mindful spinal alignment.',
    benefits:
      'Builds balanced muscular endurance, improves posture, enhances joint stability, and calms mental restlessness.',
    level: 'All Levels',
    duration: '60 Minutes',
  },
  {
    id: 'vinyasa-yoga',
    name: 'Vinyasa Yoga',
    image: vinyasaImg,
    description:
      'A graceful, breath-synchronized flow linking postures together in smooth sequences that cultivate warmth, rhythm, and concentration.',
    benefits:
      'Improves cardiovascular stamina, coordination, functional flexibility, and present-moment focus.',
    level: 'Intermediate & Active Beginners',
    duration: '60 Minutes',
  },
  {
    id: 'pranayama',
    name: 'Pranayama',
    image: pranayamaImg,
    description:
      'Guided yogic breathing practices including diaphragmatic awareness, Nadi Shodhana, and calming exhalation ratios.',
    benefits:
      'Supports lung capacity, balances the nervous system, lowers daily stress, and prepares the mind for stillness.',
    level: 'All Levels',
    duration: '45 Minutes',
  },
  {
    id: 'meditation',
    name: 'Meditation',
    image: meditationImg,
    description:
      'Quiet seated sessions exploring breath anchoring, body-scan awareness, and traditional mindfulness practices in a serene setting.',
    benefits:
      'Deepens emotional steadiness, reduces mental fatigue, sharpens attention, and fosters inner clarity.',
    level: 'All Levels',
    duration: '45 Minutes',
  },
  {
    id: 'restorative-yoga',
    name: 'Restorative Yoga',
    image: restorativeImg,
    description:
      'A slow, nurturing floor practice using bolsters, blankets, and blocks to hold gentle postures effortlessly for deep release.',
    benefits:
      'Encourages nervous system recovery, eases muscular tension, and supports deeper, more restful sleep.',
    level: 'All Levels (Gentle)',
    duration: '60 Minutes',
  },
  {
    id: 'beginner-yoga',
    name: 'Beginner Yoga',
    image: beginnerImg,
    description:
      'An encouraging, step-by-step introduction to basic postures, breathing fundamentals, and safe movement at a comfortable pace.',
    benefits:
      'Builds confidence on the mat, teaches safe alignment from day one, and gently wakes up stiffness.',
    level: 'Complete Beginners',
    duration: '60 Minutes',
  },
];

export const INITIAL_SAMPLE_TESTIMONIALS = [
  {
    id: 'sample-1',
    name: 'Kavya Nair',
    initials: 'KN',
    status: 'Current Student',
    rating: 5,
    review:
      'Sample review: The morning Hatha sessions helped me ease desk stiffness and establish a calm start to my day. The instructors explain every posture clearly without ever rushing.',
    isSample: true,
  },
  {
    id: 'sample-2',
    name: 'Arjun Deshmukh',
    initials: 'AD',
    status: 'Former Student',
    rating: 5,
    review:
      'Sample review: I joined Beginner Yoga feeling completely inflexible and hesitant. Within three months, I felt more balanced, slept better, and gained lasting breathing habits.',
    isSample: true,
  },
  {
    id: 'sample-3',
    name: 'Priya Subramanian',
    initials: 'PS',
    status: 'Current Student',
    rating: 5,
    review:
      'Sample review: Restorative Yoga and Pranayama here feel like a true sanctuary in the middle of a busy week. Warm, welcoming atmosphere with genuine personal attention.',
    isSample: true,
  },
  {
    id: 'sample-4',
    name: 'Siddharth Rao',
    initials: 'SR',
    status: 'Current Student',
    rating: 4,
    review:
      'Sample review: Consistent Vinyasa practice has improved both my stamina and focus. I appreciate that classes stay small and grounded in authentic yoga principles.',
    isSample: true,
  },
];
