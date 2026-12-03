export interface WeddingEvent {
  id: string;
  title: string;
  date: string;
  venue: string;
  time: string;
}

export interface VenueLocation {
  id: string;
  buttonLabel: string;
  venueName: string;
  address: string;
  nearbyLabel: string;
  lat: number;
  lng: number;
}

export const ASSETS = {
  ganesha: '/assets/aistudio/5FVM3OmFePuLZFoKyYpESSXgaE_104721d6.webp',
  sky: '/assets/aistudio/ELVgHUKqtqAl9gf1nwbYhSeTg_f69b92b5.webp',
  sun: '/assets/aistudio/CAJYZSTyHrLw4D8Gxv3UGjFaMg_53dc1e2c.webp',
  mountain: '/assets/aistudio/HqjJi7nGgVS7OCvQQhSxu4ZHtp8_bb0859b9.webp',
  clouds: '/assets/aistudio/qTlCAkdnbuZVEx4RAWSlgsGHX0_379b2080.webp',
  bellFrame: '/assets/aistudio/Y6Fdke7ERBoQcnHXW1RLN1E_749b8bfb.webp',
  bellChain: '/assets/aistudio/IbytQqqRrapGMzTHP2x8mqvSDgA_0f31d659.webp',
  bellFlower: '/assets/aistudio/9mGbdQrz7F3caMjWkMSJDVKxYg_1262b04f.webp',
  temple: '/assets/aistudio/VAPiNRpZS70jx7TG6S1mnc6YM_8f5e9c49.webp',
  flagRod: '/assets/aistudio/plRMuObVZgXFVWzrOuY2xNVRHHs_71cde610.webp',
  timelineArch: '/assets/aistudio/RERsf0FzAyHP3XzTjLuKTTrvtU8_ed96490b.webp',
  peacockGarden: '/assets/aistudio/6TXoawcenoOWcnQlzINrKDWObE_a4788b5f.webp',
  eventCardFrame: '/assets/aistudio/TUkRvFIUDwblbb4eewkBlJzZwJw_4c6f2ddf.png',
  ornamentLeftTop: '/assets/aistudio/dU6QWYOyKfqMfHH3mCT84Z3dAJE_b2484250.webp',
  ornamentLeftMid: '/assets/aistudio/lsI4FJ0BeiT9e8FhL5WYmPRlnyY_1ad3fd47.webp',
  ornamentRight: '/assets/aistudio/gt4WrIeOxcZz1kQLQ9ovWBkpc_46d897aa.webp',
  centerLotusOrnament: '/assets/aistudio/ciPCtoLf1PEnCNBnsx6boOBPU_8d336f06.webp',
  lotusDivider: '/assets/aistudio/pyLtbhSLIRf4NHAy72amY2aW58_7d53c6ca.webp',
  mandapBg: '/assets/aistudio/CXndWLPXOgg6uXLmUF900AC6VA_0ba6f9ce.webp',
  storyFrame: '/assets/aistudio/nGPy0RPGbGwAd8w8op4XKveKWM_733b993f.webp',
  marqueeMask: '/assets/aistudio/RNlpugn7P3pGC6PCD02o3SRlvMk_c238ece4.webp',
  carouselPhotos: [
    '/assets/aistudio/Bqgd6mCInGuKi2DkoylipkjZttQ_5bc6082f.webp',
    '/assets/aistudio/xx4y0hmowXnxGqMdaJGre6xiLNM_e927ce4d.webp',
    '/assets/aistudio/vMtYMMpb3RXorGzKKQ7HrjYVc_7dcbd141.webp',
    '/assets/aistudio/sjHDfRZ61KmVp6cmbH6fTVWk8wQ_740b9d7c.webp',
    '/assets/aistudio/X2k4WiGTIyjwCt0kYjvNFw6Ew_bca2f109.webp',
  ],
  couplePortrait: '/assets/aistudio/cuJqbfW35i2RRVw2Q3Vaix9WO8I_452533a5.webp',
  coupleArchFrame: '/assets/aistudio/are7oBx1tbG76Oy5UqSq8sFoJ4_4687d963.png',
  rsvpDivider: '/assets/aistudio/7Jr9KCHDFL5pwPFZFeisN44Yzi4_7f9ef64c.webp',
  elephantBackdrop: '/assets/aistudio/A8wZo3T1skxgl2PmEFeRcc5ujY_8d617689.webp',
  countdownDivider: '/assets/aistudio/T7c0PLf2sfUhiq0SlGf4frlVQMA_3fcdaaa4.webp',
  mapTiles: {
    '11512_7299': '/assets/aistudio/7299_1__0752bdaa.png',
    '11513_7299': '/assets/aistudio/7299_15639c6b.png',
    '11514_7299': '/assets/aistudio/7299_2__7ee7e266.png',
    '11512_7300': '/assets/aistudio/7300_1__c4ee9e3b.png',
    '11513_7300': '/assets/aistudio/7300_3084990f.png',
    '11514_7300': '/assets/aistudio/7300_2__7947d188.png',
    '11512_7301': '/assets/aistudio/7301_1__22265fee.png',
    '11513_7301': '/assets/aistudio/7301_cc959485.png',
    '11514_7301': '/assets/aistudio/7301_2__7f58c6d7.png',
  } as Record<string, string>,
  musicTrackUrl: 'https://framerusercontent.com/assets/oMOKiqtpEnuUGW2bff5S6TOZxk.mp3',
};

export const INVITATION_COPY = {
  groom: 'Sudipta',
  joining: 'weds',
  bride: 'Punyashree',
  ganeshaInvocation: '॥ श्री गणेशाय नमः ॥',
  ganeshaShlokaLine1: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।',
  ganeshaShlokaLine2: 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
  heavenlyHeading: 'With The Heavenly Blessings From',
  heavenlyNamesLine1: 'Late Shri. Rajmani Pathak & Smt. Ambika Pathak',
  heavenlyNamesLine2: 'S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak',
  inviteLead: 'With immense joy and happiness,',
  inviteBody:
    'the Pathak Family invites you and your family to celebrate the wedding of their beloved son',
  groomParents:
    'G/S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak\nS/o. Shri. Rajmani Pathak & Smt. Ambika Pathak',
  brideParentsLine1: 'G/S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak',
  brideParentsLine2: 'S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak',
  storyQuote:
    "Our hearts are full and our smiles wide, we can hardly believe our dreamy eyed teen selves made it here! We’re ready to make memories that last a lifetime, and they’ll be incomplete without you by our side. Come celebrate our love, share our joy, eat . till you can’t move and help us make this day a beautiful, laughter-filled blur we’ll never forget!",
};

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'ring-ceremony',
    title: 'Ring Ceremony',
    date: '29th Aug 2026, Friday',
    venue: 'Pune, Maharashtra',
    time: '6 Pm Onwards',
  },
  {
    id: 'haldi-mehendi',
    title: 'Haldi & Mehendi',
    date: '29th Aug 2026, Friday',
    venue: 'Pune, Maharashtra',
    time: '6 Pm Onwards',
  },
  {
    id: 'mayra',
    title: 'Mayra',
    date: '29th Aug 2026, Friday',
    venue: 'Pune, Maharashtra',
    time: '6 Pm Onwards',
  },
  {
    id: 'sangeet-night',
    title: 'Sangeet Night',
    date: '29th Aug 2026, Friday',
    venue: 'Pune, Maharashtra',
    time: '6 Pm Onwards',
  },
  {
    id: 'wedding',
    title: 'Wedding',
    date: '29th Aug 2026, Friday',
    venue: 'Pune, Maharashtra',
    time: '6 Pm Onwards',
  },
  {
    id: 'reception',
    title: 'Reception',
    date: '29th Aug 2026, Friday',
    venue: 'Pune, Maharashtra',
    time: '6 Pm Onwards',
  },
];

export const VENUE_LOCATIONS: VenueLocation[] = [
  {
    id: 'loc-1',
    buttonLabel: 'Location 1',
    venueName: 'Venue Name',
    address: 'M10 geomatrix silver crest kamote 9819200906',
    nearbyLabel: 'Nearby Location',
    lat: 19.2183,
    lng: 72.9781,
  },
  {
    id: 'loc-2',
    buttonLabel: 'Location 2',
    venueName: 'Haldi & Sangeet Courtyard',
    address: 'Silver Crest Pavilion, Sector 10, Kamothe, 9819200906',
    nearbyLabel: 'Brahmand Nagar',
    lat: 19.2255,
    lng: 72.9718,
  },
  {
    id: 'loc-3',
    buttonLabel: 'Location 3',
    venueName: 'Wedding Mandap Hall',
    address: 'Shree Ram Lawn, M10 Geomatrix Complex, 9819200906',
    nearbyLabel: 'Vasant Vihar',
    lat: 19.2122,
    lng: 72.9685,
  },
  {
    id: 'loc-4',
    buttonLabel: 'Location 4',
    venueName: 'Grand Reception Banquet',
    address: 'Royal Heritage Terrace, M10 Silver Crest, 9819200906',
    nearbyLabel: 'Saket Flyover',
    lat: 19.2082,
    lng: 72.9825,
  },
];

export const WHATSAPP_NUMBER = '919819200906';

// Target date ~191 days ahead so the 3-digit countdown displays live ticking seconds
export const COUNTDOWN_TARGET_ISO = '2027-06-13T18:00:00+05:30';
