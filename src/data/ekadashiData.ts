import type { EkadashiDay } from '../types';
import { SITE_INFO } from './siteData';
import { MONTH_NAMES, parseLocalDate, toIsoDate } from './eventsData';

const COMMON_OBSERVANCE_NOTE =
  'Abstain from all grains, beans, and legumes; spend extra time chanting the Hare Krishna maha-mantra, reading scripture, and offering simple devotion.';

const PARANA_TIP =
  'Break the fast (Parana) the next morning after sunrise within the local Dwadashi window (confirm exact Halifax time via GCal or the temple).';

export const EKADASHI_2027: EkadashiDay[] = [
  {
    id: 'saphala-ekadashi-jan-2027',
    name: 'Saphala Ekadashi',
    date: '2027-01-03',
    month: 'Pausha',
    paksha: 'Krishna (Waning)',
    meaning: 'The Fruitful Ekadashi',
    summary:
      'Brings spiritual fulfillment and turns sincere efforts toward success and devotional grace.',
    storyTitle: 'The Transformation of Prince Lumpaka',
    story: [
      'King Mahishmata ruled the prosperous kingdom of Champavati, yet his eldest son Lumpaka lived recklessly and disrespected the saintly and devout. Grief-stricken, the king exiled Lumpaka to the forest.',
      'Cold and starving under a great banyan tree on the night before Saphala Ekadashi, Lumpaka gathered a few fallen fruits by morning and offered them sincerely at the base of the tree in surrender to Lord Narayana, unknowingly observing the fast and night vigil.',
      'Touched by even that unintended offering, Lord Krishna transformed Lumpaka’s heart. A heavenly voice restored his rightful place, and Lumpaka returned to serve his father humbly, ruling righteously as a devoted king.',
    ],
    puranaSource: 'Brahmanda Purana',
    spiritualSignificance:
      'Lord Krishna explains to Maharaja Yudhishthira that even a modest sincere offering on Saphala Ekadashi yields lasting spiritual merit and purifies past misdeeds.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Offer fresh fruits and a ghee lamp to Lord Krishna with humility.',
      PARANA_TIP,
    ],
  },
  {
    id: 'pausha-putrada-ekadashi-2027',
    name: 'Pausha Putrada Ekadashi',
    alternateName: 'Putrada Ekadashi',
    date: '2027-01-19',
    month: 'Pausha',
    paksha: 'Shukla (Waxing)',
    meaning: 'Bestower of Auspicious Progeny & Blessings',
    summary:
      'Prayed to for virtuous children, family harmony, and enduring spiritual fortune.',
    storyTitle: 'King Suketuman and the Sages at the Lake',
    story: [
      'King Suketuman of Bhadravati was noble and righteous, yet he and his queen Shaibya suffered deeply because they had no child to carry on their spiritual legacy.',
      'Riding deep into the forest, the king met a peaceful assembly of sages resting beside a lotus-filled lake. Recognizing the auspicious day of Pausha Putrada Ekadashi, they instructed him to fast completely and worship Lord Vishnu with devotion.',
      'King Suketuman followed their guidance faithfully. Returning home, he and Queen Shaibya were blessed with a radiant, virtuous son who grew into a beloved and saintly ruler.',
    ],
    puranaSource: 'Bhavishya Purana',
    spiritualSignificance:
      'Traditionally observed by devotees praying for righteous offspring, family well-being, and the spiritual protection of future generations.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Recite prayers to Lord Narayana and offer flowers and water.',
      PARANA_TIP,
    ],
  },
  {
    id: 'shattila-ekadashi-2027',
    name: 'Shattila Ekadashi',
    date: '2027-02-02',
    month: 'Magha',
    paksha: 'Krishna (Waning)',
    meaning: 'The Sixfold Offering of Sesame',
    summary:
      'Celebrates charity, humility, and the sacred power of giving food to others.',
    storyTitle: 'The Devout Woman and the Bowl of Sesame',
    story: [
      'A pious brahmin woman once performed severe austerities and observed every fast meticulously, yet she never offered food or charity to those in need.',
      'To teach her compassion, Lord Krishna appeared disguised as a mendicant begging for alms. Annoyed, she placed a mere lump of clay into His bowl. Later, upon reaching the heavenly realm, she found a splendid palace filled with nothing to eat.',
      'When heavenly women explained that her austerity lacked charity, they taught her to observe Shattila Ekadashi and give food and sesame seeds in charity. Doing so transformed her abode into one of abundance and peace.',
    ],
    puranaSource: 'Bhavishyottara Purana',
    spiritualSignificance:
      'Highlights that fasting and austerity bear their true fruit only when paired with generosity and feeding the hungry. Sesame (tila) is traditionally used in six auspicious ways on this day.',
    observanceTips: [
      'Note: Use sesame in charity/offerings carefully while following ISKCON grain/seed fasting guidelines as advised by your local temple.',
      'Remember to share food or donate to Food for Life.',
      PARANA_TIP,
    ],
  },
  {
    id: 'jaya-ekadashi-2027',
    name: 'Jaya Ekadashi',
    alternateName: 'Bhaimi Ekadashi',
    date: '2027-02-17',
    month: 'Magha',
    paksha: 'Shukla (Waxing)',
    meaning: 'The Victorious Ekadashi',
    summary:
      'Grants inner victory over lower impulses and frees souls from bondage and sorrow.',
    storyTitle: 'The Redemption of Malyavan and Pushpavati',
    story: [
      'In the heavenly assembly of Indra, the celestial singer Malyavan and dancer Pushpavati became so distracted by mutual infatuation that they broke the rhythm of sacred music honoring the gods.',
      'Cursed by Indra to descend into a painful ghostly existence in the Himalayas, they shivered in remorse day and night. On the sacred day of Jaya Ekadashi, they remained awake without eating a morsel and remembered the Supreme Lord in repentance.',
      'Their accidental observance of Jaya Ekadashi instantly freed them from the curse. Restored to their celestial forms, they bowed gratefully before Lord Indra and glorified Krishna.',
    ],
    puranaSource: 'Bhavishyottara Purana',
    spiritualSignificance:
      'Teaches that even deep mistakes and karmic entanglements can be overcome through sincere repentance, self-control, and remembrance of Lord Krishna.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Note: In many ISKCON temples, devotees also prepare for Nityananda Trayodashi the very next day (Feb 18).',
      PARANA_TIP,
    ],
  },
  {
    id: 'vijaya-ekadashi-2027',
    name: 'Vijaya Ekadashi',
    date: '2027-03-04',
    month: 'Phalguna',
    paksha: 'Krishna (Waning)',
    meaning: 'The Ekadashi of Righteous Victory',
    summary:
      'Observed to invite courage, divine support, and triumph over daunting obstacles.',
    storyTitle: 'Lord Rama and the Ocean Crossing to Lanka',
    story: [
      'Standing before the vast ocean separating India from Lanka, Lord Ramachandra considered how His army would cross to rescue Mother Sita. Lakshmana recommended consulting the revered sage Bakadalbhya nearby.',
      'Sage Bakadalbhya instructed Lord Rama to observe Vijaya Ekadashi by worshipping a water pot filled with sacred leaves and grains placed beside a golden image of Narayana, while fasting and keeping vigil through the night.',
      'Lord Rama lovingly honored this vow to set an example for all humanity. Soon after, the ocean personified appeared to guide the construction of the famed stone bridge, securing victory for dharma.',
    ],
    puranaSource: 'Skanda Purana',
    spiritualSignificance:
      'Remembers that genuine victory comes not from brute strength alone, but from patience, humility, and seeking the Lord’s blessing before great endeavors.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Read from the Ramayana or chant the Hare Krishna mantra with steady focus.',
      PARANA_TIP,
    ],
  },
  {
    id: 'amalaki-ekadashi-2027',
    name: 'Amalaki Ekadashi',
    date: '2027-03-18',
    month: 'Phalguna',
    paksha: 'Shukla (Waxing)',
    meaning: 'The Sacred Amla Tree Ekadashi',
    summary:
      'Celebrates divine protection and spiritual nourishment symbolized by the amalaki tree.',
    storyTitle: 'The Devotees of Vaidisha and the Hunter',
    story: [
      'In the devout city of Vaidisha, ruled by King Chaitraratha, every citizen loved Lord Vishnu and gathered yearly beneath a sacred amalaki tree to honor Amalaki Ekadashi with fasting and nightlong kirtan.',
      'A wandering hunter passed by, exhausted and hungry, and sat listening in wonder to the glorifications of Lord Krishna through the entire night without eating. Though he lived a rough life, the sacred atmosphere softened his heart.',
      'After passing away, that single night of hearing Krishna’s glories granted him rebirth as Prince Vasuratha, who later remembered his past and led his entire kingdom on the path of pure devotion.',
    ],
    puranaSource: 'Brahmanda Purana',
    spiritualSignificance:
      'The amalaki (Indian gooseberry) tree is cherished as sacred to Lord Vishnu. Honoring this Ekadashi reminds us how simply listening to sacred kirtan can transform a lifetime.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Attend kirtan or listen to narrations of Lord Krishna’s pastimes in the evening.',
      PARANA_TIP,
    ],
  },
  {
    id: 'papmochani-ekadashi-2027',
    name: 'Papmochani Ekadashi',
    date: '2027-04-02',
    month: 'Chaitra',
    paksha: 'Krishna (Waning)',
    meaning: 'Remover of Sinful Reactions',
    summary:
      'Clears the burden of past faults and helps renew a calm, focused spiritual life.',
    storyTitle: 'Sage Medhavi and Manjughosha',
    story: [
      'The young sage Medhavi practiced deep austerities in the lush Chaitraratha forest. When the celestial maiden Manjughosha lured him away from his vows, he lost track of time—spending many years forgetting his daily spiritual practices.',
      'When he finally realized how far he had strayed, Medhavi wept in remorse. His father, the great sage Chyavana, reassured him that despair helps no one and instructed both Medhavi and Manjughosha to observe Papmochani Ekadashi.',
      'With humble hearts, they kept the fast and worshipped Lord Vishnu. Both were immediately purified of their faults and returned peacefully to their righteous paths.',
    ],
    puranaSource: 'Bhavishyottara Purana',
    spiritualSignificance:
      'A gentle reassurance that no matter how long someone feels distracted from spiritual life, sincerely turning back to the Lord brings forgiveness and a fresh start.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Reflect quietly on gratitude, forgiveness, and renewing daily spiritual habits.',
      PARANA_TIP,
    ],
  },
  {
    id: 'kamada-ekadashi-2027',
    name: 'Kamada Ekadashi',
    date: '2027-04-17',
    month: 'Chaitra',
    paksha: 'Shukla (Waxing)',
    meaning: 'Fulfiller of Auspicious Desires',
    summary:
      'First Ekadashi of the Vedic New Year (Chaitra Shukla), blessing pure and loving intentions.',
    storyTitle: 'Lalita’s Devotion for Her Husband Lalit',
    story: [
      'In the celestial city of Ratnapura lived a devoted Gandharva couple, Lalit and Lalita. While singing in King Pundarika’s assembly, Lalit momentarily lost focus thinking lovingly of his wife, singing off-key.',
      'Enraged, the king cursed Lalit to become a terrifying forest creature. Heartbroken yet fiercely loyal, Lalita followed him into the wilderness and sought counsel from Sage Shringi.',
      'Following the sage’s advice, Lalita observed Kamada Ekadashi with complete devotion and offered the merit of her fast to lift her husband’s curse. Lord Krishna honored her selfless love, immediately restoring Lalit to his radiant form.',
    ],
    puranaSource: 'Varaha Purana',
    spiritualSignificance:
      'Demonstrates the transformative power of selfless, loyal prayer offered for the spiritual well-being of loved ones.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Offer prayers for the peace and spiritual upliftment of family and friends.',
      PARANA_TIP,
    ],
  },
  {
    id: 'varuthini-ekadashi-2027',
    name: 'Varuthini Ekadashi',
    date: '2027-05-02',
    month: 'Vaishakha',
    paksha: 'Krishna (Waning)',
    meaning: 'The Protective Ekadashi',
    summary:
      'Shields devotees from misfortune and cultivates gentleness, restraint, and inner peace.',
    storyTitle: 'King Mandhata’s Spiritual Fortune',
    story: [
      'When Maharaja Yudhishthira asked which Ekadashi brings the highest lasting protection and merit, Lord Krishna cited the ancient king Mandhata, whose devotion and righteous reign were remembered across the universe.',
      'Krishna explained that while many charities—giving gold, horses, or land—bring noble merit, the sincere gift of spiritual knowledge and the observance of Varuthini Ekadashi surpass them all in elevating the soul.',
      'By practicing gentle speech, patience, forgiveness, and fasting on Varuthini Ekadashi, a devotee gains lasting spiritual wealth that protects them beyond this lifetime.',
    ],
    puranaSource: 'Bhavishyottara Purana',
    spiritualSignificance:
      'Emphasizes inner virtues alongside fasting: avoiding anger, harsh words, gossip, and greed while cultivating calmness and truthful speech.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Practice speaking gently and avoiding unnecessary criticism or anger.',
      PARANA_TIP,
    ],
  },
  {
    id: 'mohini-ekadashi-2027',
    name: 'Mohini Ekadashi',
    date: '2027-05-16',
    month: 'Vaishakha',
    paksha: 'Shukla (Waxing)',
    meaning: 'Freedom from Illusion',
    summary:
      'Celebrates Lord Vishnu’s Mohini form and helps cut through attachment and confusion.',
    storyTitle: 'Dhrishtabuddhi’s Awakening',
    story: [
      'The wealthy merchant Dhanapala had five sons, four of whom were virtuous and charitable. His youngest, Dhrishtabuddhi, squandered the family’s wealth in reckless habits until his grieving father asked him to leave home.',
      'Lost and destitute, Dhrishtabuddhi stumbled into the hermitage of Sage Kaundinya during the month of Vaishakha. Moved by compassion, the sage taught him to observe Mohini Ekadashi with sincere devotion.',
      'Keeping the fast purified Dhrishtabuddhi’s mind from delusion, freeing him from sorrow and granting him peaceful spiritual elevation.',
    ],
    puranaSource: 'Surya Purana / Kurma Purana',
    spiritualSignificance:
      'Commemorates Lord Vishnu appearing as Mohini Devi to preserve dharma during the churning of the milk ocean, reminding devotees to pray for clarity over illusion.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Reflect on letting go of unhelpful habits and attachments.',
      PARANA_TIP,
    ],
  },
  {
    id: 'apara-ekadashi-2027',
    name: 'Apara Ekadashi',
    alternateName: 'Achala Ekadashi',
    date: '2027-06-01',
    month: 'Jyeshtha',
    paksha: 'Krishna (Waning)',
    meaning: 'Ekadashi of Limitless Merit',
    summary:
      'Bestows boundless spiritual goodness and washes away burdens weighing on the heart.',
    storyTitle: 'The Unbounded Grace of Fasting',
    story: [
      'King Yudhishthira inquired about the Ekadashi falling in the waning fortnight of Jyeshtha, eager to know how ordinary people could receive boundless spiritual benefit despite the challenges of daily life.',
      'Lord Krishna described this day as "Apara"—meaning limitless—because worshipping Lord Trivikrama (Vamanadeva) with devotion on this date carries greater purifying merit than bathing at countless distant pilgrimage sites.',
      'Krishna emphasized that a humble, grain-free fast coupled with remembering His lotus feet brings peace to householders and renunciants alike.',
    ],
    puranaSource: 'Brahmanda Purana',
    spiritualSignificance:
      'Celebrates Lord Vamana (Trivikrama), whose three strides encompassed the universe—reminding us that a single sincere act of devotion reaches beyond all measure.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Meditate on Lord Vamana / Trivikrama and express gratitude for everyday blessings.',
      PARANA_TIP,
    ],
  },
  {
    id: 'nirjala-ekadashi-2027',
    name: 'Nirjala Ekadashi',
    alternateName: 'Pandava Nirjala Ekadashi',
    date: '2027-06-14',
    month: 'Jyeshtha',
    paksha: 'Shukla (Waxing)',
    meaning: 'The Waterless Great Ekadashi',
    summary:
      'The most austere Ekadashi of the year—observing it grants the combined merit of all 24 Ekadashis.',
    storyTitle: 'Bhimasena’s Heartfelt Vow',
    story: [
      'Among the five Pandava brothers, the mighty Bhimasena loved fasting with his family, yet his immense inner digestive fire made it nearly impossible for him to skip meals twenty-four times a year.',
      'Humbly approaching Sage Vyasa, Bhima asked if there were one single fast that could capture the devotion and merit of all the Ekadashis combined.',
      'Vyasa smiled and revealed Pandava Nirjala Ekadashi: by fasting from both food and water (for those physically able) from sunrise to the next sunrise in devotion to Lord Krishna, one attains the spiritual fruit of every Ekadashi of the entire year.',
    ],
    puranaSource: 'Brahma-vaivarta Purana',
    spiritualSignificance:
      'Known affectionately as Bhimaseni or Pandava Ekadashi. Always prioritize health and safety—seniors, children, or anyone with medical needs may observe a standard fruit/water fast instead.',
    observanceTips: [
      'Traditionally observed without food or water, only if your health safely permits; otherwise take water/fruits as needed.',
      'Offer cool drinking water or charity to help beat the summer heat.',
      PARANA_TIP,
    ],
  },
  {
    id: 'yogini-ekadashi-2027',
    name: 'Yogini Ekadashi',
    date: '2027-06-30',
    month: 'Ashadha',
    paksha: 'Krishna (Waning)',
    meaning: 'Restorer of Health & Purity',
    summary:
      'Brings healing, inner cleanliness, and relief from deep-seated karmic burdens.',
    storyTitle: 'Hemamali the Gardener of Alakapuri',
    story: [
      'Every morning in Alakapuri, the yaksha Hemamali picked fresh lotuses for Lord Kuvera’s daily worship of Shiva. One day, carried away by affection for his wife Vishalakshi, he neglected his morning service.',
      'Angered by the breach of duty, Kuvera cursed Hemamali to wander the earth afflicted with leprosy and separated from his home. Suffering in the forest, Hemamali met Sage Markandeya.',
      'The compassionate sage instructed him to observe Yogini Ekadashi with complete faith. Upon keeping the fast, Hemamali was healed, pardoned, and joyfully reunited with his beloved family.',
    ],
    puranaSource: 'Brahma-vaivarta Purana',
    spiritualSignificance:
      'Highlights the value of steady daily service and teaches that heartfelt devotion can heal even heavy consequences of negligence.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Spend a few moments renewing your commitment to daily prayer or seva.',
      PARANA_TIP,
    ],
  },
  {
    id: 'devshayani-ekadashi-2027',
    name: 'Devshayani Ekadashi',
    alternateName: 'Shayani / Ashadhi Ekadashi',
    date: '2027-07-14',
    month: 'Ashadha',
    paksha: 'Shukla (Waxing)',
    meaning: 'Lord Vishnu’s Cosmic Rest',
    summary:
      'Marks the beginning of the sacred four-month season of Chaturmasya, dedicated to deeper devotion.',
    storyTitle: 'King Mandhata and the Drought',
    story: [
      'During the reign of the saintly King Mandhata, his kingdom suffered three years of devastating drought. People grew thin and worried, asking their king how peace and rain could return.',
      'Seeking wisdom from Sage Angira, the king learned that observing Devshayani Ekadashi—when Lord Vishnu enters His meditative rest upon Sheshanaga for the four rainy months—would bring relief and auspiciousness to the land.',
      'As soon as the king and citizens sincerely honored the fast and prayers together, dark clouds gathered and nourishing rains fell across the kingdom.',
    ],
    puranaSource: 'Bhavishyottara Purana',
    spiritualSignificance:
      'Opens the four sacred months of Chaturmasya (until Prabodhini Ekadashi in November), a cherished time for intensified chanting, scripture study, and simple living.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Many devotees take a modest spiritual vow for the four months of Chaturmasya (e.g., extra daily reading or chanting).',
      PARANA_TIP,
    ],
  },
  {
    id: 'kamika-ekadashi-2027',
    name: 'Kamika Ekadashi',
    date: '2027-07-29',
    month: 'Shravana',
    paksha: 'Krishna (Waning)',
    meaning: 'Fulfiller of Righteous Aspirations',
    summary:
      'Glorifies offering tulasi leaves and ghee lamps to Lord Krishna during the sacred month of Shravana.',
    storyTitle: 'The Remorseful Villager’s Redemption',
    story: [
      'Narada Muni asked Lord Brahma to describe the glories of the Ekadashi falling in the waning half of Shravana. Brahma explained that simply hearing its glories carries tremendous purifying power.',
      'He recounted how a grieving villager, burdened after unintentionally causing the death of a brahmin during a heated dispute, sought spiritual release from every ritual and penance—yet found peace only when guided to worship Lord Sridhara on Kamika Ekadashi.',
      'With a contrite heart, the villager observed the fast and offered a ghee lamp and tulasi leaves, receiving complete forgiveness and inner calm.',
    ],
    puranaSource: 'Brahma-vaivarta Purana',
    spiritualSignificance:
      'Specially celebrates the offering of tulasi leaves and a gentle ghee lamp (diya) before Lord Krishna.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Offer a small ghee lamp and a tulasi leaf (if available) to Lord Krishna.',
      PARANA_TIP,
    ],
  },
  {
    id: 'shravana-putrada-ekadashi-2027',
    name: 'Shravana Putrada Ekadashi',
    alternateName: 'Pavitropana Ekadashi',
    date: '2027-08-12',
    month: 'Shravana',
    paksha: 'Shukla (Waxing)',
    meaning: 'Purifying Ekadashi of Family Blessings',
    summary:
      'Honors both family blessings and the sacred Pavitropana tradition of purifying devotional service.',
    storyTitle: 'King Mahijit and Sage Lomasha',
    story: [
      'King Mahijit ruled the kingdom of Mahishmati with love and fairness, yet he longed deeply for a child to inherit the throne. Consulting Sage Lomasha, the king learned of a forgotten misdeed from a previous life: turning away a thirsty cow and calf from a pond.',
      'The sage instructed the king, his queen, and the loyal citizens to observe Shravana Putrada Ekadashi and share its spiritual merit with complete sincerity.',
      'Moved by their collective devotion, Lord Krishna blessed the kingdom with a noble, luminous prince who carried forward the royal lineage in goodness.',
    ],
    puranaSource: 'Bhavishya Purana',
    spiritualSignificance:
      'In ISKCON, this day is also observed as Pavitropana Ekadashi—symbolically offering woven cotton strands (pavitrakas) to purify any unintentional lapses in the year’s worship.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'A wonderful day for families to pray together and offer gratitude before Lord Krishna.',
      PARANA_TIP,
    ],
  },
  {
    id: 'aja-ekadashi-2027',
    name: 'Aja Ekadashi',
    alternateName: 'Annada Ekadashi',
    date: '2027-08-28',
    month: 'Bhadrapada',
    paksha: 'Krishna (Waning)',
    meaning: 'The Unborn Lord’s Ekadashi',
    summary:
      'Sustains truthfulness and unwavering faith during life’s hardest trials.',
    storyTitle: 'King Harishchandra’s Trial of Truth',
    story: [
      'Famous across the ages for never uttering a lie, King Harishchandra gave away his entire kingdom to honor a promise, enduring heartbreaking separation from his wife and son while serving humbly in a distant town.',
      'Worn down by grief and poverty, the truthful king encountered the compassionate Sage Gautama, who taught him to observe Aja Ekadashi—worshipping Lord Hrishikesha with fasting and prayer.',
      'Through the power of his truthfulness and the Ekadashi vow, the king’s sorrow lifted, his family was restored, and his kingdom prospered once more.',
    ],
    puranaSource: 'Brahma-vaivarta Purana',
    spiritualSignificance:
      'Reminds devotees right after Janmashtami that honesty and steady devotion carry us through even the darkest seasons of life.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Honors integrity and truthfulness in thought, word, and action.',
      PARANA_TIP,
    ],
  },
  {
    id: 'parivartini-ekadashi-2027',
    name: 'Parivartini Ekadashi',
    alternateName: 'Parsva / Vamana Ekadashi',
    date: '2027-09-10',
    month: 'Bhadrapada',
    paksha: 'Shukla (Waxing)',
    meaning: 'Lord Vishnu Turns on His Side',
    summary:
      'Midpoint of Chaturmasya, honoring Lord Vamanadeva and turning one’s heart more fully toward God.',
    storyTitle: 'King Bali’s Complete Surrender',
    story: [
      'During the sacred midpoint of the four-month rest, Lord Vishnu gently turns from His left side to His right side upon Sheshanaga—celebrated as Parivartini or Parsva Ekadashi.',
      'It is closely connected to the story of King Bali, who had conquered the three worlds yet gladly offered all his land—and finally his very head—when Lord Krishna appeared as the humble dwarf brahmana Vamanadeva asking for just three paces.',
      'Bali’s complete surrender so moved the Lord that Vishnu Himself pledged to stand ever present as the guardian of Bali’s palace.',
    ],
    puranaSource: 'Brahma-vaivarta Purana',
    spiritualSignificance:
      'Teaches that letting go of ego and offering everything in humility brings the Lord closer than any conquest or possession.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Read or listen to the pastime of Lord Vamanadeva and King Bali in Srimad Bhagavatam Canto 8.',
      PARANA_TIP,
    ],
  },
  {
    id: 'indira-ekadashi-2027',
    name: 'Indira Ekadashi',
    date: '2027-09-26',
    month: 'Ashwin',
    paksha: 'Krishna (Waning)',
    meaning: 'Blessings for Ancestors',
    summary:
      'Observed during Pitru Paksha to pray for the spiritual peace and elevation of departed loved ones.',
    storyTitle: 'King Indrasena and His Father’s Dream',
    story: [
      'While ruling Mahishmati righteously, King Indrasena received an urgent message from his late father via the wandering sage Narada: because of a broken vow in life, his father remained stuck in the realm of Yamaraja.',
      'Narada instructed King Indrasena to observe Indira Ekadashi with fasting, vigil, and charity, humbly offering the spiritual merit for his father’s release.',
      'Following the sage’s guidance completely, King Indrasena watched as heavenly flowers showered down and his father ascended peacefully in a radiant chariot toward the spiritual realm.',
    ],
    puranaSource: 'Brahma-vaivarta Purana',
    spiritualSignificance:
      'One of the most loving ways in the Vedic tradition to honor parents and ancestors with selfless prayer and devotion.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Offer a prayer or candle/lamp in grateful remembrance of departed elders and ancestors.',
      PARANA_TIP,
    ],
  },
  {
    id: 'papankusha-ekadashi-2027',
    name: 'Papankusha Ekadashi',
    alternateName: 'Pashankusha Ekadashi',
    date: '2027-10-10',
    month: 'Ashwin',
    paksha: 'Shukla (Waxing)',
    meaning: 'The Goad That Restrains Wrongdoing',
    summary:
      'Checks harmful impulses and gently guides the mind back toward Lord Padmanabha.',
    storyTitle: 'Krodhana the Hunter’s Lasting Change',
    story: [
      'In the Vindhya mountains lived a cruel hunter named Krodhana who spent decades harming innocent creatures. As old age approached, deep fear and regret seized his heart.',
      'Seeking refuge at the hermitage of Sage Angira, he begged to know how someone so fallen could find redemption. The sage lovingly instructed him to observe Papankusha Ekadashi by fasting and praying to Lord Padmanabha.',
      'Sincere surrender transformed Krodhana’s destiny, lifting him free from his past mistakes into a realm of peace.',
    ],
    puranaSource: 'Brahma-vaivarta Purana',
    spiritualSignificance:
      'Like an elephant goad (ankusha) gently keeping a mighty elephant on the path, remembrance of Lord Krishna helps steer a restless mind toward goodness.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Spend quiet time in mantra meditation to steady and calm the mind.',
      PARANA_TIP,
    ],
  },
  {
    id: 'rama-ekadashi-2027',
    name: 'Rama Ekadashi',
    date: '2027-10-25',
    month: 'Kartik',
    paksha: 'Krishna (Waning)',
    meaning: 'Ekadashi of Auspicious Fortune (Damodar Month)',
    summary:
      'Falls during sacred Damodar Month right before Diwali, bringing spiritual light and grace.',
    storyTitle: 'Princess Chandrabhaga and Shobhana',
    story: [
      'King Muchukunda’s devout daughter Chandrabhaga married Prince Shobhana, who was physically frail yet eager to honor his father-in-law’s strict rule of observing every Ekadashi.',
      'When Rama Ekadashi arrived, Shobhana chose to keep the fast with courage, though exhaustion took his life by morning. Through the merit of his sincere vow, he attained a glorious city atop Mount Mandara, though it lacked lasting stability.',
      'Hearing of this, Chandrabhaga lovingly dedicated the merit of her lifelong Ekadashi observances to her husband, making his home radiant, eternal, and filled with joy.',
    ],
    puranaSource: 'Brahma-vaivarta Purana',
    spiritualSignificance:
      'A luminous highlight of Kartik / Damodar Month just days before Diwali and Govardhan Puja. Ideal for offering a ghee lamp and singing Damodarastakam.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Offer a ghee lamp and sing the Damodarastakam prayers in the evening.',
      PARANA_TIP,
    ],
  },
  {
    id: 'prabodhini-ekadashi-2027',
    name: 'Prabodhini Ekadashi',
    alternateName: 'Utthana / Devutthana Ekadashi',
    date: '2027-11-08',
    month: 'Kartik',
    paksha: 'Shukla (Waxing)',
    meaning: 'Lord Vishnu’s Awakening (Damodar Month)',
    summary:
      'Culmination of Chaturmasya in sacred Kartik—celebrates renewed spiritual energy and auspicious beginnings.',
    storyTitle: 'The Awakening of Cosmic Auspiciousness',
    story: [
      'After four peaceful months of contemplative Chaturmasya, Lord Vishnu awakens from His meditative slumber on Prabodhini Ekadashi, ushering in a season of joyous celebrations, weddings, and renewed spiritual vitality.',
      'When Lord Brahma asked for the highest measure of this day’s glory, Lord Krishna explained that keeping a single vigil with kirtan, lamp offerings, and heartfelt prayer during Kartik elevates the heart beyond material anxieties.',
      'Devotees across the world joyfully decorate their homes and altars with lamps and honor Tulasi-Saligrama Vivaha around this sacred time.',
    ],
    puranaSource: 'Skanda Purana',
    spiritualSignificance:
      'One of the crown jewels of Damodar Month, marking the awakening of devotion and the grand conclusion of Chaturmasya vows.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Offer lamps to Lord Damodara and sing Damodarastakam with family and community.',
      PARANA_TIP,
    ],
  },
  {
    id: 'utpanna-ekadashi-2027',
    name: 'Utpanna Ekadashi',
    date: '2027-11-24',
    month: 'Margashirsha',
    paksha: 'Krishna (Waning)',
    meaning: 'The Appearance Day of Ekadashi Devi',
    summary:
      'Honors the birth of Ekadashi Devi herself—the sacred embodiment of Lord Krishna’s spiritual potency.',
    storyTitle: 'The Appearance of Goddess Ekadashi',
    story: [
      'Long ago, the ferocious demon Mura seized control of the heavenly realms and exhausted the gods, until they fled to Lord Vishnu for shelter. After a fierce battle lasting thousands of celestial years, Lord Vishnu entered a cave to rest.',
      'Seeing Mura creep forward to strike the resting Lord, a dazzling divine maiden emerged directly from Lord Vishnu’s transcendental body. Armed with radiant spiritual power, she effortlessly defeated Mura.',
      'Overjoyed, Lord Vishnu named her Ekadashi Devi and granted her greatest wish: that anyone who fasts with love on her appearance day be freed from illusion and drawn tenderly toward Him.',
    ],
    puranaSource: 'Bhavishyottara Purana',
    spiritualSignificance:
      'Traditionally considered the most auspicious day to begin observing Ekadashi vrats for the first time.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Offer gratitude to Ekadashi Devi as the helper of all bhakti practitioners.',
      PARANA_TIP,
    ],
  },
  {
    id: 'mokshada-ekadashi-2027',
    name: 'Mokshada Ekadashi',
    date: '2027-12-09',
    month: 'Margashirsha',
    paksha: 'Shukla (Waxing)',
    meaning: 'Bestower of Liberation (Gita Jayanti)',
    summary:
      'Falls on the very same sacred day as Gita Jayanti—when Lord Krishna spoke the Bhagavad-Gita.',
    storyTitle: 'King Vaikhanasa’s Prayer for His Father',
    story: [
      'The gentle King Vaikhanasa ruled Champaka like a loving father to his citizens. One night he dreamt vividly that his late father was suffering in a dark realm, calling out for spiritual rescue.',
      'Filled with sorrow, the king sought guidance from the forest sages, who advised him to observe Mokshada Ekadashi—falling on the very day Lord Krishna imparted the immortal wisdom of the Bhagavad-Gita on Kurukshetra.',
      'When King Vaikhanasa offered the merit of his fast with pure devotion, his father was immediately freed from suffering and rose peacefully toward liberation.',
    ],
    puranaSource: 'Brahmanda Purana',
    spiritualSignificance:
      'Double-blessed in 2027 as it coincides with Gita Jayanti (December 9)! Reading or sharing even a few verses of the Bhagavad-Gita makes this day profoundly meaningful.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Read a chapter (or favorite verses) of the Bhagavad-Gita to celebrate Gita Jayanti.',
      PARANA_TIP,
    ],
  },
  {
    id: 'saphala-ekadashi-dec-2027',
    name: 'Saphala Ekadashi',
    date: '2027-12-23',
    month: 'Pausha',
    paksha: 'Krishna (Waning)',
    meaning: 'The Fruitful Ekadashi',
    summary:
      'Closes the 2027 calendar with grace, turning sincere spiritual vows into lasting fulfillment.',
    storyTitle: 'The Transformation of Prince Lumpaka',
    story: [
      'King Mahishmata ruled the prosperous kingdom of Champavati, yet his eldest son Lumpaka lived recklessly and disrespected the saintly and devout. Grief-stricken, the king exiled Lumpaka to the forest.',
      'Cold and starving under a great banyan tree on the night before Saphala Ekadashi, Lumpaka gathered a few fallen fruits by morning and offered them sincerely at the base of the tree in surrender to Lord Narayana, unknowingly observing the fast and night vigil.',
      'Touched by even that unintended offering, Lord Krishna transformed Lumpaka’s heart. A heavenly voice restored his rightful place, and Lumpaka returned to serve his father humbly, ruling righteously as a devoted king.',
    ],
    puranaSource: 'Brahmanda Purana',
    spiritualSignificance:
      'Lord Krishna explains to Maharaja Yudhishthira that even a modest sincere offering on Saphala Ekadashi yields lasting spiritual merit and purifies past misdeeds.',
    observanceTips: [
      COMMON_OBSERVANCE_NOTE,
      'Offer fresh fruits and a ghee lamp to Lord Krishna with humility as the year draws to a close.',
      PARANA_TIP,
    ],
  },
];

export function formatEkadashiDate(ekadashi: EkadashiDay): string {
  const date = parseLocalDate(ekadashi.date);
  return `${MONTH_NAMES[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

export function formatEkadashiWeekday(ekadashi: EkadashiDay): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[parseLocalDate(ekadashi.date).getDay()];
}

export function getEkadashiGoogleCalendarUrl(ekadashi: EkadashiDay): string {
  const compact = (iso: string) => iso.replace(/-/g, '');
  const endDate = parseLocalDate(ekadashi.date);
  endDate.setDate(endDate.getDate() + 1);
  const endIso = toIsoDate(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${ekadashi.name} (Ekadashi Fast) — ${SITE_INFO.name}`,
    dates: `${compact(ekadashi.date)}/${compact(endIso)}`,
    details: `${ekadashi.meaning}\n\n${ekadashi.summary}\n\nConfirm local Halifax Parana (break-fast) time via GCal or the temple.`,
    location: SITE_INFO.address,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
