import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DayItinerary {
  day: number;
  title: string;
  stops: { time: string; place: string }[];
}

export interface Package {
  id: number;
  name: string;
  tagline: string;
  duration: string;
  durationDays: number;
  bestFor: string;
  route: string;
  emoji: string;
  color: string;
  highlights: string[];
  price: string;
  priceNote: string;
  included: string[];
  itinerary: DayItinerary[];
  featured?: boolean;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  activeNav = signal('home');
  mobileMenuOpen = signal(false);
  selectedPackage = signal<Package | null>(null);
  activeTab = signal(0);

  packages: Package[] = [
    {
      id: 1,
      name: 'The Highland Taster',
      tagline: 'Your first taste of Scotland\'s wild beauty',
      duration: '1 Day',
      durationDays: 1,
      bestFor: 'Couples & Small Groups',
      route: 'Glencoe & Loch Lomond',
      emoji: '🏔️',
      color: '#e91e8c',
      featured: false,
      highlights: ['Loch Lomond', 'Rannoch Moor', 'Glencoe Valley', 'Three Sisters Viewpoint'],
      price: '£499',
      priceNote: 'per trip · up to 6 guests',
      included: ['Private 7-seater SUV', 'Packed snacks & water', 'Lunch reservation (Clachaig Inn)', 'Scenic stops & photo ops', 'Highland commentary'],
      itinerary: [
        {
          day: 1, title: 'Glencoe & Loch Lomond',
          stops: [
            { time: '8:00 AM', place: 'Departure with packed snacks/drinks' },
            { time: '9:30 AM', place: 'Loch Lomond Shores' },
            { time: '10:30 AM', place: 'Rannoch Moor' },
            { time: '11:30 AM', place: 'Glencoe Valley — Three Sisters Viewpoint' },
            { time: '1:00 PM', place: 'Lunch at Clachaig Inn' },
            { time: '2:30 PM', place: 'Glencoe Folk Museum (optional)' },
            { time: '3:30 PM', place: 'Buachaille Etive Mor' },
            { time: '4:30 PM', place: 'Loch Achtriochtan' },
            { time: '7:30 PM', place: 'Return to Airbnb' }
          ]
        }
      ]
    },
    {
      id: 2,
      name: 'The Highland Explorer',
      tagline: 'Two days of Highland magic & lochside bonfires',
      duration: '2 Days',
      durationDays: 2,
      bestFor: 'Couples & Friend Groups',
      route: 'Glencoe, Fort William & Ben Nevis',
      emoji: '🔥',
      color: '#d81b60',
      featured: false,
      highlights: ['Ben Nevis', 'Glenfinnan Viaduct', 'Neptune\'s Staircase', 'Lochside Bonfire with Whisky'],
      price: '£949',
      priceNote: 'per trip · up to 6 guests',
      included: ['1 night boutique hotel/lodge', 'Lochside bonfire with whisky & gin', 'All transport', '2 lunch reservations', 'Snacks, water & welcome drinks'],
      itinerary: [
        {
          day: 1, title: 'Into the Highlands',
          stops: [
            { time: '8:30 AM', place: 'Departure' },
            { time: '10:00 AM', place: 'Loch Lomond (coffee stop)' },
            { time: '11:30 AM', place: 'Glencoe Valley' },
            { time: '1:30 PM', place: 'Lunch at Crannog Seafood Restaurant, Fort William' },
            { time: '3:00 PM', place: 'Ben Nevis Visitor Centre' },
            { time: '5:00 PM', place: 'Neptune\'s Staircase (canal locks)' },
            { time: '6:30 PM', place: 'Hotel check-in' },
            { time: '8:00 PM', place: 'Lochside bonfire — whisky, gin & stargazing' }
          ]
        },
        {
          day: 2, title: 'Glenfinnan & Return',
          stops: [
            { time: '8:30 AM', place: 'Full Scottish breakfast' },
            { time: '10:00 AM', place: 'Glenfinnan Viaduct (Harry Potter bridge)' },
            { time: '11:30 AM', place: 'Glenfinnan Monument' },
            { time: '1:00 PM', place: 'Lunch at Laroch Bar & Bistro, Ballachulish' },
            { time: '2:30 PM', place: 'Ballachulish & hidden lochs' },
            { time: '4:00 PM', place: 'Scenic return through Rannoch Moor' },
            { time: '6:00 PM', place: 'Return to Airbnb' }
          ]
        }
      ]
    },
    {
      id: 3,
      name: 'The Skye & Highlands Adventure',
      tagline: 'The magical Isle of Skye awaits',
      duration: '3 Days',
      durationDays: 3,
      bestFor: 'Families & Friend Groups',
      route: 'Isle of Skye & Northwest Highlands',
      emoji: '🏝️',
      color: '#c2185b',
      featured: false,
      highlights: ['Fairy Pools', 'Old Man of Storr', 'Eilean Donan Castle', 'Loch Ness & Urquhart Castle'],
      price: '£1,399',
      priceNote: 'per trip · up to 6 guests',
      included: ['2 nights boutique hotels on Skye/mainland', 'Lochside bonfire with whisky tasting', 'Castle visits', 'Fairy Pools', 'All transport & pre-booked restaurants'],
      itinerary: [
        {
          day: 1, title: 'Into the Highlands',
          stops: [
            { time: '8:00 AM', place: 'Departure' },
            { time: '10:00 AM', place: 'Glencoe Valley' },
            { time: '12:00 PM', place: 'Lunch at Crannog Seafood, Fort William' },
            { time: '2:00 PM', place: 'Glenfinnan Viaduct' },
            { time: '4:00 PM', place: 'Kyle of Lochalsh — Eilean Donan Castle photo stop' },
            { time: '5:30 PM', place: 'Hotel check-in, Portree' },
            { time: '7:30 PM', place: 'Dinner at Café Arriba or Dulse & Brose' }
          ]
        },
        {
          day: 2, title: 'Full Isle of Skye Day',
          stops: [
            { time: '9:00 AM', place: 'Full Scottish breakfast' },
            { time: '10:00 AM', place: 'Old Man of Storr (45-min hike)' },
            { time: '12:00 PM', place: 'Kilt Rock & Mealt Falls' },
            { time: '1:00 PM', place: 'Lunch in Portree' },
            { time: '2:30 PM', place: 'Fairy Pools — magical crystal-clear pools' },
            { time: '4:30 PM', place: 'Dunvegan Castle & seal boat trips' },
            { time: '7:00 PM', place: 'Lochside bonfire with whisky tasting' }
          ]
        },
        {
          day: 3, title: 'Eilean Donan & Return',
          stops: [
            { time: '9:00 AM', place: 'Breakfast & checkout' },
            { time: '10:30 AM', place: 'Eilean Donan Castle visit' },
            { time: '12:30 PM', place: 'Loch Ness & Urquhart Castle (boat trip option)' },
            { time: '2:30 PM', place: 'Lunch at Fiddler\'s Restaurant, Drumnadrochit' },
            { time: '4:00 PM', place: 'Inverness city stop' },
            { time: '7:30 PM', place: 'Return to Airbnb' }
          ]
        }
      ]
    },
    {
      id: 4,
      name: 'The Wild Highland Experience',
      tagline: 'Skye, Torridon & ancient whisky country',
      duration: '4 Days',
      durationDays: 4,
      bestFor: 'Bucket List & Celebrations',
      route: 'Skye, Torridon & Whisky Country',
      emoji: '🥃',
      color: '#880e4f',
      featured: true,
      highlights: ['Talisker Distillery', 'Applecross Pass', 'Torridon Mountains', 'Culloden Battlefield'],
      price: '£1,849',
      priceNote: 'per trip · up to 6 guests',
      included: ['3 nights boutique hotels/lodges', 'Talisker Distillery private tour & tasting', 'Lochside bonfire', 'Applecross Pass & Torridon', 'Fairy Pools & all pre-booked restaurants'],
      itinerary: [
        {
          day: 1, title: 'Glencoe & Fort William',
          stops: [
            { time: '8:00 AM', place: 'Departure with Highland music playlist' },
            { time: '9:30 AM', place: 'Loch Lomond' },
            { time: '11:00 AM', place: 'Glencoe Valley' },
            { time: '1:00 PM', place: 'Lunch at Crannog Seafood' },
            { time: '2:30 PM', place: 'Glenfinnan Viaduct' },
            { time: '4:30 PM', place: 'Eilean Donan Castle visit' },
            { time: '6:30 PM', place: 'Hotel check-in near Skye bridge' }
          ]
        },
        {
          day: 2, title: 'Isle of Skye Full Day',
          stops: [
            { time: '9:00 AM', place: 'Full Scottish breakfast' },
            { time: '10:00 AM', place: 'Fairy Pools morning hike' },
            { time: '12:00 PM', place: 'Talisker Distillery private tour & tasting' },
            { time: '2:00 PM', place: 'Lunch in Portree' },
            { time: '3:30 PM', place: 'Old Man of Storr afternoon hike' },
            { time: '5:30 PM', place: 'Kilt Rock' },
            { time: '7:00 PM', place: 'BONFIRE NIGHT — whisky, gin, snacks & stargazing' }
          ]
        },
        {
          day: 3, title: 'Torridon & The Northwest',
          stops: [
            { time: '9:00 AM', place: 'Breakfast & checkout' },
            { time: '10:30 AM', place: 'Applecross Pass (dramatic mountain road)' },
            { time: '12:00 PM', place: 'Lunch at Applecross Inn' },
            { time: '2:00 PM', place: 'Torridon Mountains (800M year old rock)' },
            { time: '4:00 PM', place: 'Loch Torridon' },
            { time: '5:30 PM', place: 'Remote Highland lodge check-in' }
          ]
        },
        {
          day: 4, title: 'Inverness & Return',
          stops: [
            { time: '9:00 AM', place: 'Breakfast & checkout' },
            { time: '10:30 AM', place: 'Loch Ness & Urquhart Castle, boat trip option' },
            { time: '12:00 PM', place: 'Lunch at Fiddler\'s Restaurant' },
            { time: '1:30 PM', place: 'Inverness city walk' },
            { time: '3:00 PM', place: 'Culloden Battlefield' },
            { time: '7:00 PM', place: 'Return to Airbnb' }
          ]
        }
      ]
    },
    {
      id: 5,
      name: 'The NC500 Taster',
      tagline: 'Scotland\'s greatest road trip, privately curated',
      duration: '5 Days',
      durationDays: 5,
      bestFor: 'Serious Adventurers & Milestone Trips',
      route: 'North, Skye & Whisky Speyside Loop',
      emoji: '🗺️',
      color: '#560027',
      featured: false,
      highlights: ['John O\'Groats', 'Dunrobin Castle', 'Whaligoe Steps', 'Glenfiddich or Macallan Distillery'],
      price: '£2,299',
      priceNote: 'per trip · up to 6 guests',
      included: ['4 nights hotels', 'Two distillery visits (Talisker + Glenfiddich/Macallan)', 'Lochside bonfire', 'John O\'Groats, Dunrobin Castle, Applecross, Torridon', 'Full Skye day & all pre-arranged meals'],
      itinerary: [
        { day: 1, title: 'Glencoe & Fort William', stops: [{ time: 'Days 1–3', place: 'Same highlights as Wild Highland Experience (Package 4)' }] },
        { day: 4, title: 'North Coast & Castles',
          stops: [
            { time: '9:00 AM', place: 'Breakfast & checkout' },
            { time: '10:30 AM', place: 'Dunrobin Castle — Scotland\'s largest' },
            { time: '12:30 PM', place: 'Lunch in Golspie Village' },
            { time: '2:00 PM', place: 'Whaligoe Steps (358 ancient steps)' },
            { time: '3:30 PM', place: 'John O\'Groats — iconic northernmost point' },
            { time: '5:00 PM', place: 'Duncansby Head — sea stacks & puffins' },
            { time: '6:30 PM', place: 'Hotel check-in, Wick or Thurso' }
          ]
        },
        { day: 5, title: 'Speyside Whisky & Return',
          stops: [
            { time: '9:00 AM', place: 'Breakfast & checkout' },
            { time: '10:30 AM', place: 'Loch Ness quick stop' },
            { time: '11:30 AM', place: 'Drive through Speyside' },
            { time: '12:30 PM', place: 'Glenfiddich or Macallan Distillery (private tour & tasting)' },
            { time: '2:30 PM', place: 'Lunch in Dufftown' },
            { time: '4:00 PM', place: 'Cairngorms National Park scenic drive' },
            { time: '8:00 PM', place: 'Return to Airbnb' }
          ]
        }
      ]
    },
    {
      id: 6,
      name: 'The Ultimate Scotland Experience',
      tagline: 'The complete once-in-a-lifetime journey',
      duration: '6 Days',
      durationDays: 6,
      bestFor: 'Once-in-a-Lifetime Groups',
      route: 'Full Scotland — Highlands, Islands & Whisky',
      emoji: '👑',
      color: '#1a0a12',
      featured: false,
      highlights: ['Highland Games Experience', 'Edradour Distillery', 'Loch Tummel Queen\'s View', 'Farewell Celebration Dinner'],
      price: '£2,749',
      priceNote: 'per trip · up to 6 guests',
      included: ['Everything from NC500 Taster', 'Highland Games (axe throwing, caber, archery)', 'Farewell celebration dinner', 'Edradour + Dewar\'s distillery visits', 'Loch Tummel Queen\'s View', '5 nights accommodation'],
      itinerary: [
        { day: 1, title: 'Days 1–5', stops: [{ time: 'Days 1–5', place: 'Same as NC500 Taster (Package 5) — the full north loop' }] },
        { day: 6, title: 'Highland Games & Send-Off',
          stops: [
            { time: '9:00 AM', place: 'Final hotel breakfast' },
            { time: '10:30 AM', place: 'Highland Games — axe throwing, caber toss, archery, tug of war' },
            { time: '12:30 PM', place: 'Lunch at Moulin Hotel' },
            { time: '2:00 PM', place: 'Edradour Distillery — Scotland\'s smallest' },
            { time: '3:30 PM', place: 'Loch Tummel Queen\'s View (panoramic)' },
            { time: '4:30 PM', place: 'Aberfeldy — Highland town walk & Dewar\'s Whisky' },
            { time: '6:00 PM', place: 'Farewell celebration dinner at Highland restaurant' },
            { time: '8:30 PM', place: 'Return to Airbnb' }
          ]
        }
      ]
    }
  ];

  features = [
    { icon: '🚙', title: 'Private 7-Seater SUV', desc: 'Comfortable, fully-private transport. No strangers, no shared minibuses.' },
    { icon: '🗺️', title: 'Expert Route Planning', desc: 'Every route perfected for scenery, timing and hidden gems locals know.' },
    { icon: '🏨', title: 'Curated Accommodation', desc: 'Pre-booked boutique hotels and Highland lodges on multi-day tours.' },
    { icon: '🍽️', title: 'Restaurant Bookings', desc: 'The best spots reserved in advance — no queuing, just great food.' },
    { icon: '🥃', title: 'Whisky Experiences', desc: 'Private distillery tours and tastings at Scotland\'s iconic distilleries.' },
    { icon: '🔥', title: 'Lochside Bonfires', desc: 'An unforgettable evening by the loch with Scottish whisky under the stars.' },
    { icon: '📸', title: 'Photography Stops', desc: 'We know every perfect viewpoint and golden-hour spot in the Highlands.' },
    { icon: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', title: 'Local Highland Knowledge', desc: 'History, folklore and insider stories that no guidebook will tell you.' }
  ];

  testimonials = [
    { name: 'Sarah & Tom', origin: 'London, UK', text: 'Absolutely incredible. We\'d been to Scotland before but this was a completely different experience — so personal, so relaxed. The bonfire by the loch was magical.', rating: 5, package: 'Highland Explorer' },
    { name: 'The Anderson Family', origin: 'Edinburgh, UK', text: 'Best holiday we\'ve ever taken as a family. The kids are still talking about the Fairy Pools. Worth every penny.', rating: 5, package: 'Skye Adventure' },
    { name: 'Marcus & Friends', origin: 'Berlin, Germany', text: 'We had no idea Scotland was this beautiful. The Talisker tasting after Applecross Pass was the highlight of the trip. Unforgettable.', rating: 5, package: 'Wild Highland Experience' }
  ];

  stats = [
    { value: '6', label: 'Tour Packages' },
    { value: '6', label: 'Max Guests (Private)' },
    { value: '100%', label: 'Private — No Sharing' },
    { value: '£10k+', label: 'Monthly Revenue Potential' }
  ];

  openPackage(pkg: Package) {
    this.selectedPackage.set(pkg);
    this.activeTab.set(0);
    document.body.style.overflow = 'hidden';
  }

  closePackage() {
    this.selectedPackage.set(null);
    document.body.style.overflow = '';
  }

  scrollTo(id: string) {
    this.activeNav.set(id);
    this.mobileMenuOpen.set(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  toggleMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  getStars(n: number): number[] {
    return Array(n).fill(0);
  }
}
