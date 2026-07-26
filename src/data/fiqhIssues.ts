import { FiqhIssue } from '../types';

export const FIQH_ISSUES: FiqhIssue[] = [
  {
    id: 'perfume-soap',
    titleAr: 'استعمال العطر أو الصابون المعطر أثناء الإحرام',
    titleEn: 'Using Perfume or Scented Soap in Ihram',
    category: 'ihram_prohibition',
    descriptionAr: 'قام المحرم بغسل يديه بصابون معطر أو وضع طيباً سهواً أو عمداً.',
    descriptionEn: 'Pilgrim washed hands with scented soap or applied fragrance intentionally or accidentally.',
    rulingAr: {
      general: 'محظور. إذا كان سهواً أو لحاجة غسل الموضع ولا فدية، وإن كان عمداً تلزمه الفدية.',
      hanafi: 'يجب غسل الموضع. فإن غطى عضواً كاملاً بالطيب وجبت الشاة، ودون ذلك صدقة.',
      shafi: 'إن كان سهواً يغسله فوراً ولا شيء عليه، وإن كان عمداً لزمته فدية التخيير (صيام 3 أيام أو إطعام 6 مساكين أو ذبح شاة).',
      maliki: 'استعمال الطيب محظور، فإن تعمد ذلك لزمته الفدية طعاماً أو صياما أو نسكاً.',
      hanbali: 'إن تعمد لزمته الفدية، وإن كان جاهلاً أو ناسياً وغسله فور علمه فلا شيء عليه.'
    },
    rulingEn: {
      general: 'Prohibited. If done accidentally, wash immediately with no penalty. If intentional, Fidya is due.',
      hanafi: 'Wash immediately. If covering a full limb intentionally, a sheep is required; otherwise charity.',
      shafi: 'If accidental, wash immediately with no penalty. If deliberate, optional Fidya applies (3 days fast, feeding 6, or sheep).',
      maliki: 'Prohibited. Intentional use requires Fidya.',
      hanbali: 'Intentional use requires Fidya. Accidental use washed immediately incurs no penalty.'
    },
    fidyaRequirementAr: 'عند التعمد: اختيار بين صيام 3 أيام أو إطعام 6 مساكين (لكل مسكين نصف صاع) أو ذبح شاة بمكة.',
    fidyaRequirementEn: 'If intentional: Fast 3 days OR feed 6 poor people OR slaughter a sheep in Makkah.'
  },
  {
    id: 'covering-head-men',
    titleAr: 'تغطية الرأس للرجال بملاصق (كالقبعة)',
    titleEn: 'Covering the Head for Men with Fitted Cap',
    category: 'ihram_prohibition',
    descriptionAr: 'ارتداء قبعة أو عمامة أو غترة ملاصقة للرأس للرجل المحرم.',
    descriptionEn: 'Wearing a fitted cap, hat, or turban on the head for male pilgrims.',
    rulingAr: {
      general: 'محظور على الرجال. الاستظلال بالمظلة الشمسية دون ملاصقة للرأس جائز بجميع المذاهب.',
      hanafi: 'تغطية ربع الرأس يوماً كاملاً تجب فيه الشاة، ودون ذلك صدقة.',
      shafi: 'تغطية الرأس بملاصق محظورة وتجب فيها فدية الأذى إن طالت.',
      maliki: 'محظور تجب فيه الفدية إن استمر يوماً أو جزءاً كبيراً منه.',
      hanbali: 'تغطية الرأس بملاصق محظور وتجب فيه الفدية عند التعمد، وأما الشماسية غير الملاصقة فجائزة.'
    },
    rulingEn: {
      general: 'Prohibited for men. Holding an umbrella above the head without touching is unanimously permissible.',
      hanafi: 'Covering 1/4 of head for a full day requires sheep; less requires charity.',
      shafi: 'Fitted covering is prohibited and incurs Fidya if worn prolonged.',
      maliki: 'Prohibited and incurs Fidya if worn for a significant duration.',
      hanbali: 'Prohibited with fitted cloth; non-touching umbrellas are fully allowed.'
    },
    fidyaRequirementAr: 'إزالة الغطاء فوراً. إن كان لعذر كالبرد أو الحر فالفدية على التخيير.',
    fidyaRequirementEn: 'Remove covering immediately. If for illness/weather, optional Fidya applies.'
  },
  {
    id: 'trimming-nails-hair',
    titleAr: 'قص الأظافر أو أخذ شيء من الشعر سهواً',
    titleEn: 'Trimming Nails or Hair Accidentally',
    category: 'ihram_prohibition',
    descriptionAr: 'قص ظفراً أو أخذ شعرات أثناء الإحرام قبل التحلل.',
    descriptionEn: 'Clipping a nail or pulling out hairs before Halq/Taqseer.',
    rulingAr: {
      general: 'قص أظفر واحد أو شعرتين فيه صدقة إطعام مسكين، وقص الأظافر كلها أو شعر الرأس فيه فدية كاملة.',
      hanafi: 'في ظفر واحد أو شعرة صدقة، وفي كمال اليدين أو الرأس شاة.',
      shafi: 'في الشعرة والظفر مُد طعام، وفي الثلاث فصاعداً فدية الأذى.',
      maliki: 'في الشعرة والأظفر القليل حَفنة طعام، وفي الكثير فدية.',
      hanbali: 'في الشعرة والظفر إطعام مسكين، وفي ثلاثة فصاعداً فدية كاملة.'
    },
    rulingEn: {
      general: 'One nail or 2 hairs requires feeding 1 poor person. Full haircut/all nails requires full Fidya.',
      hanafi: 'One nail/hair requires charity; full hands/head requires sheep.',
      shafi: '1-2 hairs/nails requires 1 Mud of food; 3+ requires full Fidya.',
      maliki: 'Handful of food for small amount; full Fidya for substantial amount.',
      hanbali: 'Feed 1 poor person for 1-2; full Fidya for 3 or more.'
    },
    fidyaRequirementAr: 'إطعام مسكين للشعرة والظفر، وفدية كاملة (شاة أو صيام 3 أيام) للكثير.',
    fidyaRequirementEn: 'Feed 1 poor person for 1 item; full Fidya for full haircut/all nails.'
  },
  {
    id: 'doubt-tawaf-count',
    titleAr: 'الشك في عدد أشواط الطواف (هل هو 5 أم 6؟)',
    titleEn: 'Doubt in Tawaf Circuits Count (Is it 5 or 6?)',
    category: 'tawaf_validity',
    descriptionAr: 'نسي الطائف أو شك أثناء الطواف كم شوطاً أتم.',
    descriptionEn: 'Pilgrim is unsure during Tawaf whether 5 or 6 circuits were completed.',
    rulingAr: {
      general: 'يبني على اليقين وهو الأقل (أي يعتبرها 5 أشواط) ثم يكمل الشوطين المتبقيين.',
      hanafi: 'يبني على اليقين وهو الأقل، إلا إن كان يغلب على ظنه العدد فيعمل بالغالب.',
      shafi: 'يبني على الأقل جازماً وهو اليقين ويستكمل الطواف.',
      maliki: 'يبني على الأقل ثم يتم طوافه ولا شيء عليه.',
      hanbali: 'يبني على الأقل وهو اليقين، ويتم ما بقي.'
    },
    rulingEn: {
      general: 'Base on certainty (the lesser number, i.e., assume 5) and complete remaining circuits.',
      hanafi: 'Build on lesser number unless overwhelming confidence exists for higher count.',
      shafi: 'Build strictly on the lesser number and complete.',
      maliki: 'Build on lesser number and complete.',
      hanbali: 'Build on lesser number and complete.'
    },
    fidyaRequirementAr: 'لا تجب أي فدية، فقط الاستمرار بالبناء على الأقل والإتمام.',
    fidyaRequirementEn: 'No penalty or Fidya required. Simply build on the lesser count and finish.'
  }
];
