import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '../src/config/db.js';
import User from '../src/models/User.js';
import Destination from '../src/models/Destination.js';
import Package from '../src/models/Package.js';

await connectDB();

try {
  // Create or update the three demo accounts.
  // Other registered users are not modified.
  const passwordHash = await bcrypt.hash('TravelDemo123!', 12);

  const accounts = [
    {
      name: 'WanderWise Admin',
      email: 'admin@wanderwise.demo',
      role: 'admin'
    },
    {
      name: 'Demo Travel Partner',
      email: 'provider@wanderwise.demo',
      role: 'provider'
    },
    {
      name: 'Demo Traveller',
      email: 'traveller@wanderwise.demo',
      role: 'traveller'
    }
  ];

  const users = {};

  for (const account of accounts) {
    users[account.role] = await User.findOneAndUpdate(
      { email: account.email },
      { ...account, passwordHash },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true
      }
    );
  }

  // Original destinations plus 20 additional destinations.
  const data = [
    {
      name: 'Jaipur',
      country: 'India',
      category: 'Culture',
      bestSeason: 'October–March',
      description: 'Explore pink-hued streets, grand forts, colourful bazaars and authentic Rajasthani food.',
      image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Amber Fort', 'Hawa Mahal', 'Old City bazaars']
    },
    {
      name: 'Goa',
      country: 'India',
      category: 'Beach',
      bestSeason: 'November–February',
      description: 'Enjoy sandy beaches, Portuguese-era streets, coastal villages and sunset cafés.',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Beach sunsets', 'Old Goa', 'Coastal cafés']
    },
    {
      name: 'Manali',
      country: 'India',
      category: 'Adventure',
      bestSeason: 'March–June',
      description: 'Discover Himalayan scenery, pine forests, riverside walks and mountain adventures.',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Solang Valley', 'Old Manali', 'Mountain viewpoints']
    },
    {
      name: 'Udaipur',
      country: 'India',
      category: 'Culture',
      bestSeason: 'September–March',
      description: 'Explore lakeside palaces, historic lanes and beautiful sunset boat rides.',
      image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Lake Pichola', 'City Palace', 'Bagore Ki Haveli']
    },
    {
      name: 'Rishikesh',
      country: 'India',
      category: 'Nature',
      bestSeason: 'September–April',
      description: 'Experience riverfront ghats, yoga retreats, forest trails and outdoor adventures.',
      image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Ganga Aarti', 'Suspension bridges', 'Riverside cafés']
    },
    {
      name: 'Kerala',
      country: 'India',
      category: 'Nature',
      bestSeason: 'October–March',
      description: 'Discover tropical backwaters, green hills, tea gardens and peaceful landscapes.',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Backwaters', 'Munnar tea gardens', 'Coastal villages']
    },

    // 20 NEW DESTINATIONS

    {
      name: 'Kashmir',
      country: 'India',
      category: 'Nature',
      bestSeason: 'March–October',
      description: 'Enjoy mountain valleys, peaceful lakes, gardens and spectacular Himalayan scenery.',
      image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Dal Lake', 'Gulmarg', 'Mughal gardens']
    },
    {
      name: 'Jaisalmer',
      country: 'India',
      category: 'Culture',
      bestSeason: 'October–March',
      description: 'Explore golden sandstone architecture, desert dunes and traditional Rajasthani culture.',
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Jaisalmer Fort', 'Sam Sand Dunes', 'Desert sunset']
    },
    {
      name: 'Munnar',
      country: 'India',
      category: 'Nature',
      bestSeason: 'September–March',
      description: 'Escape into rolling tea plantations, misty hills and quiet mountain viewpoints.',
      image: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Tea gardens', 'Eravikulam National Park', 'Hill viewpoints']
    },
    {
      name: 'Ooty',
      country: 'India',
      category: 'Nature',
      bestSeason: 'October–June',
      description: 'Experience a refreshing hill-station getaway with gardens, lakes and scenic train journeys.',
      image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Botanical Garden', 'Ooty Lake', 'Nilgiri Mountain Railway']
    },
    {
      name: 'Darjeeling',
      country: 'India',
      category: 'Nature',
      bestSeason: 'March–May, October–November',
      description: 'Admire tea-covered slopes, mountain sunrises and charming Himalayan railway routes.',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Tiger Hill', 'Tea estates', 'Toy train']
    },
    {
      name: 'Shillong',
      country: 'India',
      category: 'Nature',
      bestSeason: 'October–April',
      description: 'Discover green hills, waterfalls, lakes and the distinctive culture of Meghalaya.',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Umiam Lake', 'Elephant Falls', 'Local markets']
    },
    {
      name: 'Hampi',
      country: 'India',
      category: 'Culture',
      bestSeason: 'October–February',
      description: 'Walk among ancient temple ruins, giant boulders and remarkable Vijayanagara architecture.',
      image: 'https://images.unsplash.com/photo-1600100397608-f010e7f1c6b0?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Virupaksha Temple', 'Stone Chariot', 'Historic ruins']
    },
    {
      name: 'Varanasi',
      country: 'India',
      category: 'Culture',
      bestSeason: 'October–March',
      description: 'Experience historic riverfront ghats, sunrise boat rides and the cultural heart of the city.',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Dashashwamedh Ghat', 'Sunrise boat ride', 'Old City lanes']
    },
    {
      name: 'Andaman Islands',
      country: 'India',
      category: 'Beach',
      bestSeason: 'October–May',
      description: 'Explore turquoise waters, tropical islands, coral reefs and beautiful sandy beaches.',
      image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Havelock Island', 'Radhanagar Beach', 'Snorkelling']
    },
    {
      name: 'Pondicherry',
      country: 'India',
      category: 'Beach',
      bestSeason: 'October–March',
      description: 'Enjoy colourful French Quarter streets, seaside cafés, heritage buildings and coastal walks.',
      image: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=80',
      highlights: ['French Quarter', 'Promenade Beach', 'Café culture']
    },
    {
      name: 'Coorg',
      country: 'India',
      category: 'Nature',
      bestSeason: 'October–March',
      description: 'Relax among coffee plantations, forest trails, waterfalls and misty Western Ghats hills.',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Coffee estates', 'Abbey Falls', 'Forest walks']
    },
    {
      name: 'Agra',
      country: 'India',
      category: 'Culture',
      bestSeason: 'October–March',
      description: 'Discover Mughal heritage, marble craftsmanship and one of the world’s most celebrated monuments.',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Taj Mahal', 'Agra Fort', 'Mehtab Bagh']
    },
    {
      name: 'Delhi',
      country: 'India',
      category: 'City',
      bestSeason: 'October–March',
      description: 'Explore historic monuments, lively markets, diverse street food and modern city life.',
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Red Fort', 'India Gate', 'Old Delhi food']
    },
    {
      name: 'Mumbai',
      country: 'India',
      category: 'City',
      bestSeason: 'November–February',
      description: 'Discover a vibrant coastal metropolis filled with historic landmarks, art and local cuisine.',
      image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Gateway of India', 'Marine Drive', 'Colaba']
    },
    {
      name: 'Amritsar',
      country: 'India',
      category: 'Culture',
      bestSeason: 'October–March',
      description: 'Experience Punjabi hospitality, historic landmarks and the remarkable Golden Temple.',
      image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Golden Temple', 'Jallianwala Bagh', 'Punjabi food']
    },
    {
      name: 'Leh-Ladakh',
      country: 'India',
      category: 'Adventure',
      bestSeason: 'May–September',
      description: 'Journey through dramatic high-altitude landscapes, mountain passes and peaceful monasteries.',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Pangong Lake', 'Nubra Valley', 'Mountain passes']
    },
    {
      name: 'Shimla',
      country: 'India',
      category: 'Nature',
      bestSeason: 'March–June, December–February',
      description: 'Enjoy colonial-era architecture, pine-covered hills, mountain views and relaxed walks.',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Mall Road', 'The Ridge', 'Kufri']
    },
    {
      name: 'Mussoorie',
      country: 'India',
      category: 'Nature',
      bestSeason: 'March–June, September–November',
      description: 'Unwind in a charming Himalayan hill station with forest paths and sweeping valley views.',
      image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Gun Hill', 'Kempty Falls', 'Camel’s Back Road']
    },
    {
      name: 'Hyderabad',
      country: 'India',
      category: 'City',
      bestSeason: 'October–February',
      description: 'Explore grand historic architecture, colourful bazaars, lakes and famous local cuisine.',
      image: 'https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Charminar', 'Golconda Fort', 'Hyderabadi biryani']
    },
    {
      name: 'Kaziranga',
      country: 'India',
      category: 'Nature',
      bestSeason: 'November–April',
      description: 'Discover grassland landscapes and wildlife habitats in Assam’s celebrated national park.',
      image: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Wildlife safari', 'Grasslands', 'Assamese culture']
    }
  ];

  // Insert or update destinations without deleting existing records.
  const destinations = [];

  for (const destination of data) {
    const saved = await Destination.findOneAndUpdate(
      {
        name: destination.name,
        country: destination.country
      },
      destination,
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true
      }
    );

    destinations.push(saved);
  }

  // Original packages plus 20 new packages.
  const packageData = [
    {
      title: 'Royal Jaipur Highlights',
      destination: 'Jaipur',
      price: 4999,
      durationDays: 3,
      capacity: 12,
      description: 'A guided introduction to Jaipur’s forts, palaces and local food.',
      inclusions: ['Local guide', 'Two nights stay', 'Breakfast']
    },
    {
      title: 'Goa Coastal Getaway',
      destination: 'Goa',
      price: 6999,
      durationDays: 4,
      capacity: 15,
      description: 'Beach time, heritage streets and a relaxed coastal itinerary.',
      inclusions: ['Three nights stay', 'Breakfast', 'Heritage walk']
    },
    {
      title: 'Manali Mountain Escape',
      destination: 'Manali',
      price: 8999,
      durationDays: 4,
      capacity: 10,
      description: 'Mountain viewpoints, village walks and an optional adventure day.',
      inclusions: ['Three nights stay', 'Breakfast', 'Local transfers']
    },
    {
      title: 'Udaipur Lakeside Weekend',
      destination: 'Udaipur',
      price: 5999,
      durationDays: 3,
      capacity: 10,
      description: 'Palaces, lake views and a guided old-city walk.',
      inclusions: ['Two nights stay', 'Breakfast', 'City walk']
    },
    {
      title: 'Rishikesh Nature Retreat',
      destination: 'Rishikesh',
      price: 4499,
      durationDays: 3,
      capacity: 12,
      description: 'A riverside escape with guided local experiences.',
      inclusions: ['Two nights stay', 'Yoga session', 'Breakfast']
    },
    {
      title: 'Kerala Backwater Journey',
      destination: 'Kerala',
      price: 10999,
      durationDays: 5,
      capacity: 8,
      description: 'A scenic journey through backwaters, green hills and local culture.',
      inclusions: ['Four nights stay', 'Breakfast', 'Backwater cruise']
    },

    // 20 NEW TRAVEL PACKAGES

    {
      title: 'Kashmir Valley Discovery',
      destination: 'Kashmir',
      price: 14999,
      durationDays: 5,
      capacity: 10,
      description: 'Explore scenic valleys, gardens and lakes surrounded by Himalayan peaks.',
      inclusions: ['Four nights stay', 'Breakfast', 'Sightseeing']
    },
    {
      title: 'Jaisalmer Desert Adventure',
      destination: 'Jaisalmer',
      price: 7999,
      durationDays: 3,
      capacity: 12,
      description: 'Discover golden forts, desert landscapes and traditional Rajasthani culture.',
      inclusions: ['Two nights stay', 'Desert excursion', 'Breakfast']
    },
    {
      title: 'Munnar Tea Garden Escape',
      destination: 'Munnar',
      price: 6999,
      durationDays: 3,
      capacity: 10,
      description: 'Spend time among tea plantations, misty hills and beautiful viewpoints.',
      inclusions: ['Two nights stay', 'Breakfast', 'Tea garden visit']
    },
    {
      title: 'Ooty Hill Station Holiday',
      destination: 'Ooty',
      price: 7499,
      durationDays: 3,
      capacity: 10,
      description: 'Enjoy botanical gardens, mountain scenery and a relaxing hill-station break.',
      inclusions: ['Two nights stay', 'Breakfast', 'Local sightseeing']
    },
    {
      title: 'Darjeeling Himalayan Escape',
      destination: 'Darjeeling',
      price: 8999,
      durationDays: 4,
      capacity: 10,
      description: 'Experience tea estates, mountain sunrises and charming local streets.',
      inclusions: ['Three nights stay', 'Breakfast', 'Local sightseeing']
    },
    {
      title: 'Shillong and Meghalaya Trails',
      destination: 'Shillong',
      price: 9999,
      durationDays: 4,
      capacity: 10,
      description: 'Explore waterfalls, lakes and the scenic landscapes of Meghalaya.',
      inclusions: ['Three nights stay', 'Breakfast', 'Sightseeing transfers']
    },
    {
      title: 'Historic Hampi Explorer',
      destination: 'Hampi',
      price: 5499,
      durationDays: 3,
      capacity: 12,
      description: 'Discover ancient temples, historic ruins and fascinating stone architecture.',
      inclusions: ['Two nights stay', 'Local guide', 'Breakfast']
    },
    {
      title: 'Varanasi Heritage Journey',
      destination: 'Varanasi',
      price: 4999,
      durationDays: 3,
      capacity: 12,
      description: 'Explore historic ghats, local markets and the city’s cultural landmarks.',
      inclusions: ['Two nights stay', 'Guided city walk', 'Breakfast']
    },
    {
      title: 'Andaman Island Getaway',
      destination: 'Andaman Islands',
      price: 16999,
      durationDays: 5,
      capacity: 8,
      description: 'Enjoy island scenery, beach days and optional water activities.',
      inclusions: ['Four nights stay', 'Breakfast', 'Island sightseeing']
    },
    {
      title: 'Pondicherry Coastal Break',
      destination: 'Pondicherry',
      price: 5999,
      durationDays: 3,
      capacity: 12,
      description: 'Discover the French Quarter, seaside promenade and relaxed café culture.',
      inclusions: ['Two nights stay', 'Breakfast', 'Heritage walk']
    },
    {
      title: 'Coorg Coffee Country Retreat',
      destination: 'Coorg',
      price: 6999,
      durationDays: 3,
      capacity: 10,
      description: 'Relax among coffee estates, forest scenery and peaceful waterfalls.',
      inclusions: ['Two nights stay', 'Breakfast', 'Plantation visit']
    },
    {
      title: 'Agra Taj Mahal Experience',
      destination: 'Agra',
      price: 4999,
      durationDays: 2,
      capacity: 12,
      description: 'Visit the Taj Mahal and discover Agra’s remarkable Mughal heritage.',
      inclusions: ['One night stay', 'Local guide', 'Breakfast']
    },
    {
      title: 'Delhi Culture and Food Tour',
      destination: 'Delhi',
      price: 3999,
      durationDays: 2,
      capacity: 15,
      description: 'Explore historic monuments, busy markets and famous local food spots.',
      inclusions: ['One night stay', 'Food walk', 'Local sightseeing']
    },
    {
      title: 'Mumbai City Highlights',
      destination: 'Mumbai',
      price: 5499,
      durationDays: 3,
      capacity: 12,
      description: 'Discover waterfront landmarks, heritage architecture and lively neighbourhoods.',
      inclusions: ['Two nights stay', 'Breakfast', 'City tour']
    },
    {
      title: 'Amritsar Heritage and Food Trail',
      destination: 'Amritsar',
      price: 4499,
      durationDays: 2,
      capacity: 12,
      description: 'Explore the Golden Temple, historic landmarks and Punjabi food culture.',
      inclusions: ['One night stay', 'Local guide', 'Breakfast']
    },
    {
      title: 'Leh-Ladakh Mountain Expedition',
      destination: 'Leh-Ladakh',
      price: 18999,
      durationDays: 6,
      capacity: 8,
      description: 'Discover dramatic mountain scenery, high-altitude lakes and monasteries.',
      inclusions: ['Five nights stay', 'Local transfers', 'Guided sightseeing']
    },
    {
      title: 'Shimla Mountain Weekend',
      destination: 'Shimla',
      price: 6999,
      durationDays: 3,
      capacity: 10,
      description: 'Enjoy pine forests, colonial-era streets and relaxing mountain walks.',
      inclusions: ['Two nights stay', 'Breakfast', 'Local sightseeing']
    },
    {
      title: 'Mussoorie Valley Retreat',
      destination: 'Mussoorie',
      price: 6499,
      durationDays: 3,
      capacity: 10,
      description: 'Experience valley viewpoints, forest paths and a peaceful hill-station escape.',
      inclusions: ['Two nights stay', 'Breakfast', 'Sightseeing']
    },
    {
      title: 'Hyderabad Heritage and Cuisine',
      destination: 'Hyderabad',
      price: 4999,
      durationDays: 3,
      capacity: 12,
      description: 'Explore historic forts, colourful bazaars and the city’s celebrated cuisine.',
      inclusions: ['Two nights stay', 'Breakfast', 'Heritage tour']
    },
    {
      title: 'Kaziranga Wildlife Escape',
      destination: 'Kaziranga',
      price: 9999,
      durationDays: 4,
      capacity: 8,
      description: 'Discover Assam’s natural landscapes and enjoy an optional guided wildlife safari.',
      inclusions: ['Three nights stay', 'Breakfast', 'Local sightseeing']
    }
  ];

  // Insert or update packages. No package collection is deleted.
  for (const item of packageData) {
    const destination = destinations.find(
      d => d.name === item.destination
    );

    if (!destination) {
      throw new Error(`Destination not found: ${item.destination}`);
    }

    await Package.findOneAndUpdate(
      { title: item.title },
      {
        title: item.title,
        description: item.description,
        destinationId: destination._id,
        providerId: users.provider._id,
        price: item.price,
        durationDays: item.durationDays,
        capacity: item.capacity,
        inclusions: item.inclusions,
        image: destination.image,
        status: 'active'
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true
      }
    );
  }

  console.log('Seed complete!');
  console.log(`Destinations processed: ${data.length}`);
  console.log(`Packages processed: ${packageData.length}`);
  console.log('Existing traveller accounts, trips and bookings were not deleted.');
  console.log('Demo password: TravelDemo123!');
} catch (error) {
  console.error('Seed failed:', error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}