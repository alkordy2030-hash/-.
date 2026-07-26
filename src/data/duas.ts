import { DuaItem } from '../types';

export const DUA_ITEMS: DuaItem[] = [
  // Tawaf Duas (Circuit 1 to 7)
  {
    id: 'tawaf-start',
    title: 'دعاء النية والابتداء عند الحجر الأسود',
    category: 'tawaf',
    circuitOrRound: 1,
    arabic: 'بِسْمِ اللهِ وَاللهُ أَكْبَرُ، اللَّهُمَّ إِيمَانًا بِكَ، وَتَصْدِيقًا بِكِتَابِكَ، وَوَفَاءً بِعَهْدِكَ، وَاتِّبَاعًا لِسُنَّةِ نَبِيِّكَ مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ.',
    transliteration: 'Bismillahi wallahu Akbar, Allahumma imanan bika, wa tasdeeqan bikitabika, wa wafa\'an bi\'ahdika, wattiba\'an lisunnati nabiyyika Muhammadin sallallahu \'alayhi wa sallam.',
    translation: 'In the name of Allah, Allah is the Greatest. O Allah, out of faith in You, belief in Your Book, fulfillment of Your covenant, and following the Sunnah of Your Prophet Muhammad (pbuh).',
    virtue: 'يُسن عند محاذاة الحجر الأسود في بداية كل شوط مع رفع اليد اليمنى والتكبير.'
  },
  {
    id: 'tawaf-rukn-yamani',
    title: 'دعاء ما بين الركن اليماني والحجر الأسود (في كل شوط)',
    category: 'tawaf',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.',
    transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina \'adhaba an-nar.',
    translation: 'Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.',
    virtue: 'كان النبي ﷺ يكثر من هذا الدعاء العظيم بين الركن اليماني والحجر الأسود في جميع أشواطه.'
  },
  {
    id: 'tawaf-circuit-2',
    title: 'دعاء الشوط الثاني والثالث - مغفرة الذنوب',
    category: 'tawaf',
    circuitOrRound: 2,
    arabic: 'اللَّهُمَّ إنَّ هَذَا الْبَيْتَ بَيْتُكَ، وَالْحَرَمَ حَرَمُكَ، وَالأَمْنَ أَمْنُكَ، وَهَذَا مَقَامُ الْعَائِذِ بِكَ مِنَ النَّارِ. اللَّهُمَّ حَبِّبْ إِلَيْنَا الإِيمَانَ وَزَيِّنْهُ فِي قُلُوبِنَا.',
    transliteration: 'Allahumma inna hadhal-bayta baytuk, wal-harama haramuk, wal-amna amnuk. Allahumma habbib ilaynal-imana wa zayyinhu fi qulubina.',
    translation: 'O Allah, this House is Your House, this Sanctuary is Your Sanctuary, and this Peace is Your Peace. O Allah, make faith beloved to us and beautify it in our hearts.',
    virtue: 'دعاء بسؤال الأمان وتزكية القلب بالإيمان.'
  },
  {
    id: 'tawaf-circuit-4',
    title: 'دعاء الشوط الرابع والخامس - طلب الرزق والستر',
    category: 'tawaf',
    circuitOrRound: 4,
    arabic: 'اللَّهُمَّ اجْعَلْهُ حَجًّا مَبْرُورًا، وَذَنْبًا مَغْفُورًا، وَسَعْيًا مَشْكُورًا، وَتِجَارَةً لَنْ تَبُورَ، يَا عَزِيزُ يَا غَفُورُ.',
    transliteration: 'Allahummaj\'alhu hajjan mabrooran, wa dhanban maghfooran, wa sa\'yan mashkooran, wa tijaratan lan taboor, ya \'Azeezu ya Ghafoor.',
    translation: 'O Allah, make this an accepted Hajj/Umrah, forgiven sin, appreciated effort, and a trade that never perishes, O Almighty, O All-Forgiving.',
    virtue: 'دعاء قضاء الديون وطلب مغفرة الذنوب والقبول.'
  },
  {
    id: 'tawaf-circuit-6',
    title: 'دعاء الشوط السادس والسابع - الثبات والختام',
    category: 'tawaf',
    circuitOrRound: 6,
    arabic: 'اللَّهُمَّ قَنِّعْنِي بِمَا رَزَقْتَنِي، وَبَارِكْ لِي فِيهِ، وَاخْلُفْ عَلَى كُلِّ غَائِبَةٍ لِي بِخَيْرٍ. اللَّهُمَّ ارْزُقْنِي الْجَنَّةَ بَغَيْرِ حِسَابٍ.',
    transliteration: 'Allahumma qanni\'ni bima razaqtani, wa barik li feeh, wakhluf \'ala kulli gha\'ibatin li bikhayr.',
    translation: 'O Allah, make me content with what You provided me, bless it for me, and replace everything I lost with good.',
    virtue: 'سؤال القناعة والبركة والاستقامة.'
  },

  // Sa'i Duas
  {
    id: 'sai-safa-start',
    title: 'دعاء الصعود على الصفا والمروة',
    category: 'sai',
    circuitOrRound: 1,
    arabic: 'إِنَّ الصَّفَا وَالْمَروَةَ مِنْ شَعَائِرِ اللهِ.. أَبْدَأُ بِمَا بَدَأَ اللهُ بِهِ. لا إلَهَ إلاَّ اللهُ وَحْدَهُ لا شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    transliteration: 'Innas-Safa wal-Marwata min sha\'a\'irillah... Abda\'u bima bada\'allahu bih. La ilaha illallahu wahdahu la shareeka lah, lahul-mulku wa lahul-hamdu wa huwa \'ala kulli shay\'in qadeer.',
    translation: 'Verily, Safa and Marwah are among the symbols of Allah... I begin with what Allah began with. There is no god but Allah alone with no partner.',
    virtue: 'يقرأ عند صعود جبل الصفا والمروة متوجهاً نحو القبلة مع رفع اليدين.'
  },
  {
    id: 'sai-green-lights',
    title: 'دعاء الهرولة بين الميلين الأخضرين (للرجال)',
    category: 'sai',
    arabic: 'رَبِّ اغْفِرْ وَارْحَمْ، وَتَجَاوَزْ عَمَّا تَعْلَمْ، إِنَّكَ أَنْتَ الأَعَزُّ الأَكْرَمُ.',
    transliteration: 'Rabbighfir warham, wa tajawaz \'amma ta\'lam, innaka antal-A\'azzul-Akram.',
    translation: 'My Lord, forgive and have mercy, and pardon what You know, for You are the Most Mighty, the Most Generous.',
    virtue: 'يُسنّ للرجال الإسراع والهرولة الخفيفة (الرَّمَل) بين العلامتين الخضراوين.'
  },

  // Arafat Duas
  {
    id: 'arafat-best',
    title: 'أفضل دعاء يوم عرفة',
    category: 'arafat',
    arabic: 'لا إلهَ إِلاَّ اللهُ وَحْدَهُ لا شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    transliteration: 'La ilaha illallahu wahdahu la shareeka lah, lahul-mulku wa lahul-hamdu, wa huwa \'ala kulli shay\'in qadeer.',
    translation: 'There is no deity worthy of worship except Allah alone, without partner. To Him belongs the dominion and praise, and He is over all things Omnipotent.',
    virtue: 'خير الدعاء دعاء يوم عرفة، وخير ما قال النبي ﷺ والنبيون من قبله.'
  },

  // Rawdah / Madinah
  {
    id: 'madinah-salawat',
    title: 'الصلاة والسلام على رسول الله عند الروضة الشريفة',
    category: 'madinah',
    arabic: 'السَّلاَمُ عَلَيْكَ يَا رَسُولَ اللهِ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ، السَّلاَمُ عَلَيْكَ يَا خِيَرَةَ اللهِ مِنْ خَلْقِهِ، أَشْهَدُ أَنَّكَ بَلَّغْتَ الرِّسَالَةَ وَأَدَّيْتَ الأَمَانَةَ.',
    transliteration: 'Assalamu \'alayka ya Rasoolallah wa rahmatullahi wa barakatuh. Assalamu \'alayka ya khiyaratallahi min khalqih.',
    translation: 'Peace and blessings be upon you, O Messenger of Allah. I bear witness that you delivered the message and fulfilled the trust.',
    virtue: 'السلام على النبي الكريم ﷺ والأنس بقربه بالمسجد النبوي والروضة الشريفة.'
  }
];
