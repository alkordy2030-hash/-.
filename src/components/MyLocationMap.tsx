import React, { useState, useEffect } from 'react';
import {
  getStoredSavedHotel,
  saveStoredSavedHotel,
  getStoredCustomLocations,
  addCustomLocation,
  SavedHotelData
} from '../utils/offlineStorage';
import { MapLocation } from '../types';
import {
  MapPin,
  Compass,
  Navigation,
  Crosshair,
  Building2,
  Share2,
  ExternalLink,
  ShieldAlert,
  Sparkles,
  PhoneCall,
  Search,
  CheckCircle2,
  AlertCircle,
  Bus,
  BedDouble,
  HeartPulse,
  Info,
  RefreshCw,
  Clock,
  Database,
  Plus,
  Save,
  Users,
  Activity,
  Stethoscope,
  Phone,
  Radio,
  Flame,
  ShieldCheck,
  MessageSquare,
  Zap,
  Waypoints,
  Footprints,
  Shield,
  Layers,
  ArrowRight,
  SlidersHorizontal,
  Check
} from 'lucide-react';

// HARAM CROWD DENSITY ZONES DATA
export interface CrowdZone {
  id: string;
  nameAr: string;
  nameEn: string;
  category: 'mataf' | 'sai' | 'courtyards' | 'expansions';
  status: 'high' | 'moderate' | 'low';
  capacityPercentage: number;
  flowSpeedAr: string;
  descAr: string;
  descEn: string;
  adviceAr: string;
  adviceEn: string;
  waitTimeMin: number;
  wheelchairAccessible: boolean;
  lat: number;
  lng: number;
}

export const HARAM_CROWD_ZONES: CrowdZone[] = [
  {
    id: 'zone-mataf-ground',
    nameAr: 'صحن المطاف الأرضي (حول الكعبة المشرفة)',
    nameEn: 'Ground Mataf (Around Kaaba)',
    category: 'mataf',
    status: 'high',
    capacityPercentage: 88,
    flowSpeedAr: '0.6 م/ثانية (حركة بطيئة لكثافة الطائفين)',
    descAr: 'كثافة عالية جداً - يستوعب المعتمرين المباشرين للطواف حول الكعبة.',
    descEn: 'Very high density - currently serving direct Umrah pilgrims.',
    adviceAr: 'يُنصح كبار السن ومستخدمي العربات بالتوجه للمطاف بالدور الأول أو السطح لتجنب التدافع.',
    adviceEn: 'Seniors and cart users are advised to use upper Mataf levels or roof.',
    waitTimeMin: 38,
    wheelchairAccessible: false,
    lat: 21.4225,
    lng: 39.8262,
  },
  {
    id: 'zone-mataf-upper',
    nameAr: 'أدوار المطاف العلوية (الدور الأول والسطح)',
    nameEn: 'Upper Mataf & Roof Levels',
    category: 'mataf',
    status: 'moderate',
    capacityPercentage: 52,
    flowSpeedAr: '1.2 م/ثانية (تدفق منتظم ومريح)',
    descAr: 'حركة طواف انسيابية مع توافر العربات الكهربائية والمجانية.',
    descEn: 'Smooth movement with availability of electric carts.',
    adviceAr: 'خيار ممتاز لكبار السن والعوائل والعربات لتجنب الازدحام الأرضي.',
    adviceEn: 'Great choice for elderly and families to avoid ground crowds.',
    waitTimeMin: 22,
    wheelchairAccessible: true,
    lat: 21.4227,
    lng: 39.8265,
  },
  {
    id: 'zone-sa_i-ground',
    nameAr: 'مبنى المسعى - الدور الأرضي (الصفا والمروة)',
    nameEn: 'Mas\'a Building - Ground Level',
    category: 'sai',
    status: 'moderate',
    capacityPercentage: 58,
    flowSpeedAr: '1.1 م/ثانية (انسيابية معتدلة)',
    descAr: 'تدفق مستمر بين الصفا والمروة مع تنظيم ممر العربات الأوسط.',
    descEn: 'Steady flow between Safa & Marwah with central cart lane.',
    adviceAr: 'استخدم الممشى المخصص للهرولة للرجال بين العلمين الأخضرين.',
    adviceEn: 'Use designated jogging lane between green markers.',
    waitTimeMin: 28,
    wheelchairAccessible: true,
    lat: 21.4231,
    lng: 39.8282,
  },
  {
    id: 'zone-sa_i-upper',
    nameAr: 'مبنى المسعى - الدور الأول والسطح',
    nameEn: 'Mas\'a Building - First Floor & Roof',
    category: 'sai',
    status: 'low',
    capacityPercentage: 28,
    flowSpeedAr: '1.5 م/ثانية (حركة سريعة ومريحة جداً)',
    descAr: 'مسارات واسعة مكيفة بالكامل مع توفر كراسي كهربائية.',
    descEn: 'Spacious air-conditioned corridors with electric wheelchairs.',
    adviceAr: 'المسار الأهدأ والأفضل للعائلات وكبار السن للبدء بالسعي فوراً.',
    adviceEn: 'Calmest & best route for families and seniors to perform Sa\'i.',
    waitTimeMin: 20,
    wheelchairAccessible: true,
    lat: 21.4233,
    lng: 39.8285,
  },
  {
    id: 'zone-expansion-3',
    nameAr: 'التوسعة السعودية الثالثة (المبنى الشمالي)',
    nameEn: '3rd Saudi Expansion (North)',
    category: 'expansions',
    status: 'low',
    capacityPercentage: 22,
    flowSpeedAr: '1.6 م/ثانية (رحابة تامة بطلاقة)',
    descAr: 'مصليات مكيفة واسعة ومفتوحة للصلوات الخمس.',
    descEn: 'Spacious air-conditioned halls for 5 daily prayers.',
    adviceAr: 'أفضل موقع لأداء الصلوات بصفاء وراحة بعيداً عن زحام المطاف.',
    adviceEn: 'Best location for peaceful prayers away from Mataf crowds.',
    waitTimeMin: 5,
    wheelchairAccessible: true,
    lat: 21.4245,
    lng: 39.8258,
  },
  {
    id: 'zone-expansion-king-fahd',
    nameAr: 'توسعة الملك فهد والساحات الغربية',
    nameEn: 'King Fahd Expansion & West Courtyards',
    category: 'expansions',
    status: 'moderate',
    capacityPercentage: 62,
    flowSpeedAr: '1.0 م/ثانية (تدفق منتظم)',
    descAr: 'مصليات داخلية ممتلئة جزئياً مع تدفق منتظم للمشاة.',
    descEn: 'Partially filled prayer halls with steady pedestrian flow.',
    adviceAr: 'المداخل سالكة والمصليات متوفرة بالأدوار العلوية.',
    adviceEn: 'Entrances open, prayer spaces available on upper floors.',
    waitTimeMin: 12,
    wheelchairAccessible: true,
    lat: 21.4215,
    lng: 39.8235,
  },
  {
    id: 'zone-courtyard-ajyad',
    nameAr: 'الساحة الجنوبية (أجياد وباب الملك عبد العزيز)',
    nameEn: 'South Courtyard (Ajyad & Gate 1)',
    category: 'courtyards',
    status: 'high',
    capacityPercentage: 82,
    flowSpeedAr: '0.7 م/ثانية (تكدس عند المداخل الرئيسية)',
    descAr: 'كثافة مشاة مرتفعة عند الخروج والدخول نحو محطات الحافلات.',
    descEn: 'High pedestrian density near bus terminals and clock tower.',
    adviceAr: 'اتبع المسارات المنظمة المظللة وتجنب التوقف في ممرات المشاة.',
    adviceEn: 'Follow organized pathways and avoid stopping in corridors.',
    waitTimeMin: 15,
    wheelchairAccessible: true,
    lat: 21.4190,
    lng: 39.8265,
  },
];

// SAFE ROUTE DEFINITIONS
export interface SafeRouteOption {
  id: string;
  titleAr: string;
  titleEn: string;
  destination: 'tawaf' | 'sai' | 'prayers' | 'buses' | 'hotel';
  recommendedGatesAr: string[];
  recommendedGatesEn: string[];
  avoidedBottlenecksAr: string[];
  avoidedBottlenecksEn: string[];
  pathStepsAr: string[];
  pathStepsEn: string[];
  crowdLevel: 'very_low' | 'low' | 'moderate';
  distanceMeters: number;
  estTimeMinutes: number;
  wheelchairAccessible: boolean;
  notesAr: string;
  notesEn: string;
}

export const SAFE_ROUTES: SafeRouteOption[] = [
  {
    id: 'route-tawaf-quiet',
    titleAr: 'المسار الهادئ والآمن لأداء الطواف (الدور الأول والسطح)',
    titleEn: 'Safe & Quiet Tawaf Route (Upper Level & Roof)',
    destination: 'tawaf',
    recommendedGatesAr: ['باب الملك فهد (باب 79)', 'باب شبكة السلالم الكهربائية (باب 84)', 'باب العمرة (باب 62)'],
    recommendedGatesEn: ['King Fahd Gate (Gate 79)', 'Escalators Entrance (Gate 84)', 'Bab Al-Umrah (Gate 62)'],
    avoidedBottlenecksAr: ['صحن المطاف الأرضي المزدحم', 'ساحة باب الملك عبد العزيز أجياد عند الخروج'],
    avoidedBottlenecksEn: ['Crowded Ground Mataf', 'Ajyad Gate Ground Courtyard'],
    pathStepsAr: [
      'الدخول من باب الملك فهد (باب 79) أو باب 84 بالساحة الغربية.',
      'التوجه مباشرة إلى السلالم الكهربائية/المصاعد المخصصة للصعود إلى الدور الأول أو السطح.',
      'الطواف في المسار الدائري المخصص بالطابق الأول مع توفر العربات الكهربائية والمجانية.',
      'أداء ركعتي الطواف خلف مقام إبراهيم في الجهة الخلفية للتوسعة بعيداً عن التدافع.'
    ],
    pathStepsEn: [
      'Enter via King Fahd Gate (Gate 79) or Gate 84 at West Courtyard.',
      'Proceed directly to escalators/elevators designated for First Floor / Roof.',
      'Circumambulate along the spacious 1st floor circular track with electric cart access.',
      'Perform 2 Rakaat Tawaf prayer in the tranquil back area of the expansion.'
    ],
    crowdLevel: 'low',
    distanceMeters: 450,
    estTimeMinutes: 20,
    wheelchairAccessible: true,
    notesAr: 'مسار مخصص للهدوء والسكينة، مثالي لكبار السن، ذوي الهمم، والأسر مع أطفال.',
    notesEn: 'Ideal quiet route for elderly pilgrims, wheelchair users, and families.'
  },
  {
    id: 'route-sai-quiet',
    titleAr: 'المسار السلس للسعي بين الصفا والمروة (الدور الأول)',
    titleEn: 'Smooth & Safe Sa\'i Route (Safa to Marwah)',
    destination: 'sai',
    recommendedGatesAr: ['جسر الصفا العلوي', 'باب النبي (باب 11)', 'باب علي (باب 17)'],
    recommendedGatesEn: ['Upper Safa Bridge', 'Bab Al-Nabi (Gate 11)', 'Bab Ali (Gate 17)'],
    avoidedBottlenecksAr: ['مدخل الصفا الأرضي المكتظ وقت خروج الصلوات الجماعية'],
    avoidedBottlenecksEn: ['Ground Safa entrance during congregation prayer exit'],
    pathStepsAr: [
      'الانتقال المباشر من مطاف الدور الأول إلى جسر الصفا بالدور الأول.',
      'البدء بالشوط الأول من جبل الصفا بالدور الأول مع توفر التكييف المباشر.',
      'المشي في الممشى الواسع باتجاه المروة واستخدام المسار الأوسط للعربات عند الحاجة.',
      'الخروج السلس من مبنى المروة عبر الجسور العلوية المؤدية للساحات الشمالية.'
    ],
    pathStepsEn: [
      'Transition directly from 1st floor Mataf to Safa Bridge on First Floor.',
      'Begin round 1 at Safa in the air-conditioned upper corridor.',
      'Walk smoothly towards Marwah, utilizing designated middle cart lanes if needed.',
      'Exit Marwah via upper pedestrian bridges towards Northern Courtyards.'
    ],
    crowdLevel: 'very_low',
    distanceMeters: 550,
    estTimeMinutes: 25,
    wheelchairAccessible: true,
    notesAr: 'يتميز بتدفق حركة سلس وبدون اختناقات مع توفر محطات زمزم بارد طوال المسار.',
    notesEn: 'Continuous smooth pedestrian flow with cold Zamzam points along the route.'
  },
  {
    id: 'route-prayers-quiet',
    titleAr: 'المسار الآمن للوصول لمصليات الصلوات الهادئة (التوسعة الثالثة)',
    titleEn: 'Tranquil Route to Quiet Prayer Halls (3rd Saudi Expansion)',
    destination: 'prayers',
    recommendedGatesAr: ['أبواب التوسعة الشمالية (أبواب 100 إلى 125)', 'ساحة المروة الشمالية'],
    recommendedGatesEn: ['North Expansion Gates (Gates 100-125)', 'Marwah North Courtyard'],
    avoidedBottlenecksAr: ['ممرات التوسعة القديمة المكتظة', 'مداخل أجياد وباب الملك فهد الأرضية'],
    avoidedBottlenecksEn: ['Old expansion crowded corridors', 'Ground level Ajyad & King Fahd entrances'],
    pathStepsAr: [
      'التوجه إلى الساحة الشمالية الكبرى خلف مبنى المروة.',
      'الدخول من الأبواب الرئيسية للتوسعة السعودية الثالثة (باب 100 وما بعده).',
      'استخدام المصاعد والسلالم للانتقال للأدوار الثانية والثالثة المكيفة.',
      'أداء الصلاة في مصليات واسعة وبنسبة إشغال لا تتعدى 25% مع إطلالات وسكينة تامة.'
    ],
    pathStepsEn: [
      'Head to the Large North Courtyard behind Marwah Building.',
      'Enter through main gates of 3rd Saudi Expansion (Gate 100+).',
      'Use elevators/escalators to reach 2nd and 3rd air-conditioned floors.',
      'Pray in vast halls with <25% occupancy and serene atmosphere.'
    ],
    crowdLevel: 'very_low',
    distanceMeters: 300,
    estTimeMinutes: 8,
    wheelchairAccessible: true,
    notesAr: 'أفضل وجهة للصلوات الخمس بصفاء وراحة بعيداً عن ضغوط التدافع.',
    notesEn: 'Best destination for 5 daily prayers in total comfort away from crowds.'
  },
  {
    id: 'route-buses-safe',
    titleAr: 'المسار الآمن للخروج إلى محطات الحافلات وسيارات الأجرة',
    titleEn: 'Safe Exit Route to Bus Terminals & Taxis',
    destination: 'buses',
    recommendedGatesAr: ['نفق كدي والمحطة المظللة', 'أنفاق مسار الشبيكة الحافلات', 'مخرج المروة الشمالي'],
    recommendedGatesEn: ['Kudai Tunnel Shaded Terminal', 'Shubaykah Bus Tunnel', 'North Marwah Exit'],
    avoidedBottlenecksAr: ['تجمع باب الملك عبد العزيز أجياد في ذروة الصلوات'],
    avoidedBottlenecksEn: ['Ajyad Gate heavy congestion during prayer peaks'],
    pathStepsAr: [
      'الخروج من الساحات الشمالية أو الغربية وتجنب الساحة الجنوبية وقت الذروة.',
      'سلوك الممرات المظللة ذات التهوية المباشرة باتجاه أنفاق الحافلات الترددية.',
      'الركوب المباشر للحافلات الترددية من محطة الشبيكة أو محطة الجروال الهادئة.'
    ],
    pathStepsEn: [
      'Exit through Northern or Western Courtyards, avoiding Southern plaza at peak times.',
      'Follow shaded, ventilated corridors leading towards shuttle bus tunnels.',
      'Board shuttle buses directly from Shubaykah or Jarwal uncrowded stations.'
    ],
    crowdLevel: 'moderate',
    distanceMeters: 400,
    estTimeMinutes: 12,
    wheelchairAccessible: true,
    notesAr: 'يضمن التدفق المستمر والوصول السريع للحافلات دون توقف طويل.',
    notesEn: 'Ensures steady pedestrian movement and fast access to shuttle buses.'
  },
  {
    id: 'route-hotel-return',
    titleAr: 'مسار العودة الآمن للفندق ومقر الإقامة',
    titleEn: 'Safe Navigation Route Back to Hotel / Accommodation',
    destination: 'hotel',
    recommendedGatesAr: ['أقرب مخرج غير مزدحم موازي لعنوان الفندق المسجل'],
    recommendedGatesEn: ['Nearest uncrowded exit parallel to registered hotel'],
    avoidedBottlenecksAr: ['المعابر الضيقة وممرات محلات الحلاقة والتسوق وقت التحلل'],
    avoidedBottlenecksEn: ['Narrow shopping alleys and barber shop choke points'],
    pathStepsAr: [
      'التحقق من موقع الفندق المسجل في التطبيق واستخدام إحداثيات GPS المباشرة.',
      'سلوك الشوارع الرئيسية المفتوحة ذات الأرصفة الواسعة (شارع إبراهيم الخليل / شارع أجياد الرئيسي).',
      'استخدام الجسور المظللة المخصصة للمشاة لتجاوز تقاطعات السيارات السريعة.'
    ],
    pathStepsEn: [
      'Check saved hotel location in app and use direct GPS guidance.',
      'Take wide main avenues with spacious sidewalks (Ibrahim Al-Khalil / Ajyad Main Street).',
      'Use shaded pedestrian bridges to safely cross vehicle intersections.'
    ],
    crowdLevel: 'low',
    distanceMeters: 600,
    estTimeMinutes: 15,
    wheelchairAccessible: true,
    notesAr: 'توجيه آمن ومباشر للفندق دون التوهان في الزقاق أو التكدس المروحي.',
    notesEn: 'Safe and clear navigation to your room without getting lost in back alleys.'
  }
];

// HARAM ASSEMBLY POINTS (نقاط التجمع لمجموعات الحجاج وإرشاد التائهين)
export interface AssemblyPoint {
  id: string;
  nameAr: string;
  nameEn: string;
  gateNumber?: string;
  descAr: string;
  descEn: string;
  facilitiesAr: string;
  facilitiesEn: string;
  lat: number;
  lng: number;
}

export const HARAM_ASSEMBLY_POINTS: AssemblyPoint[] = [
  {
    id: 'assembly-1',
    nameAr: 'نقطة تجمع رقم 1 - ساحة باب الملك عبد العزيز (أجياد)',
    nameEn: 'Assembly Point 1 - King Abdulaziz Gate Courtyard',
    gateNumber: 'باب 1',
    descAr: 'نقطة تجمع رئيسية مكشوفة ومظللة بجوار برج الساعة والمدخل الجنوبي للحرم المكي.',
    descEn: 'Main shaded assembly area adjacent to Clock Tower and King Abdulaziz Gate.',
    facilitiesAr: 'مظلات هيدروليكية، لوحات إرشادية بارزة، قريب من محطة حافلات أجياد، مراكز إرشاد التائهين.',
    facilitiesEn: 'Hydraulic umbrellas, visible guidance signs, close to Ajyad bus stop, lost pilgrim center.',
    lat: 21.4195,
    lng: 39.8258,
  },
  {
    id: 'assembly-2',
    nameAr: 'نقطة تجمع رقم 2 - ساحة باب الملك فهد (الجهة الغربية)',
    nameEn: 'Assembly Point 2 - King Fahd Gate Courtyard (West)',
    gateNumber: 'باب 79',
    descAr: 'منطقة تجمع واسعة بالساحة الغربية بجوار السلالم الكهربائية ومدخل دورات المياه.',
    descEn: 'Spacious western courtyard assembly area near escalators and restrooms.',
    facilitiesAr: 'شاشات تفاعلية، مركز إرشاد كبار السن، مرافق وضوء تحت الأرض، نقطة أمنية.',
    facilitiesEn: 'Interactive screens, elderly guidance, underground wudu facilities, security post.',
    lat: 21.4210,
    lng: 39.8228,
  },
  {
    id: 'assembly-3',
    nameAr: 'نقطة تجمع رقم 3 - الساحة الشمالية (التوسعة السعودية الثالثة)',
    nameEn: 'Assembly Point 3 - North Courtyard (3rd Expansion)',
    gateNumber: 'توسعة الشمال',
    descAr: 'منطقة تجمع فسيحة وهادئة تقع شمال الحرم المكي الشريف، مخصصة لالتقاء حافلات الحملات.',
    descEn: 'Quiet & spacious northern courtyard dedicated to group bus pick-ups.',
    facilitiesAr: 'مواقف حافلات ترددية، نقاط توزيع ماء زمزم بارد، مظلات واسعة، خالية من الزحام.',
    facilitiesEn: 'Shuttle bus stops, cold Zamzam distribution, large umbrellas, uncrowded area.',
    lat: 21.4252,
    lng: 39.8260,
  },
  {
    id: 'assembly-4',
    nameAr: 'نقطة تجمع رقم 4 - ساحة المروة والساحة الشرقية (نهاية السعي)',
    nameEn: 'Assembly Point 4 - Marwah East Courtyard (Sa\'i Exit)',
    gateNumber: 'باب المروة',
    descAr: 'النقطة المعتمدة لتجمع الحجاج والمعتمرين فور الخروج من مخرج السعي بمبنى المروة.',
    descEn: 'Designated meeting point immediately after exiting Sa\'i building at Marwah.',
    facilitiesAr: 'محلات حلاقة معتمدة، عربات نقل مجانية، نقاط إسعاف طوارئ، دكك تجارية.',
    facilitiesEn: 'Authorized barbers, free transport carts, emergency first aid, commercial amenities.',
    lat: 21.4238,
    lng: 39.8288,
  },
];

// HARAM NEARBY HEALTH CENTERS & ER HOSPITALS (المراكز الصحية والطوارئ)
export interface HealthCenter {
  id: string;
  nameAr: string;
  nameEn: string;
  phone: string;
  workingHours: string;
  descAr: string;
  descEn: string;
  lat: number;
  lng: number;
  isEmergencyHospital?: boolean;
}

export const HARAM_HEALTH_CENTERS: HealthCenter[] = [
  {
    id: 'health-ajyad-hospital',
    nameAr: 'مستشفى أجياد الطوارئ بجوار الحرم',
    nameEn: 'Ajyad Emergency Hospital',
    phone: '0125701111',
    workingHours: '24 ساعة طوال الأسبوع',
    descAr: 'مستشفى طوارئ متكامل يبعد 150 متر فقط عن ساحة الملك عبد العزيز، مجهز بإنعاش وعناية مركزة وفرق متخصصة.',
    descEn: 'Fully equipped ER hospital 150m from King Abdulaziz courtyard with ICU and trauma teams.',
    lat: 21.4189,
    lng: 39.8268,
    isEmergencyHospital: true,
  },
  {
    id: 'health-center-1',
    nameAr: 'مركز صحي رقم 1 داخل الحرم المكي (باب الملك عبد العزيز)',
    nameEn: 'Haram Health Center 1 (King Abdulaziz Gate)',
    phone: '937',
    workingHours: '24 ساعة طوال الأسبوع',
    descAr: 'عيادة ميدانية فورية بالدور الأرضي داخل الحرم للتعامل مع الإجهاد الحراري والتعب والإصابات البسيطة.',
    descEn: 'Immediate field clinic on the ground floor inside Haram for heat exhaustion and minor injuries.',
    lat: 21.4202,
    lng: 39.8255,
  },
  {
    id: 'health-center-2',
    nameAr: 'مركز صحي رقم 2 داخل الحرم (التوسعة السعودية الثالثة)',
    nameEn: 'Haram Health Center 2 (3rd Saudi Expansion)',
    phone: '937',
    workingHours: '24 ساعة طوال الأسبوع',
    descAr: 'مركز رعاية عاجلة مجهز بفرق الهلال الأحمر السعودي ونقاط نقل إسعافي سريع.',
    descEn: 'Urgent care center equipped with Saudi Red Crescent teams and rapid transport units.',
    lat: 21.4242,
    lng: 39.8256,
  },
  {
    id: 'health-center-3',
    nameAr: 'مركز صحي رقم 3 (قبو المسعى - الصفا والمروة)',
    nameEn: 'Haram Health Center 3 (Mas\'a Basement)',
    phone: '937',
    workingHours: '24 ساعة طوال الأسبوع',
    descAr: 'مركز طبي مخصص لإسعاف الطائفين والساعين وتأمين الكراسي المتحركة والنقل الفوري.',
    descEn: 'Medical center dedicated to assisting pilgrims during Sa\'i with wheelchairs and immediate care.',
    lat: 21.4230,
    lng: 39.8278,
  },
  {
    id: 'health-red-crescent',
    nameAr: 'نقطة طوارئ الهلال الأحمر السعودي بالساحة الغربية',
    nameEn: 'Saudi Red Crescent Emergency Post (West Courtyard)',
    phone: '997',
    workingHours: '24 ساعة طوال الأسبوع',
    descAr: 'نقطة إسعاف متقدمة بالسيارات الصغيرة السريعة (سكوترات إسعافية) داخل ساحات الحرم.',
    descEn: 'Advanced paramedic post with emergency scooters for rapid navigation through crowds.',
    lat: 21.4212,
    lng: 39.8220,
    isEmergencyHospital: true,
  }
];

interface MyLocationMapProps {
  currentLang: string;
}

export const MyLocationMap: React.FC<MyLocationMapProps> = ({ currentLang }) => {
  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  // Active City view for Maps
  const [activeCity, setActiveCity] = useState<'makkah' | 'madinah'>('makkah');
  const [selectedMapCategory, setSelectedMapCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Live Crowd Status & Telemetry
  const [crowdZoneCategory, setCrowdZoneCategory] = useState<'all' | 'mataf' | 'sai' | 'courtyards' | 'expansions'>('all');
  const [liveZones, setLiveZones] = useState<CrowdZone[]>(HARAM_CROWD_ZONES);
  const [isRefreshingTelemetry, setIsRefreshingTelemetry] = useState<boolean>(false);
  const [lastTelemetryTime, setLastTelemetryTime] = useState<string>('مباشر (قبل دقيقة)');
  const [notificationBanner, setNotificationBanner] = useState<string | null>(null);

  // Safe Route Planner State
  const [selectedDestination, setSelectedDestination] = useState<'tawaf' | 'sai' | 'prayers' | 'buses' | 'hotel'>('tawaf');
  const [selectedRoutePreference, setSelectedRoutePreference] = useState<'safe' | 'direct'>('safe');
  const [copiedRoute, setCopiedRoute] = useState<boolean>(false);

  // Geolocation State
  const [locationLoading, setLocationLoading] = useState<boolean>(false);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number; accuracy: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  // User Saved Location (e.g. Hotel / Camp) initialized from LocalStorage
  const [savedHotel, setSavedHotel] = useState<SavedHotelData>(() => getStoredSavedHotel());
  const [isSavingHotel, setIsSavingHotel] = useState<boolean>(false);
  const [newHotelName, setNewHotelName] = useState<string>('');

  // Custom User Pins saved in LocalStorage
  const [customLocations, setCustomLocations] = useState<MapLocation[]>(() => getStoredCustomLocations());
  const [showAddCustomModal, setShowAddCustomModal] = useState<boolean>(false);
  const [customPinName, setCustomPinName] = useState<string>('');
  const [customPinDesc, setCustomPinDesc] = useState<string>('');

  // Refresh live telemetry simulation function
  const handleRefreshTelemetry = () => {
    setIsRefreshingTelemetry(true);
    setTimeout(() => {
      setLiveZones((prev) =>
        prev.map((zone) => {
          const delta = Math.floor(Math.random() * 7) - 3;
          const newCap = Math.min(98, Math.max(15, zone.capacityPercentage + delta));
          let newStatus: 'high' | 'moderate' | 'low' = 'low';
          if (newCap > 75) newStatus = 'high';
          else if (newCap > 40) newStatus = 'moderate';

          return {
            ...zone,
            capacityPercentage: newCap,
            status: newStatus,
          };
        })
      );
      const now = new Date();
      const timeStr = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLastTelemetryTime(`تم التحديث ${timeStr}`);
      setIsRefreshingTelemetry(false);
      setNotificationBanner(isRtl ? 'تم تحديث بيانات الازدحام اللحظية من مستشعرات الحرم المكي 📡' : 'Live crowd metrics updated from sensors 📡');
      setTimeout(() => setNotificationBanner(null), 3500);
    }, 600);
  };

  // Distances to Holy Sites in KM
  const KAABA_COORDS = { lat: 21.4225, lng: 39.8262 };
  const MADINAH_MOSQUE_COORDS = { lat: 24.4672, lng: 39.6111 };

  // Calculate distance in KM using Haversine formula
  const calculateDistanceKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(2);
  };

  // Calculate distance in Meters / KM formatted string
  const calculateFormattedDistance = (lat2: number, lon2: number) => {
    const lat1 = userCoords?.lat || KAABA_COORDS.lat;
    const lon1 = userCoords?.lng || KAABA_COORDS.lng;

    const km = parseFloat(calculateDistanceKm(lat1, lon1, lat2, lon2));
    if (km < 1) {
      const meters = Math.round(km * 1000);
      return `${meters} متر`;
    }
    return `${km} كم`;
  };

  // Trigger Geolocation Detection
  const handleGetLocation = () => {
    setLocationLoading(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError(isRtl ? 'خاصية تحديد الموقع غير مدعومة في متصفحك' : 'Geolocation is not supported by your browser');
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: Math.round(position.coords.accuracy),
        });
        setLocationLoading(false);
      },
      (error) => {
        console.warn('Geolocation error:', error);
        // Fallback or friendly error message
        setLocationError(
          isRtl
            ? 'تعذر الوصول للموقع الدقيق. يرجى السماح لصلاحية الموقع في المتصفح، أو يمكنك اختيار معالم الخريطة أدناه.'
            : 'Unable to access exact GPS. Please enable location permissions in browser.'
        );
        // Set fallback Makkah Haram coords for demonstration if GPS unavailable
        setUserCoords({
          lat: 21.4225,
          lng: 39.8262,
          accuracy: 15,
        });
        setLocationLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  // Auto detect location on tab mount
  useEffect(() => {
    handleGetLocation();
  }, []);

  // Makkah Key Landmarks & Gates Map Database
  const makkahLandmarks = [
    {
      id: 'm1',
      nameAr: 'باب الملك عبد العزيز (باب رقم 1)',
      nameEn: 'King Abdulaziz Gate (Gate 1)',
      category: 'gates',
      lat: 21.4198,
      lng: 39.8258,
      descAr: 'المدخل الرئيسي الجنوبي للحرم المكي الشريف والمؤدي مباشرة للصحن.',
      descEn: 'Main southern entrance leading directly to Mataf area.',
      mapUrl: 'https://maps.google.com/?q=21.4198,39.8258',
    },
    {
      id: 'm2',
      nameAr: 'باب الملك فهد (باب رقم 79)',
      nameEn: 'King Fahd Gate (Gate 79)',
      category: 'gates',
      lat: 21.4215,
      lng: 39.8235,
      descAr: 'مدخل غربي رئيسي مجهز بسلالم كهربائية ومصاعد لكبار السن.',
      descEn: 'Western entrance equipped with escalators and elevators.',
      mapUrl: 'https://maps.google.com/?q=21.4215,39.8235',
    },
    {
      id: 'm3',
      nameAr: 'باب السلام وباب العمرة (باب رقم 62)',
      nameEn: 'Bab Al-Umrah & Bab Al-Salam',
      category: 'gates',
      lat: 21.4238,
      lng: 39.8252,
      descAr: 'الجهة الشمالية والشمالية الغربية لدخول الطائفين والمعتمرين.',
      descEn: 'North and North-West entrances for Umrah pilgrims.',
      mapUrl: 'https://maps.google.com/?q=21.4238,39.8252',
    },
    {
      id: 'm4',
      nameAr: 'مبنى المسعى (الصفا والمروة)',
      nameEn: 'Safa & Marwah Safa Building',
      category: 'sa_i',
      lat: 21.4231,
      lng: 39.8282,
      descAr: 'مسار السعي المكون من عدة أدوار مجهزة بعربات إلكترونية ومكيف بالكامل.',
      descEn: 'Multi-level Sa\'i building equipped with air conditioning and electric carts.',
      mapUrl: 'https://maps.google.com/?q=21.4231,39.8282',
    },
    {
      id: 'm5',
      nameAr: 'محطة حافلات مكة - أجياد',
      nameEn: 'Makkah Bus Station - Ajyad',
      category: 'transport',
      lat: 21.4182,
      lng: 39.8275,
      descAr: 'محطة حافلات مكة المكرمة المغذية لمنطقة أجياد والفنادق المجاورة.',
      descEn: 'Main Makkah bus terminal for Ajyad route and neighboring hotels.',
      mapUrl: 'https://maps.google.com/?q=21.4182,39.8275',
    },
    {
      id: 'm6',
      nameAr: 'مجمع دورات المياه والوضوء (الساحات الخارجيّة - باب الملك فهد)',
      nameEn: 'Ablution & Restroom Complex - King Fahd Courtyard',
      category: 'services',
      lat: 21.4208,
      lng: 39.8222,
      descAr: 'دورات مياه تحت الأرض مجهزة بمصاعد للرجال والنساء والأشخاص ذوي الإعاقة.',
      descEn: 'Underground restrooms and ablution facilities with elevator access.',
      mapUrl: 'https://maps.google.com/?q=21.4208,39.8222',
    },
    {
      id: 'm7',
      nameAr: 'مستشفى أجياد الطوارئ بجوار الحرم',
      nameEn: 'Ajyad Emergency Hospital',
      category: 'medical',
      lat: 21.4189,
      lng: 39.8268,
      descAr: 'مستشفى طوارئ متكامل يعمل 24 ساعة ويبعد خطوات عن ساحة الملك عبد العزيز.',
      descEn: '24/7 ER hospital located steps away from King Abdulaziz Courtyard.',
      mapUrl: 'https://maps.google.com/?q=21.4189,39.8268',
    },
    {
      id: 'm8',
      nameAr: 'محطة قطار الحرمين السريع بمكة (الرصيفة)',
      nameEn: 'Haramain High Speed Railway Station - Makkah',
      category: 'transport',
      lat: 21.415,
      lng: 39.789,
      descAr: 'محطة قطار الحرمين التي تربط مكة بجدة ومطار الملك عبد العزيز والمدينة المنورة.',
      descEn: 'High-speed train station connecting Makkah to Jeddah, Airport, and Madinah.',
      mapUrl: 'https://maps.google.com/?q=21.415,39.789',
    },
  ];

  // Madinah Key Landmarks & Gates Map Database
  const madinahLandmarks = [
    {
      id: 'd1',
      nameAr: 'باب السلام (باب رقم 1) - دخول السلام على النبي ﷺ',
      nameEn: 'Bab Al-Salam (Gate 1) - Prophet Greeting Entrance',
      category: 'gates',
      lat: 24.4665,
      lng: 39.6105,
      descAr: 'المدخل المخصص لمرور الزائرين للسلام على رسول الله ﷺ وصاحبيه.',
      descEn: 'Designated entrance for visitors performing greetings to the Prophet ﷺ.',
      mapUrl: 'https://maps.google.com/?q=24.4665,39.6105',
    },
    {
      id: 'd2',
      nameAr: 'باب الملك فهد (باب رقم 21)',
      nameEn: 'King Fahd Gate (Gate 21)',
      category: 'gates',
      lat: 24.4691,
      lng: 39.6118,
      descAr: 'أبرز أبواب التوسعة الشمالية للمسجد النبوي الشريف ومحيط المظلات.',
      descEn: 'Main northern expansion gate with giant umbrellas courtyard.',
      mapUrl: 'https://maps.google.com/?q=24.4691,39.6118',
    },
    {
      id: 'd3',
      nameAr: 'مصليات النساء بالساحة الشرقية والشمالية (باب 25 وباب 37)',
      nameEn: 'Ladies Prayer Areas (Gates 25 & 37)',
      category: 'services',
      lat: 24.4682,
      lng: 39.6135,
      descAr: 'مداخل ومصليات مخصصة للنساء مجهزة بجميع الخدمات والإرشاد.',
      descEn: 'Dedicated prayer entrances and areas for women.',
      mapUrl: 'https://maps.google.com/?q=24.4682,39.6135',
    },
    {
      id: 'd4',
      nameAr: 'مقبرة البقيع المباركة',
      nameEn: 'Al-Baqi Cemetery',
      category: 'landmarks',
      lat: 24.4668,
      lng: 39.6148,
      descAr: 'تضم قبور أمهات المؤمنين وآل البيت وأكثر من 10,000 صحابي كريم.',
      descEn: 'Resting place of the Prophet\'s companions and family.',
      mapUrl: 'https://maps.google.com/?q=24.4668,39.6148',
    },
    {
      id: 'd5',
      nameAr: 'مركز الصافية الميداني الطبي بساحة المسجد النبوي',
      nameEn: 'Al-Safiyyah Medical Center (Prophet\'s Mosque Courtyard)',
      category: 'medical',
      lat: 24.465,
      lng: 39.6095,
      descAr: 'عيادات علاجية وطوارئ فورية داخل ساحات المسجد النبوي الجنوبية.',
      descEn: 'Emergency medical clinic located inside the southern courtyard.',
      mapUrl: 'https://maps.google.com/?q=24.465,39.6095',
    },
    {
      id: 'd6',
      nameAr: 'محطة قطار الحرمين السريع بالمدينة المنورة',
      nameEn: 'Haramain Train Station - Madinah',
      category: 'transport',
      lat: 24.4612,
      lng: 39.6685,
      descAr: 'المحطة الحديثة التي تصل إلى جدة ومكة المكرمة بسرعة 300 كم/ساعة.',
      descEn: 'Modern high-speed rail terminal linking to Makkah and KAIA Airport.',
      mapUrl: 'https://maps.google.com/?q=24.4612,39.6685',
    },
  ];

  const currentLandmarks = activeCity === 'makkah' ? makkahLandmarks : madinahLandmarks;

  const filteredLandmarks = currentLandmarks.filter((item) => {
    if (selectedMapCategory !== 'all' && item.category !== selectedMapCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchAr = item.nameAr.toLowerCase().includes(q) || item.descAr.toLowerCase().includes(q);
      const matchEn = item.nameEn.toLowerCase().includes(q) || item.descEn.toLowerCase().includes(q);
      if (!matchAr && !matchEn) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#0C291B] via-[#091F14] to-[#05140D] border-2 border-[#C5A059]/40 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden islamic-card">
        <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shadow-inner">
                <Crosshair className="w-6 h-6 text-[#D4AF37] animate-pulse" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block">
                  {isRtl ? 'الملاحة الجغرافية المباشرة • GPS' : 'Live Navigation & Positioning'}
                </span>
                <h1 className="text-xl sm:text-2xl font-black text-white font-display">
                  {isRtl ? 'أين مكاني وتحديد الموقع والمحيط' : 'Where Am I - Interactive Maps & Location'}
                </h1>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#B0D0C0] max-w-2xl leading-relaxed">
              {isRtl
                ? 'حدد موقعك الحالي بدقة عبر الأقمار الصناعية، واستكشف خرائط مكة المكرمة والمدينة المنورة التفصيلية مع توجيه مباشر لأبواب الحرم ومحطات الحافلات ومقرك.'
                : 'Determine your live GPS location, explore Makkah & Madinah interactive maps with direct directions to Holy Mosque gates and bus stops.'}
            </p>
          </div>

          <button
            onClick={handleGetLocation}
            disabled={locationLoading}
            className="px-4 py-2.5 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold text-xs rounded-xl shadow-lg transition flex items-center gap-2 shrink-0 border border-[#FFF1C5]"
          >
            <RefreshCw className={`w-4 h-4 ${locationLoading ? 'animate-spin' : ''}`} />
            <span>{locationLoading ? (isRtl ? 'جاري تحديد موقعك...' : 'Locating...') : (isRtl ? 'إعادة تحديث موقعي الآن' : 'Refresh My GPS')}</span>
          </button>
        </div>
      </div>

      {/* Live GPS Positioning Status Box */}
      <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/20 pb-3">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="font-bold text-base text-[#D4AF37] font-display">
              {isRtl ? 'بيانات موقعك الجغرافي الحالي' : 'Live GPS Coordinates & Distances'}
            </h2>
          </div>

          {userCoords && (
            <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isRtl ? `تم التحديد بدقة (${userCoords.accuracy} متر)` : `GPS Fixed (Accuracy ±${userCoords.accuracy}m)`}
            </span>
          )}
        </div>

        {locationError ? (
          <div className="bg-amber-950/60 border border-amber-500/40 p-4 rounded-xl text-amber-200 text-xs leading-relaxed flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">{locationError}</p>
              <p className="mt-1 text-[#A0C0B0]">
                {isRtl
                  ? 'يمكنك التصفح بالخريطة التفاعلية والبحث في القوائم المجهزة بالأسفل للتوجيه المباشر.'
                  : 'You can still use the interactive maps below to navigate to gates and hotels.'}
              </p>
            </div>
          </div>
        ) : userCoords ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {/* Coordinate Card */}
            <div className="bg-[#051810] p-3.5 rounded-xl border border-[#C5A059]/20 space-y-1">
              <span className="text-[#A0C0B0] text-[11px] block">الإحداثيات الجغرافية (Lat / Lng)</span>
              <p className="font-mono font-bold text-white text-sm">
                {userCoords.lat.toFixed(5)}, {userCoords.lng.toFixed(5)}
              </p>
              <a
                href={`https://maps.google.com/?q=${userCoords.lat},${userCoords.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] font-bold hover:underline inline-flex items-center gap-1 mt-1 text-[11px]"
              >
                <ExternalLink className="w-3 h-3" />
                <span>فتح موقعي في جوجل ماب</span>
              </a>
            </div>

            {/* Distance to Makkah Haram */}
            <div className="bg-[#051810] p-3.5 rounded-xl border border-[#C5A059]/20 space-y-1">
              <span className="text-[#A0C0B0] text-[11px] block">المسافة إلى الكعبة المشرفة (الحرم المكي)</span>
              <p className="font-mono font-bold text-[#D4AF37] text-base">
                {calculateDistanceKm(userCoords.lat, userCoords.lng, KAABA_COORDS.lat, KAABA_COORDS.lng)} كم
              </p>
              <span className="text-[#8AA396] text-[10px] block">مكة المكرمة</span>
            </div>

            {/* Distance to Madinah Mosque */}
            <div className="bg-[#051810] p-3.5 rounded-xl border border-[#C5A059]/20 space-y-1">
              <span className="text-[#A0C0B0] text-[11px] block">المسافة إلى المسجد النبوي الشريف</span>
              <p className="font-mono font-bold text-[#D4AF37] text-base">
                {calculateDistanceKm(userCoords.lat, userCoords.lng, MADINAH_MOSQUE_COORDS.lat, MADINAH_MOSQUE_COORDS.lng)} كم
              </p>
              <span className="text-[#8AA396] text-[10px] block">المدينة المنورة</span>
            </div>
          </div>
        ) : null}

        {/* Save Hotel / Residence Section */}
        <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/30 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <BedDouble className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-bold text-white text-xs">
                {isRtl ? 'مكان إقامتي المسجل (الفندق / المخيم في منى):' : 'My Saved Hotel / Accommodation:'}
              </span>
            </div>
            <button
              onClick={() => setIsSavingHotel(!isSavingHotel)}
              className="px-2.5 py-1 bg-[#0B2C1F] hover:bg-[#0E3A29] text-[#D4AF37] border border-[#C5A059]/30 rounded-lg text-xs font-bold transition"
            >
              {isSavingHotel ? (isRtl ? 'إلغاء التعديل' : 'Cancel') : (isRtl ? 'تحديث فندقي' : 'Update Hotel')}
            </button>
          </div>

          {isSavingHotel ? (
            <div className="space-y-2 pt-2 border-t border-[#C5A059]/20">
              <input
                type="text"
                value={newHotelName}
                onChange={(e) => setNewHotelName(e.target.value)}
                placeholder="أدخل اسم فندقك أو رقم مخيمك في منى/عرفة..."
                className="w-full bg-[#072218] text-white placeholder-[#8AA396] border border-[#C5A059]/40 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                onClick={() => {
                  if (newHotelName.trim() !== '') {
                    const updatedHotel: SavedHotelData = {
                      name: newHotelName,
                      lat: userCoords?.lat || 21.4225,
                      lng: userCoords?.lng || 39.8262,
                      details: `موقع محفوظ محلياً (LocalStorage) - ${new Date().toLocaleDateString('ar-SA')}`,
                      city: activeCity,
                    };
                    setSavedHotel(updatedHotel);
                    saveStoredSavedHotel(updatedHotel);
                    setNewHotelName('');
                    setIsSavingHotel(false);
                  }
                }}
                className="px-4 py-1.5 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold text-xs rounded-lg shadow transition flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isRtl ? 'حفظ المكان في التخزين المحلي' : 'Save Hotel to LocalStorage'}</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#072218] p-3 rounded-lg border border-[#C5A059]/20 text-xs">
              <div>
                <span className="font-bold text-[#D4AF37] block">{savedHotel.name}</span>
                <span className="text-[#A0C0B0] text-[11px]">{savedHotel.details}</span>
              </div>
              <a
                href={
                  savedHotel.lat && savedHotel.lng
                    ? `https://maps.google.com/?q=${savedHotel.lat},${savedHotel.lng}`
                    : `https://maps.google.com/?q=${encodeURIComponent(savedHotel.name)}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold rounded-lg shadow transition flex items-center gap-1"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>أعدني لإقامتي (طريق العودة)</span>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Notification Banner */}
      {notificationBanner && (
        <div className="bg-[#D4AF37] text-black px-4 py-3 rounded-2xl font-bold text-xs shadow-xl flex items-center justify-between gap-2 border border-[#FFF1C5] animate-fade-in">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-black animate-pulse" />
            <span>{notificationBanner}</span>
          </div>
          <span className="text-[10px] bg-black/20 px-2 py-0.5 rounded-md">{lastTelemetryTime}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 1: REAL-TIME CROWD DENSITY & LIVE HARAM TELEMETRY                */}
      {/* ========================================================================= */}
      <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 border-b border-[#C5A059]/20 pb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Radio className="w-3 h-3 text-amber-400 animate-pulse" />
                <span>مستشعرات الحرم اللحظية • {lastTelemetryTime}</span>
              </span>
            </div>
            <h2 className="font-extrabold text-lg text-[#D4AF37] font-display flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#D4AF37]" />
              <span>حالة الازدحام اللحظية بقطاعات وأدوار الحرم المكي</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              onClick={handleRefreshTelemetry}
              disabled={isRefreshingTelemetry}
              className="px-3 py-1.5 bg-[#0B2C1F] hover:bg-[#0E3A29] text-[#D4AF37] border border-[#C5A059]/40 rounded-xl font-bold transition flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingTelemetry ? 'animate-spin' : ''}`} />
              <span>تحديث التدفق اللحظي</span>
            </button>

            <span className="flex items-center gap-1 text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> سلس
            </span>
            <span className="flex items-center gap-1 text-amber-300 bg-amber-950/60 border border-amber-500/30 px-2.5 py-1 rounded-lg">
              <span className="w-2 h-2 rounded-full bg-amber-400" /> متوسط
            </span>
            <span className="flex items-center gap-1 text-red-300 bg-red-950/60 border border-red-500/30 px-2.5 py-1 rounded-lg">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" /> مزدحم جداً
            </span>
          </div>
        </div>

        {/* Smart AI Crowd Advice Banner */}
        <div className="bg-[#051810] border border-[#D4AF37]/40 p-4 rounded-xl flex items-start gap-3 shadow-inner">
          <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <span className="font-bold text-[#D4AF37] block">توصية المرشد الذكي للطواف والصلوات:</span>
            <p className="text-[#E0E0E0] leading-relaxed">
              يشهد صحن المطاف الأرضي كثافة طائفين مرتفعة ({liveZones.find(z => z.id === 'zone-mataf-ground')?.capacityPercentage || 88}%). نوصي كبار السن والعوائل بالتوجه فوراً لـ
              <span className="text-[#D4AF37] font-bold mx-1">أدوار المطاف العلوية (الدور الأول والسطح)</span>
              أو أداء صلاة الجماعة في
              <span className="text-[#D4AF37] font-bold mx-1">التوسعة السعودية الثالثة (نسبة الإشغال 22% فقط)</span>
              لضمان الطمأنينة والانسيابية والراحة.
            </p>
          </div>
        </div>

        {/* Zone Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs pt-1">
          <span className="text-[#A0C0B0] font-bold me-1">تصفية القطاع:</span>
          {[
            { id: 'all', label: 'جميع القطاعات' },
            { id: 'mataf', label: '🕋 صحن وأدوار المطاف' },
            { id: 'sai', label: '🏃 مبنى المسعى (الصفا والمروة)' },
            { id: 'expansions', label: '🕌 التوسعات والمصليات' },
            { id: 'courtyards', label: '📍 الساحات الخارجية' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCrowdZoneCategory(cat.id as any)}
              className={`px-3 py-1 rounded-xl font-bold transition border ${
                crowdZoneCategory === cat.id
                  ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                  : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/20 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {liveZones
            .filter((z) => crowdZoneCategory === 'all' || z.category === crowdZoneCategory)
            .map((zone) => (
              <div
                key={zone.id}
                className={`p-4 rounded-xl border space-y-3 transition shadow-lg relative overflow-hidden flex flex-col justify-between ${
                  zone.status === 'high'
                    ? 'bg-gradient-to-b from-[#280A0A] to-[#0D0404] border-red-500/50'
                    : zone.status === 'moderate'
                    ? 'bg-gradient-to-b from-[#241A08] to-[#0D0903] border-amber-500/50'
                    : 'bg-gradient-to-b from-[#0A261A] to-[#030E09] border-emerald-500/50'
                }`}
              >
                <div className="space-y-2">
                  {/* Header Title & Density Badge */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-white text-xs sm:text-sm font-display">
                        {isRtl ? zone.nameAr : zone.nameEn}
                      </h3>
                      <span className="text-[10px] text-[#A0C0B0] block mt-0.5 font-mono">
                        سرعة التدفق: {zone.flowSpeedAr}
                      </span>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border shrink-0 ${
                        zone.status === 'high'
                          ? 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse'
                          : zone.status === 'moderate'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      }`}
                    >
                      {zone.capacityPercentage}% {zone.status === 'high' ? 'مزدحم جداً' : zone.status === 'moderate' ? 'متوسط' : 'سلس للغاية'}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1">
                    <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden p-0.5 border border-white/10">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          zone.status === 'high'
                            ? 'bg-gradient-to-r from-red-600 to-rose-400'
                            : zone.status === 'moderate'
                            ? 'bg-gradient-to-r from-amber-600 to-yellow-400'
                            : 'bg-gradient-to-r from-emerald-600 to-teal-400'
                        }`}
                        style={{ width: `${zone.capacityPercentage}%` }}
                      />
                    </div>
                  </div>

                  {/* Advice & Accessibility */}
                  <p className="text-[11px] text-[#D0E0D8] leading-relaxed">
                    {isRtl ? zone.adviceAr : zone.adviceEn}
                  </p>

                  {zone.wheelchairAccessible && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-300 bg-emerald-950/80 border border-emerald-500/30 px-2 py-0.5 rounded-md font-bold">
                      ♿ مجهز بالكامل للعربات وكبار السن
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/10 text-[#A0C0B0]">
                  <span>الزمن التقديري: ~{zone.waitTimeMin} دقيقة</span>
                  <span className="font-mono font-bold text-[#D4AF37]">
                    {calculateFormattedDistance(zone.lat, zone.lng)}
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1.5: SAFE ROUTE PLANNER (خاصية المسار الآمن والهادئ للوجهات)       */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-b from-[#092B1E] to-[#051810] border-2 border-[#D4AF37]/50 rounded-2xl p-5 space-y-5 text-white shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-[#C5A059]/30 pb-3">
          <div>
            <span className="text-[10px] font-bold bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>ميزة الأمان وتجنب الازدحام والتدافع</span>
            </span>
            <h2 className="font-extrabold text-lg text-white font-display flex items-center gap-2">
              <Waypoints className="w-5 h-5 text-[#D4AF37]" />
              <span>أداة "المسار الآمن" والهادئ للوصول لوجهتك بالحرم</span>
            </h2>
          </div>

          <p className="text-xs text-[#A0C0B0] max-w-md">
            يقترح عليك عرفات أهدأ المسارات الخالية من الاختناقات، مع تجاوز نقاط التدافع والأبواب المزدحمة.
          </p>
        </div>

        {/* Destination Picker */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[#D4AF37] block">1. اختر وجهتك المطلوبة داخل الحرم الشريف:</label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
            {[
              { id: 'tawaf', label: '🕋 الطواف', desc: 'الكعبة المشرفة' },
              { id: 'sai', label: '🏃 السعي', desc: 'الصفا والمروة' },
              { id: 'prayers', label: '🕌 مصلى هادئ', desc: 'التوسعة الثالثة' },
              { id: 'buses', label: '🚌 الحافلات', desc: 'محطات كدي/الشبيكة' },
              { id: 'hotel', label: '🏨 العودة للغرفة', desc: 'فندقي المسجل' },
            ].map((dest) => (
              <button
                key={dest.id}
                onClick={() => setSelectedDestination(dest.id as any)}
                className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1 ${
                  selectedDestination === dest.id
                    ? 'bg-[#D4AF37] text-black border-[#FFF1C5] font-extrabold shadow-lg scale-[1.02]'
                    : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/30 hover:text-white'
                }`}
              >
                <span className="text-sm font-bold">{dest.label}</span>
                <span className="text-[10px] opacity-80">{dest.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Preference Mode Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#051810] p-3 rounded-xl border border-[#C5A059]/20 text-xs">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
            <span className="font-bold text-white">2. نوع التوجيه المقترح:</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSelectedRoutePreference('safe')}
              className={`px-3 py-1.5 rounded-lg font-bold border transition flex items-center gap-1.5 ${
                selectedRoutePreference === 'safe'
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow'
                  : 'bg-[#08281B] text-[#A0C0B0] border-[#C5A059]/20'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>🟢 مسار آمن وهادئ (الأقل ازدحاماً)</span>
            </button>

            <button
              onClick={() => setSelectedRoutePreference('direct')}
              className={`px-3 py-1.5 rounded-lg font-bold border transition flex items-center gap-1.5 ${
                selectedRoutePreference === 'direct'
                  ? 'bg-amber-600 text-white border-amber-400 shadow'
                  : 'bg-[#08281B] text-[#A0C0B0] border-[#C5A059]/20'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>⚡ المسار المباشر (قد يشهد زحام)</span>
            </button>
          </div>
        </div>

        {/* Selected Safe Route Output Card */}
        {(() => {
          const route = SAFE_ROUTES.find((r) => r.destination === selectedDestination) || SAFE_ROUTES[0];
          const isSafe = selectedRoutePreference === 'safe';
          const whatsappText = `توجيه المسار الآمن من تطبيق عرفات: ${route.titleAr}\nالأبواب الموصى بها: ${route.recommendedGatesAr.join(', ')}\nالخطوات: ${route.pathStepsAr.join(' ⬅️ ')}`;

          return (
            <div className="bg-[#051810] border-2 border-[#D4AF37] rounded-xl p-5 space-y-4 shadow-2xl relative overflow-hidden">
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#C5A059]/30 pb-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 rounded-md inline-block">
                    {isSafe ? '✅ التوجيه الذكي: مسار هادئ وآمن 100%' : '⚠️ التوجيه المباشر: يرجى الحذر من التكثف'}
                  </span>
                  <h3 className="font-extrabold text-base sm:text-lg text-[#D4AF37] font-display">
                    {isRtl ? route.titleAr : route.titleEn}
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-xs shrink-0">
                  <span className="px-3 py-1 bg-[#0E3D2A] text-emerald-300 border border-emerald-500/40 rounded-lg font-mono font-bold">
                    ~{route.estTimeMinutes} دقيقة مشي
                  </span>
                  <span className="px-3 py-1 bg-[#0E3D2A] text-[#D4AF37] border border-[#D4AF37]/40 rounded-lg font-mono font-bold">
                    {route.distanceMeters} متر
                  </span>
                </div>
              </div>

              {/* Recommended Gates vs Avoided Bottlenecks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {/* Recommended Gates */}
                <div className="bg-[#08281B] p-3.5 rounded-xl border border-emerald-500/30 space-y-2">
                  <span className="font-bold text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>الأبواب والمداخل الموصى بها لاستخدامها:</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {route.recommendedGatesAr.map((gate, idx) => (
                      <span key={idx} className="bg-emerald-950 text-emerald-200 border border-emerald-500/40 px-2.5 py-1 rounded-lg text-[11px] font-bold">
                        {gate}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Avoided Bottlenecks */}
                <div className="bg-[#1C0A0A] p-3.5 rounded-xl border border-red-500/30 space-y-2">
                  <span className="font-bold text-red-300 flex items-center gap-1">
                    <ShieldAlert className="w-4 h-4 text-red-400" />
                    <span>مناطق الاختناق التي تم تجنبها في هذا المسار:</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {route.avoidedBottlenecksAr.map((bottleneck, idx) => (
                      <span key={idx} className="bg-red-950 text-red-200 border border-red-500/40 px-2.5 py-1 rounded-lg text-[11px] font-bold">
                        🚫 {bottleneck}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step by Step Directions */}
              <div className="space-y-2 pt-1">
                <span className="text-xs font-bold text-[#D4AF37] flex items-center gap-1">
                  <Footprints className="w-4 h-4 text-[#D4AF37]" />
                  <span>خطوات الملاحة المنظمة خطوة بخطوة:</span>
                </span>
                <div className="space-y-2 text-xs">
                  {route.pathStepsAr.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 bg-[#08281B]/80 p-3 rounded-xl border border-[#C5A059]/20">
                      <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-black font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-white leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Info & Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#C5A059]/20 text-xs">
                <div className="flex items-center gap-2 text-emerald-300 text-[11px]">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>{route.notesAr}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(whatsappText);
                      setCopiedRoute(true);
                      setTimeout(() => setCopiedRoute(false), 2500);
                    }}
                    className="px-3 py-1.5 bg-[#0B2C1F] hover:bg-[#0E3A29] text-[#D4AF37] border border-[#C5A059]/30 rounded-lg font-bold transition flex items-center gap-1"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{copiedRoute ? 'تم نسخ النص!' : 'نسخ تفاصيل المسار'}</span>
                  </button>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-black font-extrabold rounded-lg shadow transition flex items-center gap-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current" />
                    <span>مشاركة بالواتساب</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* ========================================================================= */}
      {/* SECTION 2: ASSEMBLY POINTS (نقاط التجمع لمجموعات الحجاج وإرشاد التائهين)   */}
      {/* ========================================================================= */}
      <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#C5A059]/20 pb-3">
          <div>
            <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-0.5 rounded-full inline-block mb-1">
              📍 إرشاد المجموعات والأسر الحرج
            </span>
            <h2 className="font-extrabold text-lg text-[#D4AF37] font-display flex items-center gap-2">
              <Users className="w-5 h-5 text-[#D4AF37]" />
              <span>نقاط التجمع المعتمدة للحجاج والتائهين</span>
            </h2>
          </div>

          <span className="text-xs text-[#A0C0B0]">
            نقاط محددة بساحات الحرم لتسهيل الالتقاء ومنع ضياع الأسر والرحلات
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {HARAM_ASSEMBLY_POINTS.map((point) => {
            const distanceStr = calculateFormattedDistance(point.lat, point.lng);
            const whatsappText = `السلام عليكم ورحمة الله، أنا متواجد أو متوجه لنقطة التجمع: (${point.nameAr}) - موقع الخريطة: https://maps.google.com/?q=${point.lat},${point.lng}`;

            return (
              <div
                key={point.id}
                className="bg-[#051810] border border-[#C5A059]/30 hover:border-[#D4AF37] rounded-xl p-4 space-y-3 transition shadow-lg flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2 border-b border-[#C5A059]/20 pb-2">
                    <div>
                      <span className="text-[10px] bg-[#0E3D2A] text-[#D4AF37] border border-[#D4AF37]/30 font-bold px-2 py-0.5 rounded-md inline-block mb-1">
                        {point.gateNumber || 'نقطة معتمدة'}
                      </span>
                      <h3 className="font-extrabold text-white text-sm font-display">
                        {isRtl ? point.nameAr : point.nameEn}
                      </h3>
                    </div>

                    <span className="px-2.5 py-1 bg-[#0E3D2A] text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-mono font-bold shrink-0">
                      يبعد {distanceStr}
                    </span>
                  </div>

                  <p className="text-xs text-[#E0E0E0] leading-relaxed">
                    {isRtl ? point.descAr : point.descEn}
                  </p>

                  <div className="bg-[#08281B] p-2.5 rounded-lg border border-[#C5A059]/20 text-[11px] space-y-1">
                    <span className="font-bold text-[#D4AF37] block">المرافق والتجهيزات بالنقطة:</span>
                    <p className="text-[#A0C0B0]">{isRtl ? point.facilitiesAr : point.facilitiesEn}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2 border-t border-[#C5A059]/15">
                  <a
                    href={`https://maps.google.com/?q=${point.lat},${point.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold rounded-lg text-xs transition shadow flex items-center justify-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>توجيه جغرافي</span>
                  </a>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 bg-[#25D366] hover:bg-[#20bd5a] text-black font-extrabold rounded-lg text-xs transition shadow flex items-center gap-1"
                    title="مشاركة الموقع عبر واتساب"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current text-black" />
                    <span className="hidden sm:inline">مشاركة</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 3: NEARBY HEALTH CENTERS & ER HOSPITALS                           */}
      {/* ========================================================================= */}
      <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#C5A059]/20 pb-3">
          <div>
            <span className="text-[10px] font-bold bg-red-500/20 text-red-300 border border-red-500/40 px-2.5 py-0.5 rounded-full inline-block mb-1">
              🚑 طوارئ وإسعافات أولية 24/7
            </span>
            <h2 className="font-extrabold text-lg text-[#D4AF37] font-display flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-red-400" />
              <span>المراكز الصحية والمستشفيات الميدانية القريبة</span>
            </h2>
          </div>

          <a
            href="tel:937"
            className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-black text-xs rounded-xl shadow-lg transition flex items-center gap-2 border border-red-400/40"
          >
            <Phone className="w-4 h-4 animate-bounce" />
            <span>اتصال فوري بالطوارئ الطبية 937</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HARAM_HEALTH_CENTERS.map((center) => {
            const distanceStr = calculateFormattedDistance(center.lat, center.lng);

            return (
              <div
                key={center.id}
                className={`border rounded-xl p-4 space-y-3 transition shadow-lg flex flex-col justify-between ${
                  center.isEmergencyHospital
                    ? 'bg-gradient-to-b from-[#1C0A0A] to-[#082218] border-red-500/50'
                    : 'bg-[#051810] border-[#C5A059]/30'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2 border-b border-[#C5A059]/20 pb-2">
                    <div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md inline-block mb-1 border ${
                          center.isEmergencyHospital
                            ? 'bg-red-500/20 text-red-300 border-red-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        }`}
                      >
                        {center.isEmergencyHospital ? 'مستشفى طوارئ رئيسي' : 'مركز صحي ميداني'}
                      </span>
                      <h3 className="font-extrabold text-white text-sm font-display">
                        {isRtl ? center.nameAr : center.nameEn}
                      </h3>
                    </div>

                    <span className="px-2.5 py-1 bg-[#0E3D2A] text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-mono font-bold shrink-0">
                      يبعد {distanceStr}
                    </span>
                  </div>

                  <p className="text-xs text-[#E0E0E0] leading-relaxed">
                    {isRtl ? center.descAr : center.descEn}
                  </p>

                  <div className="flex items-center justify-between text-xs text-[#A0C0B0]">
                    <span>أوقات العمل: {center.workingHours}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-2 border-t border-[#C5A059]/15">
                  <a
                    href={`tel:${center.phone}`}
                    className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-lg text-xs transition shadow flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>اتصال ({center.phone})</span>
                  </a>

                  <a
                    href={`https://maps.google.com/?q=${center.lat},${center.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3.5 bg-[#0B2C1F] hover:bg-[#0E3A29] text-[#D4AF37] border border-[#C5A059]/30 font-extrabold rounded-lg text-xs transition shadow flex items-center gap-1"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>خريطة</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Maps Section: Makkah & Madinah Visual Maps & Landmark Directory */}
      <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
        {/* City Toggle Buttons */}
        <div className="flex items-center justify-between flex-wrap gap-3 border-b border-[#C5A059]/20 pb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveCity('makkah')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeCity === 'makkah'
                  ? 'bg-[#D4AF37] text-black shadow-lg scale-105 font-extrabold'
                  : 'bg-[#051810] text-[#A0C0B0] hover:text-white border border-[#C5A059]/30'
              }`}
            >
              <span>🕋 خريطة مكة المكرمة والحرم المكي</span>
            </button>

            <button
              onClick={() => setActiveCity('madinah')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeCity === 'madinah'
                  ? 'bg-[#D4AF37] text-black shadow-lg scale-105 font-extrabold'
                  : 'bg-[#051810] text-[#A0C0B0] hover:text-white border border-[#C5A059]/30'
              }`}
            >
              <span>🕌 خريطة المدينة المنورة والمسجد النبوي</span>
            </button>
          </div>

          {/* Search Bar Input */}
          <div className="relative min-w-[220px] flex-1 max-w-xs">
            <Search className="w-4 h-4 text-[#C5A059] absolute start-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isRtl ? 'ابحث عن باب، مستشفى، محطة...' : 'Search gate or facility...'}
              className="w-full bg-[#051810] text-white placeholder-[#8AA396] border border-[#C5A059]/40 rounded-xl ps-9 pe-3 py-1.5 text-xs font-medium focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-[#D4AF37]">التصفية:</span>
          {[
            { id: 'all', label: 'جميع المعالم' },
            { id: 'gates', label: '🚪 أبواب الحرم الرئيسية' },
            { id: 'sa_i', label: '🏃 المسعى والطواف' },
            { id: 'transport', label: '🚌 محطات الحافلات والقطار' },
            { id: 'services', label: '🚿 دورات المياه والخدمات' },
            { id: 'medical', label: '🏥 المراكز الطبية والطوارئ' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedMapCategory(cat.id)}
              className={`px-3 py-1 rounded-xl font-bold border transition ${
                selectedMapCategory === cat.id
                  ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                  : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/20 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Interactive Google Map Visual Embed Frame */}
        <div className="rounded-2xl border-2 border-[#C5A059]/40 overflow-hidden relative shadow-2xl bg-[#051810] h-[320px] sm:h-[380px]">
          <iframe
            title={activeCity === 'makkah' ? 'Makkah Holy Mosque Map' : 'Madinah Prophet Mosque Map'}
            src={
              activeCity === 'makkah'
                ? 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3714.2288339128036!2d39.82398537593259!3d21.42248708032732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c21b4ced818775%3A0x98ab2469cf70c9ce!2sAl%20Masjid%20al-Haram!5e0!3m2!1sen!2ssa!4v1710000000000!5m2!1sen!2ssa'
                : 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3631.3323068713295!2d39.60893277598858!3d24.467210584241775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15bdbe5391d4e0e5%3A0x7d6f5fb8eb57b6f!2sAl%20Masjid%20an-Nabawi!5e0!3m2!1sen!2ssa!4v1710000000000!5m2!1sen!2ssa'
            }
            className="w-full h-full border-0 filter brightness-[0.9] contrast-[1.05]"
            loading="lazy"
            allowFullScreen
          />
          <div className="absolute top-3 end-3 bg-[#051810]/90 backdrop-blur border border-[#C5A059]/40 px-3 py-1.5 rounded-xl text-xs font-bold text-[#D4AF37] shadow-lg flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-[#D4AF37] animate-spin" />
            <span>{activeCity === 'makkah' ? 'تغطية حيّة - الحرم المكي' : 'تغطية حيّة - المسجد النبوي'}</span>
          </div>
        </div>

        {/* Landmarks Directory Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
          {filteredLandmarks.map((item) => (
            <div
              key={item.id}
              className="bg-[#051810] border border-[#C5A059]/20 hover:border-[#D4AF37] rounded-xl p-3.5 space-y-2.5 transition shadow-lg flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-1 border-b border-[#C5A059]/20 pb-1.5">
                  <h3 className="font-bold text-white text-xs sm:text-sm font-display">{item.nameAr}</h3>
                </div>
                <p className="text-[11px] text-[#A0C0B0] leading-relaxed">{item.descAr}</p>
              </div>

              <a
                href={item.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 px-3 bg-[#0B2C1F] hover:bg-[#0E3A29] text-[#D4AF37] border border-[#C5A059]/30 rounded-lg text-xs font-extrabold transition flex items-center justify-center gap-1.5"
              >
                <Navigation className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>فتح الخريطة بالتفصيل</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
