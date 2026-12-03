import { CardCategory, CardTier, GameCard } from '../types/game';

export const TIER_ORDER: CardTier[] = [
  'Common',
  'UnCommon',
  'Rare',
  'UltraRare',
  'SuperRare',
  'UltraSuperRare',
  'Ekslusif',
];

export const TIER_DISPLAY: Record<
  CardTier,
  {
    label: string;
    rateLabel: string;
    weight: number;
    expectedCount: number;
    badgeBg: string;
    badgeText: string;
    borderClass: string;
  }
> = {
  Common: {
    label: 'Common',
    rateLabel: '75%',
    weight: 75,
    expectedCount: 10,
    badgeBg: 'bg-slate-200 dark:bg-slate-700',
    badgeText: 'text-slate-800 dark:text-slate-100',
    borderClass: 'border-slate-300 dark:border-slate-700',
  },
  UnCommon: {
    label: 'UnCommon',
    rateLabel: '60%',
    weight: 60,
    expectedCount: 15,
    badgeBg: 'bg-emerald-100 dark:bg-emerald-950',
    badgeText: 'text-emerald-800 dark:text-emerald-200',
    borderClass: 'border-emerald-300 dark:border-emerald-700',
  },
  Rare: {
    label: 'Rare',
    rateLabel: '55%',
    weight: 55,
    expectedCount: 20,
    badgeBg: 'bg-sky-100 dark:bg-sky-950',
    badgeText: 'text-sky-800 dark:text-sky-200',
    borderClass: 'border-sky-400 dark:border-sky-600',
  },
  UltraRare: {
    label: 'UltraRare',
    rateLabel: '0.045%',
    weight: 0.045,
    expectedCount: 10,
    badgeBg: 'bg-violet-100 dark:bg-violet-950',
    badgeText: 'text-violet-800 dark:text-violet-200',
    borderClass: 'border-violet-400 dark:border-violet-500',
  },
  SuperRare: {
    label: 'SuperRare',
    rateLabel: '0.0030%',
    weight: 0.003,
    expectedCount: 15,
    badgeBg: 'bg-amber-100 dark:bg-amber-950',
    badgeText: 'text-amber-800 dark:text-amber-200',
    borderClass: 'border-amber-400 dark:border-amber-500',
  },
  UltraSuperRare: {
    label: 'UltraSuperRare',
    rateLabel: '0.00015%',
    weight: 0.00015,
    expectedCount: 8,
    badgeBg: 'bg-rose-100 dark:bg-rose-950',
    badgeText: 'text-rose-800 dark:text-rose-200',
    borderClass: 'border-rose-500 dark:border-rose-400',
  },
  Ekslusif: {
    label: 'Ekslusif',
    rateLabel: '50.000 ExCoin',
    weight: 0,
    expectedCount: 10,
    badgeBg: 'bg-yellow-100 dark:bg-yellow-950',
    badgeText: 'text-yellow-900 dark:text-yellow-200',
    borderClass: 'border-yellow-500 dark:border-yellow-400',
  },
};

export const EXCLUSIVE_CARD_PRICE = 50000;

interface CardSeed {
  name: string;
  species: string;
  category: CardCategory;
  flavor: string;
  customImage?: string;
}

const TIER_PALETTES: Record<CardTier, { bgFrom: string; bgTo: string; accentHex: string }> = {
  Common: { bgFrom: '#f8fafc', bgTo: '#e2e8f0', accentHex: '#64748b' },
  UnCommon: { bgFrom: '#ecfdf5', bgTo: '#a7f3d0', accentHex: '#059669' },
  Rare: { bgFrom: '#eff6ff', bgTo: '#bfdbfe', accentHex: '#0284c7' },
  UltraRare: { bgFrom: '#f5f3ff', bgTo: '#ddd6fe', accentHex: '#7c3aed' },
  SuperRare: { bgFrom: '#fffbeb', bgTo: '#fde68a', accentHex: '#d97706' },
  UltraSuperRare: { bgFrom: '#fff1f2', bgTo: '#fecdd3', accentHex: '#e11d48' },
  Ekslusif: { bgFrom: '#1e1b4b', bgTo: '#312e81', accentHex: '#f59e0b' },
};

const COMMON_SEEDS: CardSeed[] = [
  { name: 'Oyen Santuy', species: 'Kucing Tabby', category: 'Hewan Lucu', flavor: 'Suka lari pagi lalu tidur di atas keset.', customImage: '/src/assets/images/card_cute_animal_cat_1795888472701.jpg' },
  { name: 'Bebek Topi Kuning', species: 'Bebek Jalan', category: 'Hewan Lucu', flavor: 'Kwek kwek semangat mengejar target 10 meter.' },
  { name: 'Hamster Pipi Gembul', species: 'Hamster Mini', category: 'Hewan Lucu', flavor: 'Menyimpan kuaci sebagai bekal jogging.' },
  { name: 'Shiba Ceria', species: 'Anjing Shiba', category: 'Hewan Lucu', flavor: 'Selalu tersenyum setiap langkah bertambah.' },
  { name: 'Kelinci Wortel', species: 'Kelinci Taman', category: 'Hewan Lucu', flavor: 'Melompat ringan melewati garis finis.' },
  { name: 'Katak Hujan', species: 'Katak Hijau', category: 'Hewan Lucu', flavor: 'Tetap aktif berjalan meski gerimis turun.' },
  { name: 'Panda Mengantuk', species: 'Panda Bambu', category: 'Hewan Lucu', flavor: 'Jalan pelan tapi konsisten setiap pagi.' },
  { name: 'Tupai Kacang', species: 'Tupai Ekor Lebat', category: 'Hewan Lucu', flavor: 'Sprinter lincah di jalur taman kota.' },
  { name: 'Penguin Dasi', species: 'Penguin Mini', category: 'Hewan Lucu', flavor: 'Melangkah rapi menuju kantor.' },
  { name: 'Corgi Goyang', species: 'Anjing Corgi', category: 'Hewan Lucu', flavor: 'Kaki pendek, semangat maraton penuh.' },
];

const UNCOMMON_SEEDS: CardSeed[] = [
  { name: 'Kucing Kacamata', species: 'Kucing Kalcer', category: 'Hewan Lucu', flavor: 'Jogging sore wajib tampil penuh gaya.' },
  { name: 'Kapibara Jeruk', species: 'Kapibara Zen', category: 'Hewan Lucu', flavor: 'Menjaga keseimbangan jeruk sambil berjalan cepat.' },
  { name: 'Rakun Camilan', species: 'Rakun Kota', category: 'Hewan Lucu', flavor: 'Selalu menemukan jalan pintas menuju misi.' },
  { name: 'Alpaca Berponi', species: 'Alpaca Gunung', category: 'Hewan Lucu', flavor: 'Poni tertiup angin saat berlari kencang.' },
  { name: 'Berang-Berang Gitar', species: 'Berang-Berang Sungai', category: 'Hewan Lucu', flavor: 'Memetik irama langkah yang stabil.' },
  { name: 'Rubah Syal Merah', species: 'Rubah Hutan', category: 'Hewan Lucu', flavor: 'Meluncur mulus di lintasan pagi.' },
  { name: 'Burung Hantu Kopi', species: 'Burung Hantu', category: 'Hewan Lucu', flavor: 'Melek jam 6 pagi demi pengingat jalan.' },
  { name: 'Flamingo Pesta', species: 'Flamingo Pink', category: 'Hewan Lucu', flavor: 'Pemanasan satu kaki sebelum sprint.' },
  { name: 'Landak Balon', species: 'Landak Imut', category: 'Hewan Lucu', flavor: 'Hati-hati melompat agar balon tetap utuh.' },
  { name: 'Koala Ngorok', species: 'Koala Eukaliptus', category: 'Hewan Lucu', flavor: 'Bangun tidur langsung kejar StepCoin.' },
  { name: 'Gurita DJ', species: 'Gurita Musik', category: 'Hewan Lucu', flavor: 'Memutar delapan lagu pengiring lari.' },
  { name: 'Kelelawar Imut', species: 'Kelelawar Malam', category: 'Hewan Lucu', flavor: 'Berolahraga sebelum reset jam 12 malam.' },
  { name: 'Bebek Skateboard', species: 'Bebek Skater', category: 'Hewan Lucu', flavor: 'Meluncur cepat menaklukkan trotoar.' },
  { name: 'Bunglon Pelangi', species: 'Bunglon Warna', category: 'Hewan Lucu', flavor: 'Warnanya berganti mengikuti tema aplikasi.' },
  { name: 'Kura-Kura Turbo', species: 'Kura-Kura Roket', category: 'Hewan Lucu', flavor: 'Pelan di awal, menyalip di kilometer akhir.' },
];

const RARE_SEEDS: CardSeed[] = [
  { name: 'Speedy Shiba Cool', species: 'Shiba Meme', category: 'Meme', flavor: 'Kacamata hitam, kecepatan penuh, zero ragu!', customImage: '/src/assets/images/card_meme_shiba_1795888473878.jpg' },
  { name: 'Cheems Bonk', species: 'Anjing Meme', category: 'Meme', flavor: 'Bonk! Waktunya berhenti rebahan dan mulai jalan.' },
  { name: 'Doge Much Wow', species: 'Shiba Klasik', category: 'Meme', flavor: 'Much steps. Very cardio. Such StepCoin.' },
  { name: 'Sad Cat Jempol', species: 'Kucing Meme', category: 'Meme', flavor: 'Kaki pegal tapi tetap kasih jempol mantap.' },
  { name: 'Grumpy Cat Boss', species: 'Kucing Judes', category: 'Meme', flavor: 'Tidak peduli cuaca, target harian harus beres.' },
  { name: 'Pop Cat Mangap', species: 'Kucing Pop', category: 'Meme', flavor: 'Pop! Pop! Suara tiap langkah masuk hitungan.' },
  { name: 'Smudge Meja Makan', species: 'Kucing Putih', category: 'Meme', flavor: 'Bingung kenapa disuruh jogging 50 km.' },
  { name: 'Capybara Pull Up', species: 'Kapibara Meme', category: 'Meme', flavor: 'Ok I pull up ke lintasan lari terdekat.' },
  { name: 'Maxwell Berputar', species: 'Kucing Tuxedo', category: 'Meme', flavor: 'Berputar 360 derajat tiap kali gacha.' },
  { name: 'Marmot Teriak', species: 'Marmot Gunung', category: 'Meme', flavor: 'AAAAH! Kaget melihat total kalori terbakar.' },
  { name: 'Chad Shiba Berotot', species: 'Shiba Gigachad', category: 'Meme', flavor: 'Tidak pernah skip jalan cepat jam 6 pagi.' },
  { name: 'Side-Eye Monkey', species: 'Monyet Lirik', category: 'Meme', flavor: 'Melirik teman yang belum klaim misi harian.' },
  { name: 'Vibing Cat Drum', species: 'Kucing Joget', category: 'Meme', flavor: 'Mengangguk seirama detak langkah kaki.' },
  { name: 'Long Cat Tak Terhingga', species: 'Kucing Panjang', category: 'Meme', flavor: 'Panjangnya menyaingi jarak rute Google Maps.' },
  { name: 'Dabbing Penguin', species: 'Penguin Gaya', category: 'Meme', flavor: 'Selebrasi epik saat quest 100 koin tuntas.' },
  { name: 'Swole Doge Sprint', species: 'Doge Kekar', category: 'Meme', flavor: 'Berlari 20 meter serasa pemanasan ringan.' },
  { name: 'Katak Bengong', species: 'Katak Meme', category: 'Meme', flavor: 'Bengong menatap rate 0.00015%.' },
  { name: 'Nyan Kucing Pelangi', species: 'Kucing Piksel', category: 'Meme', flavor: 'Meninggalkan jejak pelangi di peta GPS.' },
  { name: 'El Gato Bertopi', species: 'Kucing Topi', category: 'Meme', flavor: 'Siap mengawal perjalanan tanpa jaringan.' },
  { name: 'Stonks Pigeon', species: 'Merpati Saham', category: 'Meme', flavor: 'StepCoin naik, ExCoin ikut menanjak.' },
];

const ULTRA_RARE_SEEDS: CardSeed[] = [
  { name: 'Garuda Emas Langit', species: 'Burung Mitologi', category: 'Mitologi', flavor: 'Sayap keemasannya membelah angin pagi Nusantara.', customImage: '/src/assets/images/card_myth_garuda_1795888475355.jpg' },
  { name: 'Barong Penjaga Bali', species: 'Roh Mitologi', category: 'Mitologi', flavor: 'Menari penuh wibawa melindungi pelangkah setia.' },
  { name: 'Naga Jawa Purba', species: 'Naga Zamrud', category: 'Mitologi', flavor: 'Mengalirkan energi bumi di setiap jejak GPS.' },
  { name: 'Kitsune Sembilan Ekor', species: 'Rubah Roh', category: 'Mitologi', flavor: 'Sembilan ekornya menyala saat sprint malam.' },
  { name: 'Pegasus Sayap Perak', species: 'Kuda Bersayap', category: 'Mitologi', flavor: 'Mengubah lari jarak jauh terasa seringan awan.' },
  { name: 'Cerberus Penjaga Gerbang', species: 'Anjing Tiga Kepala', category: 'Mitologi', flavor: 'Tiga kepala kompak mengecek misi harian.' },
  { name: 'Griffin Raja Angin', species: 'Singa Elang', category: 'Mitologi', flavor: 'Mengawasi rute lari dari puncak menara.' },
  { name: 'Kraken Laut Dalam', species: 'Gurita Raksasa', category: 'Mitologi', flavor: 'Tentakelnya merangkul ombak dan garis pantai.' },
  { name: 'Komodo Api Purba', species: 'Naga Pulau', category: 'Mitologi', flavor: 'Membakar kalori dua kali lipat di jalur terik.' },
  { name: 'Thunderbird Petir', species: 'Elang Halilintar', category: 'Mitologi', flavor: 'Kilatan langkah cepat yang memicu guntur.' },
];

const SUPER_RARE_SEEDS: CardSeed[] = [
  { name: 'Phoenix Abadi', species: 'Burung Api', category: 'Mitologi', flavor: 'Bangkit kembali setiap jam 12 malam bersama misi baru.' },
  { name: 'Leviathan Samudra', species: 'Naga Laut', category: 'Mitologi', flavor: 'Penguasa arus pasang yang tak pernah lelah.' },
  { name: 'Qilin Pembawa Berkah', species: 'Makhluk Suci', category: 'Mitologi', flavor: 'Jejak kakinya menumbuhkan bunga keberuntungan.' },
  { name: 'Fenrir Serigala Es', species: 'Serigala Nordik', category: 'Mitologi', flavor: 'Berlari menembus badai salju tanpa henti.' },
  { name: 'Behemoth Raksasa', species: 'Titan Bumi', category: 'Fantasy', flavor: 'Setiap hentakan langkah mengguncang pedometer.' },
  { name: 'Basilisk Mata Zamrud', species: 'Ular Raja', category: 'Mitologi', flavor: 'Tatapannya mengunci fokus menuju garis akhir.' },
  { name: 'Raiju Halilintar', species: 'Serigala Petir', category: 'Mitologi', flavor: 'Melintas secepat kilat di sepanjang rute.' },
  { name: 'Sphinx Teka-Teki', species: 'Penjaga Gurun', category: 'Mitologi', flavor: 'Menyimpan rahasia kartu langka di StepDex.' },
  { name: 'Nekomata Kembar', species: 'Kucing Roh', category: 'Mitologi', flavor: 'Dua ekor pembawa hoki saat melakukan Spin 5x.' },
  { name: 'Hippogriff Awan', species: 'Elang Kuda', category: 'Fantasy', flavor: 'Melompati bukit dengan keanggunan mutlak.' },
  { name: 'Chimera Tiga Jiwa', species: 'Buas Fantasy', category: 'Fantasy', flavor: 'Menggabungkan kekuatan jalan, jogging, dan lari.' },
  { name: 'Sleipnir Kaki Delapan', species: 'Kuda Mitologi', category: 'Mitologi', flavor: 'Delapan kaki menggandakan hitungan langkah.' },
  { name: 'Bahamut Bintang', species: 'Naga Langit', category: 'Fantasy', flavor: 'Sayapnya memantulkan cahaya rasi bintang.' },
  { name: 'Amaterasu Cahaya', species: 'Serigala Matahari', category: 'Mitologi', flavor: 'Menyambut fajar jam 6 pagi dengan hangat.' },
  { name: 'Valkyrie Pegasus', species: 'Kuda Cahaya', category: 'Fantasy', flavor: 'Mengantar para pelari menuju podium utama.' },
];

const ULTRA_SUPER_RARE_SEEDS: CardSeed[] = [
  { name: 'Astral Dragon Chronos', species: 'Naga Kosmik', category: 'Fantasy', flavor: 'Naga kristal penguasa ruang dan waktu antar galaksi.', customImage: '/src/assets/images/card_cosmic_dragon_1795888475482.jpg' },
  { name: 'Celestial Kitsune Aurora', species: 'Kitsune Bintang', category: 'Fantasy', flavor: 'Ekor cahayanya melukis aurora di langit malam.' },
  { name: 'Void Leviathan Omega', species: 'Naga Hampa', category: 'Fantasy', flavor: 'Berenang melintasi nebula tanpa batas jarak.' },
  { name: 'Solar Phoenix Hyperion', species: 'Phoenix Surya', category: 'Fantasy', flavor: 'Inti bintang yang menyalakan semangat tak padam.' },
  { name: 'Crystal Pegasus Ethernal', species: 'Pegasus Kristal', category: 'Fantasy', flavor: 'Memecah cahaya pelangi di setiap derap kaki.' },
  { name: 'Cosmic Capybara Archon', species: 'Kapibara Dewa', category: 'Fantasy', flavor: 'Ketenangan mutlak di tengah pusaran galaksi.' },
  { name: 'Starlight Griffin Zenith', species: 'Griffin Bintang', category: 'Fantasy', flavor: 'Puncak kemegahan langit bagi para kolektor.' },
  { name: 'Naga Nusantara Prime', species: 'Naga Agung', category: 'Fantasy', flavor: 'Penjaga mahkota legenda StepDex sejati.' },
];

const EXCLUSIVE_SEEDS: CardSeed[] = [
  { name: 'Capybara Sovereign', species: 'Kaisar Kapibara', category: 'Fantasy', flavor: 'Penguasa mahkota zamrud yang hanya hadir bagi pemegang 50.000 ExCoin.', customImage: '/src/assets/images/card_exclusive_capybara_1795888476081.jpg' },
  { name: 'Golden Meme Emperor', species: 'Doge Kaisar', category: 'Meme', flavor: 'Takhta emas penuh meme legendaris dan kejayaan.' },
  { name: 'Diamond Garuda Monarch', species: 'Garuda Berlian', category: 'Mitologi', flavor: 'Bulu berlian murni yang memantulkan sinar fajar.' },
  { name: 'Void Cosmic Cat', species: 'Kucing Galaksi', category: 'Fantasy', flavor: 'Menyimpan galaksi mini di dalam lonceng kalungnya.' },
  { name: 'Eternal Chrono Dragon', species: 'Naga Waktu', category: 'Fantasy', flavor: 'Mengendalikan siklus reset jam 12 malam.' },
  { name: 'Rainbow Capybara Deity', species: 'Kapibara Pelangi', category: 'Meme', flavor: 'Aura damainya meredakan seluruh lelah lari 50 km.' },
  { name: 'Nebula Kitsune Empress', species: 'Permaisuri Rubah', category: 'Mitologi', flavor: 'Ratu bintang dengan sembilan ekor nebula.' },
  { name: 'Obsidian Phoenix King', species: 'Raja Phoenix', category: 'Mitologi', flavor: 'Api hitam keemasan yang abadi di StepDex.' },
  { name: 'Prism Kraken Lord', species: 'Penguasa Samudra', category: 'Mitologi', flavor: 'Kristal laut dalam yang memancarkan spektrum cahaya.' },
  { name: 'Infinity Nusantara Spirit', species: 'Roh Agung', category: 'Fantasy', flavor: 'Simbol puncak pengembaraan kaki di seluruh peta.' },
];

function buildTierCards(tier: CardTier, seeds: CardSeed[], startNumber: number): GameCard[] {
  const palette = TIER_PALETTES[tier];
  return seeds.map((seed, idx) => ({
    id: `${tier.toLowerCase()}-${idx + 1}`,
    dexNumber: startNumber + idx,
    name: seed.name,
    tier,
    category: seed.category,
    species: seed.species,
    flavor: seed.flavor,
    bgFrom: palette.bgFrom,
    bgTo: palette.bgTo,
    accentHex: palette.accentHex,
    customImage: seed.customImage,
  }));
}

export const ALL_CARDS: GameCard[] = [
  ...buildTierCards('Common', COMMON_SEEDS, 1),
  ...buildTierCards('UnCommon', UNCOMMON_SEEDS, 11),
  ...buildTierCards('Rare', RARE_SEEDS, 26),
  ...buildTierCards('UltraRare', ULTRA_RARE_SEEDS, 46),
  ...buildTierCards('SuperRare', SUPER_RARE_SEEDS, 56),
  ...buildTierCards('UltraSuperRare', ULTRA_SUPER_RARE_SEEDS, 71),
  ...buildTierCards('Ekslusif', EXCLUSIVE_SEEDS, 79),
];

export const GACHA_TIERS: CardTier[] = [
  'Common',
  'UnCommon',
  'Rare',
  'UltraRare',
  'SuperRare',
  'UltraSuperRare',
];

export function rollGachaTier(): CardTier {
  const totalWeight = GACHA_TIERS.reduce((sum, t) => sum + TIER_DISPLAY[t].weight, 0);
  let roll = Math.random() * totalWeight;
  for (const tier of GACHA_TIERS) {
    roll -= TIER_DISPLAY[tier].weight;
    if (roll <= 0) {
      return tier;
    }
  }
  return 'Common';
}

export function rollGachaCard(): GameCard {
  const tier = rollGachaTier();
  const pool = ALL_CARDS.filter((c) => c.tier === tier);
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getDailyExclusiveCardIds(dateKey: string): string[] {
  const exclusivePool = ALL_CARDS.filter((c) => c.tier === 'Ekslusif');
  let seed = 0;
  for (let i = 0; i < dateKey.length; i++) {
    seed = (seed * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  const indices: number[] = [];
  let cursor = seed;
  while (indices.length < 3) {
    cursor = (cursor * 1664525 + 1013904223) >>> 0;
    const idx = cursor % exclusivePool.length;
    if (!indices.includes(idx)) {
      indices.push(idx);
    }
  }
  return indices.map((i) => exclusivePool[i].id);
}
