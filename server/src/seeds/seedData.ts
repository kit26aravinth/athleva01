import 'dotenv/config';
import { connectDB } from '../config/db';
import { Sport, Event, Leaderboard, GovernmentScheme, College } from '../models/Ecosystem';

async function seed() {
  await connectDB();

  await Sport.deleteMany({});
  await Sport.insertMany([
    {
      name: 'Cricket',
      slug: 'cricket',
      categories: ['outdoor'],
      imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80',
      description: 'Bat-and-ball team sport played between two sides of eleven players.',
      playersCount: '11 vs 11',
      difficultyLevel: 'intermediate',
      hasInteractivePractice: false,
    },
    {
      name: 'Football',
      slug: 'football',
      categories: ['outdoor'],
      imageUrl: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80',
      description: 'Global team sport emphasizing endurance, agility, and tactical teamwork.',
      playersCount: '11 vs 11',
      difficultyLevel: 'intermediate',
      hasInteractivePractice: false,
    },
    {
      name: 'Chess',
      slug: 'chess',
      categories: ['indoor', 'esports'],
      imageUrl: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=800&q=80',
      description: 'Classic strategic board sport testing calculation, tactics, and endgame precision.',
      playersCount: '1 vs 1',
      difficultyLevel: 'beginner',
      hasInteractivePractice: true,
      practiceRoute: '/practice',
    },
    {
      name: 'Carrom',
      slug: 'carrom',
      categories: ['indoor'],
      imageUrl: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=800&q=80',
      description: 'Precision tabletop strike-and-pocket indoor sport popular across India.',
      playersCount: '2 or 4',
      difficultyLevel: 'beginner',
      hasInteractivePractice: true,
      practiceRoute: '/practice',
    },
    {
      name: 'Badminton',
      slug: 'badminton',
      categories: ['indoor', 'outdoor'],
      imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80',
      description: 'High-speed racquet sport demanding reflexes, footwork, and smash control.',
      playersCount: '1 vs 1 / 2 vs 2',
      difficultyLevel: 'beginner',
      hasInteractivePractice: false,
    },
    {
      name: 'Athletics',
      slug: 'athletics',
      categories: ['outdoor'],
      imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
      description: 'Track and field disciplines including sprints, relays, hurdles, and jumps.',
      playersCount: 'Individual / Relay',
      difficultyLevel: 'advanced',
      hasInteractivePractice: false,
    },
  ]);

  await Event.deleteMany({});
  await Event.insertMany([
    {
      title: 'Tamil Nadu Inter-Collegiate Cricket Trophy 2027',
      sportSlug: 'cricket',
      description: 'Official state-level T20 collegiate tournament with verified scoring.',
      venueName: 'Nehru Stadium Ground',
      district: 'Coimbatore',
      eventDate: new Date('2027-02-15'),
      registrationDeadline: new Date('2027-02-05'),
      level: 'state',
      maxParticipants: 250,
      registeredCount: 142,
      status: 'published',
    },
    {
      title: 'ATHLEVA Open Rapid Chess Championship',
      sportSlug: 'chess',
      description: 'FIDE-rules 15+10 rapid tournament for school and college players.',
      venueName: 'CODISSIA Hall B',
      district: 'Coimbatore',
      eventDate: new Date('2027-01-28'),
      registrationDeadline: new Date('2027-01-22'),
      level: 'district',
      maxParticipants: 180,
      registeredCount: 96,
      status: 'published',
    },
  ]);

  await Leaderboard.deleteMany({});
  await Leaderboard.insertMany([
    {
      studentName: 'Arjun Karthik',
      sportSlug: 'cricket',
      institution: 'KIT - Kalaignar Karunanidhi Institute of Technology',
      district: 'Coimbatore',
      verifiedPoints: 420,
      goldMedals: 2,
      silverMedals: 1,
      bronzeMedals: 0,
    },
    {
      studentName: 'Divya Bharathi',
      sportSlug: 'chess',
      institution: 'PSG College of Technology',
      district: 'Coimbatore',
      verifiedPoints: 510,
      goldMedals: 3,
      silverMedals: 1,
      bronzeMedals: 1,
    },
  ]);

  await GovernmentScheme.deleteMany({});
  await GovernmentScheme.insertMany([
    {
      name: 'Khelo India Scheme (Phase 3.0)',
      department: 'Ministry of Youth Affairs & Sports (MYAS) / SAI',
      level: 'national',
      description: 'Grassroots talent identification, training at Khelo India Centres, and athlete support.',
      benefits: 'Structured training, sports science support, and scholarship pathway.',
      availabilityStatus: 'verification_required',
      officialRegistrationUrl: 'https://www.kheloindia.gov.in/about/khelo-india-scheme',
      lastVerifiedAt: new Date(),
    },
    {
      name: 'Champions Development Scheme (CDS)',
      department: 'Sports Development Authority of Tamil Nadu (SDAT)',
      level: 'state',
      state: 'Tamil Nadu',
      description: 'Support for national-level gold medal winners below 25 years of age from Tamil Nadu.',
      benefits: 'Up to ₹4.00 lakh per annum for kits, equipment, and competition exposure.',
      availabilityStatus: 'verification_required',
      officialRegistrationUrl: 'https://schemes.sdatservices.tn.gov.in/',
      lastVerifiedAt: new Date(),
    },
    {
      name: 'Mission International Medals Scheme (MIMS)',
      department: 'Sports Development Authority of Tamil Nadu (SDAT)',
      level: 'state',
      state: 'Tamil Nadu',
      description: 'Financial support for international-bound Tamil Nadu athletes.',
      benefits: 'Up to ₹12.00 lakh per annum for foreign training, kits, and tournaments.',
      availabilityStatus: 'verification_required',
      officialRegistrationUrl: 'https://schemes.sdatservices.tn.gov.in/',
      lastVerifiedAt: new Date(),
    },
  ]);

  await College.deleteMany({});
  await College.insertMany([
    {
      counsellingCode: '2750',
      collegeName: 'KIT - Kalaignar Karunanidhi Institute of Technology',
      district: 'Coimbatore',
      universityAffiliation: 'Anna University',
      sourceUrl: 'https://www.tneaonline.org/',
    },
    {
      counsellingCode: '2006',
      collegeName: 'PSG College of Technology',
      district: 'Coimbatore',
      universityAffiliation: 'Anna University',
      sourceUrl: 'https://www.tneaonline.org/',
    },
    {
      counsellingCode: '1',
      collegeName: 'University Departments of Anna University Chennai - CEG Campus',
      district: 'Chennai',
      universityAffiliation: 'Anna University',
      sourceUrl: 'https://www.tneaonline.org/',
    },
  ]);

  console.log('[ATHLEVA SEED] Initial data seeded successfully.');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
