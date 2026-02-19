import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Create demo user
  const hashedPassword = await bcrypt.hash('demo123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'demo@dancewearhub.com' },
    update: {},
    create: {
      email: 'demo@dancewearhub.com',
      name: 'Demo Dancer',
      dancerProfile: {
        create: {
          danceStyles: ['Ballet', 'Contemporary'],
          heightCm: 168,
          shoeSizeEU: 39,
          preferredBrands: ['Bloch', 'Capezio']
        }
      }
    }
  });

  // Create sample brands
  const [capezio, bloch, grishko] = await Promise.all([
    prisma.brand.upsert({
      where: { slug: 'capezio' },
      update: {},
      create: {
        name: 'Capezio',
        slug: 'capezio',
        sizeChart: { euToUs: { '36': '5', '37': '5.5', '38': '6.5', '39': '7.5', '40': '8.5', '41': '9.5' } },
        categories: ['shoes', 'leotards', 'apparel']
      }
    }),
    prisma.brand.upsert({
      where: { slug: 'bloch' },
      update: {},
      create: {
        name: 'Bloch',
        slug: 'bloch',
        sizeChart: { euToUs: { '35': '5', '36': '5.5', '37': '6.5', '38': '7.5', '39': '8.5', '40': '9.5' } },
        categories: ['shoes', 'leotards', 'tights']
      }
    }),
    prisma.brand.upsert({
      where: { slug: 'grishko' },
      update: {},
      create: {
        name: 'Grishko',
        slug: 'grishko',
        sizeChart: { euToUs: { '35': '4', '36': '4.5', '37': '5.5', '38': '6.5', '39': '7.5', '40': '8.5' } },
        categories: ['shoes']
      }
    })
  ]);

  // Create sample products
  await prisma.product.createMany({
    data: [
      {
        name: 'C633 Jazz Shoe',
        slug: 'capezio-c633-jazz-shoe',
        description: 'Classic jazz shoe with split sole and flex groove.',
        brandId: capezio.id,
        category: 'shoes',
        style: 'jazz',
        images: ['https://placehold.co/400x400/1a1a2e/FF6B9D?text=C633'],
        price: 65.00,
        sizeOptions: { sizes: ['36', '37', '38', '39', '40', '41'], 'fitNotes': { 'jazz': 'true to size' } },
        metadata: { stretch: 'medium', material: 'leather', activities: ['jazz', 'theater'] }
      },
      {
        name: 'Emerge Leotard',
        slug: 'bloch-emerge-leotard',
        description: 'High-performance leotard with mesh inset and botanical print.',
        brandId: bloch.id,
        category: 'leotards',
        style: 'ballet',
        images: ['https://placehold.co/400x400/1a1a2e/6B9DFF?text=Emerge'],
        price: 48.00,
        sizeOptions: { sizes: ['XS', 'S', 'M', 'L'], 'fitNotes': { 'ballet': 'tight fit, size up if preferred' } },
        metadata: { stretch: 'high', material: 'nylon/spandex', activities: ['ballet', 'contemporary'] }
      },
      {
        name: 'Novetisk Pointe Shoe',
        slug: 'grishko-novetisk-pointe',
        description: 'Lightweight pointe shoe with traditional vamp and strong shank.',
        brandId: grishko.id,
        category: 'shoes',
        style: 'ballet',
        images: ['https://placehold.co/400x400/1a1a2e/FFD93D?text=Novetisk'],
        price: 105.00,
        sizeOptions: { sizes: ['35', '36', '37', '38', '39', '40'], 'fitNotes': { 'ballet': 'order 0.5-1 size smaller than street shoe' } },
        metadata: { stretch: 'low', material: 'canvas', activities: ['ballet pointe'] }
      }
    ],
    skipDuplicates: true
  });

  console.log(`Seeded user: ${user.email}`);
  console.log(`Seeded brands: ${capezio.name}, ${bloch.name}, ${grishko.name}`);
  console.log('Seeded products');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });