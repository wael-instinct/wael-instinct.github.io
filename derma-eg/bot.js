/* LeadBot demo — dermatology clinic receptionist (Egyptian Arabic).
   All business data below is fictional, for a sales demo. */
(function (root) {
  'use strict';

  /* ---------------- data ---------------- */
  const CLINIC = {
    name: 'عيادة ديرما لاين للجلدية والليزر',
    area: 'المهندسين، الجيزة',
    address: '٢٧ شارع شهاب، المهندسين، الجيزة، الدور الرابع',
    phone: '010 9876 5432',
    pay: 'كاش، إنستاباي، فودافون كاش، وفيزا أو ماستركارد',
    insurance: 'مش متعاقدين مع شركات التأمين. لو تأمينك بيرد بعد كده بنطلعلك فاتورة مفصلة',
    minNoticeMin: 120,
    maxDays: 30,
    days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    hours: {
      0: [['11:00', '15:00'], ['17:00', '22:00']],
      1: [['11:00', '15:00'], ['17:00', '22:00']],
      2: [['11:00', '15:00'], ['17:00', '22:00']],
      3: [['11:00', '15:00'], ['17:00', '22:00']],
      4: [['11:00', '15:00'], ['17:00', '22:00']],
      5: [['17:00', '21:00']],
      6: [['11:00', '15:00'], ['17:00', '22:00']]
    },
    doctors: [
      { name: 'د. نهى الشاذلي', spec: 'جلدية وتجميل' },
      { name: 'د. أحمد فتحي', spec: 'جلدية وذكورة وتساقط شعر' },
      { name: 'د. مريم صابر', spec: 'ليزر وتجميل بالليزر' }
    ]
  };

  const SERVICES = [
    { id: 'exam1', name: 'كشف أول مرة (جلدية)', price: '400 جنيه', minutes: 30, keys: ['كشف اول مره', 'كشف اول', 'كشف جديد', 'كشف جلديه', 'استشاره جلديه', 'check-up', 'check up', 'consultation'] },
    { id: 'follow', name: 'كشف متابعة', price: '200 جنيه', minutes: 20, keys: ['متابعه', 'follow up', 'follow-up'] },
    { id: 'laser_face', name: 'جلسة ليزر إزالة شعر — الوجه', price: '900 جنيه', minutes: 45, keys: ['ليزر وجه', 'ليزر الوجه', 'ليزر الوش', 'laser face', 'laser'] },
    { id: 'laser_small', name: 'ليزر منطقة صغيرة (شارب أو دقن)', price: '500 جنيه', minutes: 30, keys: ['ليزر شارب', 'ليزر دقن', 'منطقه صغيره'] },
    { id: 'laser_underarm', name: 'ليزر الإبطين', price: '700 جنيه', minutes: 30, keys: ['ليزر الابط', 'الابطين', 'ابط'] },
    { id: 'laser_legs', name: 'ليزر الساقين كامل', price: '2,500 جنيه', minutes: 60, keys: ['ليزر الساقين', 'ليزر الرجل', 'ليزر رجل'] },
    { id: 'laser_full', name: 'ليزر الجسم كامل', price: '4,500 جنيه', minutes: 90, keys: ['ليزر الجسم', 'الجسم كامل', 'full body'] },
    { id: 'fractional', name: 'ليزر فراكشنال (آثار الحبوب وتجديد البشرة)', price: '2,500 جنيه للجلسة، وباقة 3 جلسات 6,500 جنيه', minutes: 45, keys: ['فراكشنال', 'اثار الحبوب', 'اثار حبوب', 'تجديد البشره', 'fractional'] },
    { id: 'filler', name: 'فيلر الشفايف', price: 'من 4,500 إلى 7,000 جنيه حسب نوع الفيلر', minutes: 45, keys: ['فيلر', 'شفايف', 'filler'] },
    { id: 'botox', name: 'بوتوكس (الجبين أو حول العين)', price: 'من 3,500 إلى 6,000 جنيه حسب عدد الوحدات', minutes: 30, keys: ['بوتوكس', 'بوتكس', 'botox'] },
    { id: 'prp', name: 'بلازما للشعر (PRP)', price: '1,500 جنيه للجلسة، وباقة 4 جلسات 5,000 جنيه', minutes: 45, keys: ['بلازما', 'prp'] },
    { id: 'peel', name: 'تقشير كيميائي', price: '1,200 جنيه', minutes: 45, keys: ['تقشير', 'peel'] },
    { id: 'microneedle', name: 'ميكرونيدلينج', price: '1,800 جنيه', minutes: 45, keys: ['ميكرونيدلينج', 'ابر ديرما', 'microneedling'] },
    { id: 'acne', name: 'خطة علاج حبوب الشباب (شهرية)', price: '1,000 جنيه شهريًا مع المتابعة', minutes: 30, keys: ['حبوب', 'شباب', 'بثور', 'acne'] },
    { id: 'pigment', name: 'كشف التصبغات والكلف', price: '400 جنيه', minutes: 30, keys: ['تصبغات', 'كلف', 'نمش', 'pigmentation'] },
    { id: 'wart', name: 'إزالة ثالول أو زوائد جلدية بالكي', price: '600 جنيه للزويدة الأولى و150 جنيه لكل زيادة', minutes: 30, keys: ['ثالول', 'زوائد', 'سنطه', 'wart'] },
    { id: 'mole', name: 'فحص الشامات بالديرموسكوب', price: '500 جنيه', minutes: 30, keys: ['شامه', 'شامات', 'ديرموسكوب', 'mole'] },
    { id: 'hairloss', name: 'كشف تساقط الشعر', price: '400 جنيه', minutes: 30, keys: ['تساقط', 'الشعر بيقع', 'صلع', 'hair loss'] },
    { id: 'hydrafacial', name: 'تنظيف بشرة هيدرافيشل', price: '1,200 جنيه', minutes: 60, keys: ['تنظيف بشره', 'هيدرافيشل', 'hydrafacial'] },
    { id: 'hifu', name: 'هايفو شد الوجه', price: 'من 6,000 جنيه', minutes: 60, keys: ['هايفو', 'شد الوجه', 'hifu'] },
    { id: 'tattoo', name: 'إزالة تاتو بالليزر', price: 'من 800 إلى 1,500 جنيه للجلسة حسب الحجم', minutes: 45, keys: ['تاتو', 'tattoo'] },
    { id: 'child', name: 'كشف جلدية أطفال', price: '350 جنيه', minutes: 30, keys: ['اطفال', 'طفل', 'child'] },
    { id: 'consult_laser', name: 'استشارة ليزر (كشف + خطة جلسات)', price: '300 جنيه', minutes: 30, keys: ['استشاره ليزر', 'خطه ليزر', 'laser consultation'] }
  ];
  const COMMON = ['exam1', 'laser_face', 'laser_full', 'acne', 'pigment', 'hairloss', 'filler', 'prp'];

  const PRICE = ['بكام', 'كام', 'سعر', 'اسعار', 'اسعاركم', 'تكلفه', 'price', 'cost', 'how much', 'كم'];
  const BOOK = ['احجز', 'اححز', 'حجز', 'ميعاد', 'موعد', 'عايز اجي', 'ممكن اجي', 'book', 'appointment', 'reserve'];
  const HOURS = ['بتفتحوا', 'بتفتح', 'فاتحين', 'مواعيد العمل', 'امتي بتقفلوا', 'بتقفلوا', 'ساعات العمل', 'open', 'hours', 'بتشتغلوا'];
  const LOC = ['فين', 'عنوان', 'العنوان', 'مكانكم', 'المكان', 'ازاي اوصل', 'where', 'address', 'لوكيشن', 'location'];
  const PAY = ['انستاباي', 'instapay', 'فودافون كاش', 'كاش', 'فيزا', 'ماستركارد', 'دفع', 'pay', 'visa'];
  const INS = ['تامين', 'insurance'];
  const DOCS = ['الدكاتره', 'دكاتره', 'مين الدكتور', 'مين بيكشف', 'doctor', 'doctors'];
  const GREET = ['السلام عليكم', 'سلام عليكم', 'اهلا', 'هاي', 'هالو', 'hi', 'hello', 'صباح الخير', 'مساء الخير', 'ازيك'];
  const THANKS = ['شكرا', 'متشكر', 'تسلم', 'thanks', 'thank you', 'ربنا يخليك'];
  const URGENT = ['حساسيه شديده', 'تورم', 'ورم في وشي', 'ورم في الوش', 'نزيف', 'حرق', 'حروق', 'الم شديد', 'بنتفق', 'ضيق نفس', 'اغماء', 'حراره عاليه', 'صديد'];

  const K = a => a.map(norm);
  const PRICE_K = K(PRICE), BOOK_K = K(BOOK), HOURS_K = K(HOURS), LOC_K = K(LOC), PAY_K = K(PAY),
    INS_K = K(INS), DOCS_K = K(DOCS), GREET_K = K(GREET), THANKS_K = K(THANKS), URGENT_K = K(URGENT);
  SERVICES.forEach(s => { s.keys = K(s.keys); });

  /* ---------------- helpers ---------------- */
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const WD_NAMES = { 'السبت': 6, 'الاحد': 0, 'الاثنين': 1, 'الاتنين': 1, 'الثلاثاء': 2, 'التلات': 2, 'الاربعاء': 3, 'الاربع': 3, 'الخميس': 4, 'الجمعه': 5 };

  function norm(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[٠-٩]/g, ch => AR.indexOf(ch))
      .replace(/[^\p{L}\p{N}\s:.\/-]/gu, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  const hit = (n, arr) => arr.some(k => n.indexOf(k) !== -1);
  const pad = x => String(x).padStart(2, '0');
  const ymd = (y, m, d) => y + '-' + pad(m) + '-' + pad(d);
  function wdOf(ds) { const p = ds.split('-').map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay(); }
  function addDays(ds, n) {
    const p = ds.split('-').map(Number);
    const t = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n));
    return ymd(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
  }
  const toMin = hm => { const p = hm.split(':').map(Number); return p[0] * 60 + p[1]; };
  const fromMin = t => pad(Math.floor(t / 60)) + ':' + pad(t % 60);
  function prettyDate(ds) { const p = ds.split('-').map(Number); return CLINIC.days[wdOf(ds)] + ' ' + p[2] + ' ' + MONTHS[p[1] - 1]; }
  function prettyTime(hm) {
    const p = hm.split(':').map(Number); let h = p[0]; const ap = h < 12 ? 'ص' : 'م';
    h = h % 12; if (h === 0) h = 12;
    return h + ':' + pad(p[1]) + ' ' + ap;
  }
  function cairoNow(d) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(d || new Date());
    const g = k => parts.find(x => x.type === k).value;
    const y = +g('year'), m = +g('month'), dd = +g('day');
    let hh = +g('hour'); if (hh === 24) hh = 0;
    return { y, m, d: dd, hh, mm: +g('minute'), wd: wdOf(ymd(y, m, dd)), dateStr: ymd(y, m, dd) };
  }
  const svcById = id => SERVICES.find(s => s.id === id);
  function matchService(n) {
    let best = null, bestScore = 0;
    for (const s of SERVICES) {
      for (const k of s.keys) {
        if (n.indexOf(k) !== -1 && k.length > bestScore) { best = s; bestScore = k.length; }
      }
    }
    return best;
  }
  function slotsFor(ds, svc, bookings, now) {
    const ranges = CLINIC.hours[wdOf(ds)] || [];
    const dur = (svc && svc.minutes) || 30;
    const out = [];
    if (ds < now.dateStr) return out;
    const cut = now.hh * 60 + now.mm + CLINIC.minNoticeMin;
    for (const r of ranges) {
      for (let t = toMin(r[0]); t + dur <= toMin(r[1]); t += 30) {
        const hm = fromMin(t);
        if (ds === now.dateStr && t < cut) continue;
        if (bookings.some(b => b.date === ds && b.time === hm)) continue;
        out.push(hm);
      }
    }
    return out;
  }
  function parseTime(n) {
    if (validPhone(n)) return null;
    let m = n.match(/(\d{1,2})\s*[:.]\s*(\d{2})/);
    if (m) return pad(+m[1]) + ':' + m[2];
    m = n.match(/(\d{1,2})/);
    if (!m) return null;
    let h = +m[1];
    const pm = /(م|مساء|العصر|بالليل|بليل|الليل)/.test(n);
    const am = /(ص|صباح|الصبح)/.test(n);
    if (pm) { if (h < 12) h += 12; }
    else if (am) { if (h === 12) h = 0; }
    else if (h <= 7) h += 12;
    if (h > 23) return null;
    return pad(h) + ':00';
  }
  function parseDay(n, now) {
    if (/بعد بكره|بعد بكرة/.test(n)) return addDays(now.dateStr, 2);
    if (/بكره|بكرة|غدا|غدًا/.test(n)) return addDays(now.dateStr, 1);
    if (/النهارده|النهاردة|دلوقتي|today/.test(n)) return now.dateStr;
    const dmy = n.match(/(\d{1,2})\s*[\/-]\s*(\d{1,2})(?:\s*[\/-]\s*(\d{2,4}))?/);
    if (dmy) {
      const d = +dmy[1], mo = +dmy[2];
      let y = dmy[3] ? +dmy[3] : now.y;
      if (y < 100) y += 2000;
      if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) return ymd(y, mo, d);
    }
    for (const w in WD_NAMES) {
      if (n.indexOf(w) !== -1) {
        let diff = (WD_NAMES[w] - now.wd + 7) % 7;
        if (/الاسبوع الجاي|الاسبوع القادم|next week/.test(n)) diff = diff === 0 ? 7 : diff + 7;
        return addDays(now.dateStr, diff);
      }
    }
    if (/اول ميعاد|اقرب ميعاد|any time|first available/.test(n)) return 'ANY';
    return null;
  }
  function validPhone(t) {
    const d = norm(t).replace(/[^\d+]/g, '').replace(/^\+?20/, '0');
    return /^01[0125]\d{8}$/.test(d) ? d : null;
  }
  const doctorFor = id => {
    if (/laser|fractional|filler|botox|hifu|tattoo|hydrafacial|peel|microneedle|consult_laser/.test(id)) return CLINIC.doctors[2].name;
    if (/prp|hairloss/.test(id)) return CLINIC.doctors[1].name;
    return CLINIC.doctors[0].name;
  };
  function dayHours(ds) {
    const r = CLINIC.hours[wdOf(ds)] || [];
    return r.length ? r.map(x => x[0] + '-' + x[1]).join(' و ') : 'مقفول';
  }

  /* ---------------- engine ---------------- */
  function Engine(opts) {
    opts = opts || {};
    this.clock = opts.clock || function () { return new Date(); };
    this.store = opts.store || { bookings: [], leads: [] };
    if (!this.store.bookings) this.store.bookings = [];
    if (!this.store.leads) this.store.leads = [];
    this.save = opts.save || function () { };
    this.state = null;
    this.draft = {};
  }
  Engine.prototype.now = function () { return cairoNow(this.clock()); };
  Engine.prototype.say = function (text, options) { return { text: text, options: options || [] }; };

  Engine.prototype.reply = function (raw) {
    const txt = String(raw == null ? '' : raw).trim();
    const n = norm(txt);
    if (!n) return this.say('اكتب سؤالك وأنا أجاوبك.');
    if (/^(بلاش|الغاء العمليه|من الاول|ابدا من جديد|لا شكرا)$/.test(n)) {
      this.state = null; this.draft = {};
      return this.say('تمام، بلاش الحجز. تحب أساعدك في إيه؟');
    }
    if (this.state) return this.step(n, txt);
    return this.route(n, txt);
  };

  Engine.prototype.route = function (n, txt) {
    const now = this.now();
    if (hit(n, URGENT_K)) {
      return this.say('الحالات دي محتاجة حد يشوفها بسرعة، ومش هينفع أستنى عليك في الشات. اتصل بالعيادة على ' + CLINIC.phone +
        '، ولو في تورم في الوش أو ضيق نفس أو حرق كبير روح أقرب مستشفى على طول. تحب أسيب رقمك لفريق العيادة يتصل بيك؟ اكتب رقمك.', []);
    }
    if (/حجوزاتي|حجزت ايه|my booking/.test(n)) return this.myBookings(n);
    if (/الغاء|الغي|مش هقدر اجي|مش جاي|cancel/.test(n)) return this.startCancel(n, txt);
    if (hit(n, BOOK_K)) return this.startBooking(matchService(n), n);

    if (/(كام جلسه|عدد الجلسات|sessions)/.test(n) && /(محتاج|باخد|هاخد|لازم|بتاخد|sessions)/.test(n)) {
      return this.say('الليزر عادة من 6 لـ 8 جلسات، بين الجلسة والتانية 4 لـ 6 أسابيع، والنتيجة بتختلف من بشرة لبشرة. الدكتورة بتحدد العدد في الكشف.');
    }
    if (/مؤلم|بيوجع|وجع|pain/.test(n)) return this.say('الجلسة إحساسها زي وخز بسيط أو كاوتش مطاطي على الجلد، ومعظم الناس بتستحملها من غير بنج. لو حساسيتك عالية بنستخدم كريم مخدر قبل الجلسة.');
    if (/بيقعد قد ايه|بتقعد قد ايه|مده الفيلر/.test(n)) return this.say('الفيلر بيعيش من 6 لـ 12 شهر حسب النوع ومنطقة الحقن.');
    if (/حامل|مرضع|رضاعه|pregnan/.test(n)) return this.say('الحمل والرضاعة محتاجين كشف من الدكتورة الأول قبل أي جلسة ليزر أو فيلر، ومش بنعمل جلسات من غير موافقتها.');
    if (/تحت 18|سن المراهقه/.test(n)) return this.say('تحت 18 سنة بنحتاج ولي أمر معاك في الكشف.');
    if (/جلسه تجربه|تجربه/.test(n)) return this.say('مفيش جلسة تجربة، بس استشارة الليزر 300 جنيه وفيها كشف وخطة جلسات واضحة بالسعر.');

    const svc = matchService(n);
    if (hit(n, PRICE_K)) return this.say(svc ? priceLine(svc) : priceList());
    if (svc) return this.say(priceLine(svc));

    if (hit(n, HOURS_K)) return this.say(hoursReply(n, now));
    if (hit(n, LOC_K)) return this.say('العيادة في ' + CLINIC.address + '. أقرب حاجة ليها ميدان لبنان، والمواعيد ' + dayHours(now.dateStr) + ' النهاردة.');
    if (hit(n, PAY_K)) return this.say('بنقبل ' + CLINIC.pay + '.');
    if (hit(n, INS_K)) return this.say(CLINIC.insurance + '.');
    if (hit(n, DOCS_K)) return this.say(CLINIC.doctors.map(d => d.name + ' — ' + d.spec).join('\n'));
    if (/الخدمات|بتعملوا ايه|عندكم ايه|services/.test(n)) return this.say(priceList());
    if (hit(n, GREET_K)) return this.say('أهلًا بيك في ' + CLINIC.name + ' 👋 أنا مساعد العيادة. أقدر أقولك الأسعار والمواعيد، وأحجزلك ميعاد، أو أسيب رقمك لفريق العيادة. تحب نساعدك في إيه؟');
    if (hit(n, THANKS_K)) return this.say('العفو 🙂 لو محتاج حاجة تانية أنا هنا.');
    return this.handoffOffer(txt);
  };

  function priceLine(svc) { return svc.name + ': ' + svc.price + '.'; }
  function priceList() {
    const ids = ['exam1', 'laser_face', 'laser_full', 'acne', 'pigment', 'hairloss', 'filler', 'prp'];
    return 'أهم الأسعار عندنا:\n' + ids.map(id => '• ' + priceLine(svcById(id))).join('\n') +
      '\nعايز سعر خدمة معينة؟ اكتب اسمها (مثلًا: الفيلر، البلازما، إزالة التاتو).';
  }
  function hoursReply(n, now) {
    for (const w in WD_NAMES) {
      if (n.indexOf(w) !== -1) {
        const wd = WD_NAMES[w];
        const ds = addDays(now.dateStr, (wd - now.wd + 7) % 7);
        const r = CLINIC.hours[wd] || [];
        return CLINIC.days[wd] + ': ' + (r.length ? r.map(x => x[0] + '-' + x[1]).join(' و ') : 'مقفول') +
          (wd === 5 ? ' (الجمعة بنفتح بالليل بس)' : '') + '.';
      }
    }
    return 'مواعيدنا: السبت للخميس من 11 الصبح لـ 3 العصر، ومن 5 لـ 10 بالليل. الجمعة من 5 لـ 9 بالليل بس.';
  }

  Engine.prototype.startBooking = function (svc, n) {
    this.draft = {};
    if (!svc) {
      this.state = 'service';
      return this.say('تمام، نحجز. تحب تحجز إيه؟', COMMON.map(id => { const s = svcById(id); return [s.name, s.name]; }));
    }
    this.draft.service = svc.id;
    this.state = 'day';
    const now = this.now();
    const ds = n ? parseDay(n, now) : null;
    if (ds && ds !== 'ANY' && ds >= now.dateStr) return this.offerSlots(ds, svc);
    if (ds === 'ANY') {
      for (let i = 0; i <= CLINIC.maxDays; i++) {
        const cand = addDays(now.dateStr, i);
        if (slotsFor(cand, svc, this.store.bookings, now).length) return this.offerSlots(cand, svc);
      }
    }
    return this.say('تمام، ' + svc.name + '. تحب تجي امتى؟',
      [['النهاردة', 'النهاردة'], ['بكرة', 'بكرة'], ['بعد بكرة', 'بعد بكرة'], ['أول ميعاد فاضي', 'أول ميعاد فاضي']]);
  };

  Engine.prototype.startCancel = function (n, txt) {
    const code = (txt.match(/[A-Za-z]-?\d{3,6}/) || [])[0];
    if (code) return this.doCancel(code.toUpperCase());
    const ph = validPhone(txt);
    if (ph) return this.doCancelByPhone(ph);
    if (!this.store.bookings.length) return this.say('مفيش حجوزات متسجلة من المتصفح ده، فمفيش حاجة ألغيها.');
    this.state = 'cancel';
    return this.say('تمام، اكتب كود الحجز (زي D-1234) أو رقم الموبايل اللي حجزت بيه.');
  };

  Engine.prototype.doCancel = function (code) {
    const i = this.store.bookings.findIndex(b => b.code.toUpperCase() === code);
    if (i === -1) { this.state = 'cancel'; return this.say('مفيش حجز بالكود ده. جرب الكود تاني، أو اكتب رقم الموبايل.'); }
    const b = this.store.bookings.splice(i, 1)[0];
    this.save(); this.state = null;
    return this.say('تم إلغاء الحجز ' + b.code + ' ✅\n' + b.service + ' — ' + prettyDate(b.date) + ' الساعة ' + prettyTime(b.time) +
      '.\nالميعاد رجع فاضي تاني، ولو حابب نحجزلك ميعاد تاني قولّي.', [['احجز ميعاد تاني', 'عايز أحجز']]);
  };

  Engine.prototype.doCancelByPhone = function (ph) {
    const mine = this.store.bookings.filter(b => b.phone === ph);
    if (!mine.length) return this.say('مفيش حجوزات على الرقم ده.');
    if (mine.length === 1) return this.doCancel(mine[0].code);
    return this.say('على الرقم ده فيه أكتر من حجز، اكتب كود الحجز اللي عايز تلغيه: ' + mine.map(b => b.code).join('، '));
  };

  Engine.prototype.myBookings = function (n) {
    const ph = validPhone(n);
    const list = ph ? this.store.bookings.filter(b => b.phone === ph) : this.store.bookings;
    if (!list.length) return this.say('مفيش حجوزات متسجلة.');
    return this.say(list.map(b => '• ' + b.service + ' — ' + prettyDate(b.date) + ' الساعة ' + prettyTime(b.time) + ' (كود ' + b.code + ')').join('\n'));
  };

  Engine.prototype.step = function (n, txt) {
    const now = this.now();
    const self = this;
    if (this.state === 'service') {
      const svc = matchService(n);
      if (!svc) return this.say('مش لاقي الخدمة دي في القائمة. اكتب اسم الخدمة (مثلًا: كشف أول مرة، ليزر الوجه، فيلر، بلازما) أو اختار من اللي تحت.',
        COMMON.map(id => { const s = svcById(id); return [s.name, s.name]; }));
      this.draft = { service: svc.id };
      this.state = 'day';
      return this.say('تمام، ' + svc.name + '. تحب تجي امتى؟',
        [['النهاردة', 'النهاردة'], ['بكرة', 'بكرة'], ['بعد بكرة', 'بعد بكرة'], ['أول ميعاد فاضي', 'أول ميعاد فاضي']]);
    }
    if (this.state === 'day') {
      let ds = parseDay(n, now);
      const svc = svcById(this.draft.service);
      if (ds === 'ANY') {
        ds = null;
        for (let i = 0; i <= CLINIC.maxDays; i++) {
          const cand = addDays(now.dateStr, i);
          if (slotsFor(cand, svc, this.store.bookings, now).length) { ds = cand; break; }
        }
        if (!ds) return this.say('مفيش مواعيد فاضية في الشهر الجاي. تحب أسيب رقمك والعيادة تكلمك؟');
      }
      if (!ds) return this.say('مش فهمت اليوم. اكتب: النهاردة، بكرة، أو اسم اليوم (الخميس مثلًا)، أو تاريخ زي 18/12.');
      if (ds < now.dateStr) return this.say('التاريخ ده عدّى. تحب أجيبلك أقرب مواعيد؟', [['أول ميعاد فاضي', 'أول ميعاد فاضي']]);
      return this.offerSlots(ds, svc);
    }
    if (this.state === 'slot') {
      const svc = svcById(this.draft.service);
      const list = slotsFor(this.draft.date, svc, this.store.bookings, now);
      const t = parseTime(n);
      if (t && list.indexOf(t) !== -1) {
        this.draft.time = t;
        this.state = 'name';
        return this.say('تمام، ' + prettyDate(this.draft.date) + ' الساعة ' + prettyTime(t) + '. اسمك إيه؟ (لو بتجرب الديمو اكتب اسم مستعار)');
      }
      if (t) return this.say('الميعاد ده مش فاضي. الفاضي يوم ' + prettyDate(this.draft.date) + ' هو:',
        list.slice(0, 6).map(x => [prettyTime(x), 'الساعة ' + x]));
      return this.say('اختار ميعاد من اللي تحت، أو اكتب الساعة (مثلًا: الساعة 6).',
        list.slice(0, 6).map(x => [prettyTime(x), 'الساعة ' + x]));
    }
    if (this.state === 'name') {
      const name = txt.replace(/[<>]/g, '').slice(0, 40).trim();
      if (name.length < 2 || /\d{5,}/.test(name)) return this.say('اكتب الاسم الأول بس، من غير أرقام.');
      this.draft.name = name;
      this.state = 'phone';
      return this.say('وباقي رقم موبايل للتواصل (11 رقم بيبدأ بـ 01). لو بتجرب الديمو استخدم رقم غير حقيقي.');
    }
    if (this.state === 'phone') {
      const ph = validPhone(txt);
      if (!ph) return this.say('الرقم مش مظبوط. لازم 11 رقم ويبدأ بـ 010 أو 011 أو 012 أو 015.');
      return this.confirm(ph);
    }
    if (this.state === 'cancel') {
      const code = (txt.match(/[A-Za-z]-?\d{3,6}/) || [])[0];
      if (code) return this.doCancel(code.toUpperCase());
      const ph = validPhone(txt);
      if (ph) return this.doCancelByPhone(ph);
      this.state = null;
      return this.say('مفيش كود ولا رقم واضح. لو حابب تلغي حجز ابعتلي كود الحجز من رسالة التأكيد.');
    }
    if (this.state === 'offer') {
      if (/سيب|رقم|اتصل|كلموني|كلمني|hand/.test(n)) {
        this.state = 'handoff';
        return this.say('تمام، اكتب رقم موبايلك وفريق العيادة هيكلمك في مواعيد العمل.');
      }
      this.state = null;
      return this.route(n, txt);
    }
    if (this.state === 'handoff') {
      const ph = validPhone(txt);
      if (!ph) return this.say('اكتب رقم موبايل صحيح (11 رقم بيبدأ بـ 01)، أو اكتب "بلاش" لو مش عايز.');
      this.store.leads.push({ phone: ph, note: this.draft.note || '', at: new Date().toISOString() });
      this.save(); this.state = null; this.draft = {};
      return this.say('تمام، سجلت طلبك وفريق العيادة هيكلمك على ' + ph + ' في مواعيد العمل. لو مستعجل اتصل بينا على ' + CLINIC.phone + '.');
    }
    this.state = null;
    return this.say('تحب نساعدك في إيه؟');
  };

  Engine.prototype.offerSlots = function (ds, svc) {
    const now = this.now();
    const list = slotsFor(ds, svc, this.store.bookings, now);
    if (!list.length) {
      let next = null;
      for (let i = 1; i <= CLINIC.maxDays; i++) {
        const cand = addDays(ds, i);
        if (slotsFor(cand, svc, this.store.bookings, now).length) { next = cand; break; }
      }
      this.state = 'day';
      if (!next) return this.say('مفيش مواعيد فاضية يوم ' + prettyDate(ds) + ' ولا في الشهر اللي جاي.');
      return this.say('مفيش مواعيد فاضية يوم ' + prettyDate(ds) + ' (مواعيد اليوم ' + dayHours(ds) + '). أقرب يوم فيه مواعيد ' + prettyDate(next) + '. تحب أحجزلك فيه؟',
        [['أيوه، ' + prettyDate(next), 'أول ميعاد فاضي']]);
    }
    this.draft.date = ds;
    this.state = 'slot';
    return this.say('المواعيد الفاضية يوم ' + prettyDate(ds) + ':', list.slice(0, 6).map(x => [prettyTime(x), 'الساعة ' + x]));
  };

  Engine.prototype.handoffOffer = function (txt) {
    this.state = 'offer';
    this.draft.note = txt;
    return this.say('مش متأكد إني أقدر أجاوب على ده، ومش هخمّن. أقدر أقولك الأسعار والمواعيد وأحجزلك، أو أسيب رسالتك لفريق العيادة يرد عليك.',
      [['الأسعار والمواعيد', 'الأسعار كام؟'], ['احجز ميعاد', 'عايز أحجز'], ['سيب رقمي للعيادة', 'سيب رقمي']]);
  };

  Engine.prototype.handoff = function (txt) {
    this.state = 'handoff';
    this.draft.note = txt;
    return this.say('مش متأكد إني أقدر أجاوب على ده، ومش هخمّن. أقدر أسيب رسالتك لفريق العيادة يرد عليك. اكتب رقم موبايلك، أو اكتب "بلاش".');
  };

  Engine.prototype.confirm = function (ph) {
    const svc = svcById(this.draft.service);
    const code = 'D-' + (1000 + Math.floor(Math.random() * 9000));
    const b = {
      code: code, service: svc.name, serviceId: svc.id, date: this.draft.date, time: this.draft.time,
      name: this.draft.name, phone: ph, doctor: doctorFor(svc.id), created: new Date().toISOString()
    };
    this.store.bookings.push(b);
    this.save();
    this.state = null;
    this.draft = {};
    return this.say('تم الحجز ✅\n' + b.service + '\n' + prettyDate(b.date) + ' الساعة ' + prettyTime(b.time) + '\nمع ' + b.doctor +
      '\nكود الحجز: ' + b.code + '\nلو عايز تلغيه اكتب: إلغاء الحجز ' + b.code + '\n\n(الحجز محفوظ في المتصفح ده للديمو. في النسخة الشغالة الحجز بيوصل لصاحب العيادة على موبايله، والتقويم مشترك بين كل الناس.)');
  };

  const API = { CLINIC: CLINIC, SERVICES: SERVICES, Engine: Engine, norm: norm, slotsFor: slotsFor, cairoNow: cairoNow, prettyDate: prettyDate, prettyTime: prettyTime, matchService: matchService };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  if (typeof window !== 'undefined') { root.LBAPI = API; ui(API); }

  /* ---------------- page ---------------- */
  function ui(API) {
    const store = (function () {
      let data = { bookings: [], leads: [] };
      try { const raw = localStorage.getItem('derma_demo_v1'); if (raw) data = JSON.parse(raw); } catch (e) { }
      if (!data.bookings) data.bookings = [];
      if (!data.leads) data.leads = [];
      if (!data.seeded) {
        const now = cairoNow(new Date());
        const d1 = addDays(now.dateStr, 1);
        const r1 = (CLINIC.hours[wdOf(d1)] || [['17:00', '22:00']])[0];
        const t1 = fromMin(toMin(r1[0]) + 60);
        data.bookings.push({ code: 'D-1042', service: 'كشف أول مرة (جلدية)', serviceId: 'exam1', date: d1, time: t1, name: 'حجز سابق (ديمو)', phone: '01000000000', doctor: CLINIC.doctors[0].name, created: new Date().toISOString(), seeded: true });
        data.seeded = true;
      }
      return {
        data: data,
        save: function () { try { localStorage.setItem('derma_demo_v1', JSON.stringify(data)); } catch (e) { } }
      };
    })();
    store.save();

    const eng = new Engine({ store: store.data, save: store.save });
    const $ = s => document.querySelector(s);
    $('#cname').textContent = CLINIC.name;
    $('#carea').textContent = CLINIC.area;
    $('#cphone').textContent = CLINIC.phone;
    $('#prices').innerHTML = SERVICES.map(s => '<tr><td>' + s.name + '</td><td>' + s.price + '</td></tr>').join('');
    $('#hours').textContent = CLINIC.days.map((d, i) => d + ': ' + ((CLINIC.hours[i] || []).length ? CLINIC.hours[i].map(x => x[0] + '-' + x[1]).join(', ') : 'مقفول')).join(' · ');
    $('#hoursnote').textContent = 'طوارئ الحساسية والحرق بنستقبلها في المواعيد وبنجرب نلاقي ميعاد في نفس اليوم. بعد المواعيد مفيش استقبال، والرسائل بتترد عليها الساعة 11 الصبح.';
    $('#docs').innerHTML = CLINIC.doctors.map(d => '<li>' + d.name + '<br><span>' + d.spec + '</span></li>').join('');
    const CHIPS = ['الأسعار كام؟', 'جلسة ليزر الوجه بكام؟', 'بتفتحوا الجمعة؟', 'العيادة فين؟', 'بتاخدوا إنستاباي؟',
      'الفيلر بكام؟', 'كام جلسة ليزر محتاجة؟', 'عندي حبوب في وشي، أعمل إيه؟', 'عايز أحجز كشف أول مرة بكرة', 'How much is a laser session?'];
    $('#chips').innerHTML = CHIPS.map(c => '<button>' + c + '</button>').join('');
    $('#chips').querySelectorAll('button').forEach(b => { b.onclick = () => window.LB.ask(b.textContent); });

    function renderPanel() {
      const b = store.data.bookings.slice().sort((x, y) => (x.date + x.time).localeCompare(y.date + y.time));
      const l = store.data.leads;
      let html = '';
      if (!b.length && !l.length) html = '<div class="empty">مفيش حجوزات ولا رسائل لسه. جرّب تحجز من الشات وهتلاقي الحجز ظهر هنا.</div>';
      b.forEach(x => {
        html += '<div class="bk"><b>' + x.code + '</b> · ' + x.service + '<br>' + prettyDate(x.date) + ' الساعة ' + prettyTime(x.time) +
          ' · ' + x.name + ' · <span dir="ltr">' + x.phone + '</span><br>' + x.doctor + '</div>';
      });
      l.forEach(x => { html += '<div class="bk"><b>رسالة للعيادة</b> · <span dir="ltr">' + x.phone + '</span><br>' + (x.note || '') + '</div>'; });
      html += '<button class="clr" type="button">امسح بيانات الديمو من المتصفح</button>';
      $('#panel').innerHTML = html;
      $('#panel').querySelector('.clr').onclick = function () {
        store.data.bookings = store.data.bookings.filter(x => x.seeded);
        store.data.leads = [];
        store.save(); renderPanel();
      };
    }
    renderPanel();

    /* widget */
    const css = '#lb-btn{position:fixed;right:20px;bottom:20px;width:58px;height:58px;border-radius:50%;border:0;background:var(--c);color:#fff;font-size:26px;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.3);z-index:99998}' +
      '#lb-box{position:fixed;right:20px;bottom:90px;width:340px;max-width:calc(100vw - 30px);height:480px;max-height:70vh;background:#fff;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.3);display:none;flex-direction:column;overflow:hidden;font:14px system-ui,Arial,sans-serif;z-index:99999;color:#17202a}' +
      '#lb-box.on{display:flex}#lb-h{background:var(--c);color:#fff;padding:12px 14px;font-weight:600}' +
      '#lb-m{flex:1;overflow:auto;padding:12px;background:#f3f6fa;display:flex;flex-direction:column;gap:7px}' +
      '.lb-b{max-width:84%;padding:8px 11px;border-radius:12px;white-space:pre-wrap;line-height:1.4}.lb-bot{background:#fff;border:1px solid #e1e7ee;align-self:flex-start}.lb-me{background:var(--c);color:#fff;align-self:flex-end}' +
      '.lb-o{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:84%}.lb-o button{border:1px solid var(--c);background:#fff;color:var(--c);border-radius:14px;padding:4px 10px;font-size:12.5px;cursor:pointer}.lb-o button:hover{background:var(--c);color:#fff}' +
      '#lb-f{display:flex;border-top:1px solid #e6ebf1}#lb-i{flex:1;border:0;padding:12px;font-size:14px;outline:none}#lb-s{border:0;background:#fff;color:var(--c);font-weight:700;padding:0 14px;cursor:pointer}';
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const btn = document.createElement('button'); btn.id = 'lb-btn';
    btn.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d="M4 4h16a2 2 0 012 2v10a2 2 0 01-2 2H9l-5 4v-4a2 2 0 01-2-2V6a2 2 0 012-2z"/></svg>';
    btn.setAttribute('aria-label', 'Chat');
    const box = document.createElement('div'); box.id = 'lb-box';
    box.innerHTML = '<div id="lb-h">' + CLINIC.name + '</div><div id="lb-m"></div><div id="lb-f"><input id="lb-i" placeholder="اكتب سؤالك..." autocomplete="off"><button id="lb-s" type="button">Send</button></div>';
    document.body.append(btn, box);
    const mEl = box.querySelector('#lb-m'), iEl = box.querySelector('#lb-i');
    const add = (t, me) => {
      const d = document.createElement('div'); d.className = 'lb-b ' + (me ? 'lb-me' : 'lb-bot');
      d.textContent = t; d.dir = 'auto'; mEl.appendChild(d); mEl.scrollTop = 1e6; return d;
    };
    const addOpts = opts => {
      if (!opts || !opts.length) return;
      const row = document.createElement('div'); row.className = 'lb-o';
      opts.forEach(o => {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = o[0];
        b.onclick = () => { row.remove(); send(o[1]); };
        row.appendChild(b);
      });
      mEl.appendChild(row); mEl.scrollTop = 1e6;
    };
    let busy = false;
    function send(text) {
      const t = String(text == null ? iEl.value : text).trim();
      if (!t || busy) return;
      if (text == null) iEl.value = '';
      busy = true; add(t, true);
      setTimeout(() => {
        const r = eng.reply(t);
        add(r.text, false); addOpts(r.options);
        renderPanel();
        busy = false;
      }, 220);
    }
    window.LB = { ask: t => { box.classList.add('on'); send(t); } };
    btn.onclick = () => box.classList.toggle('on');
    box.querySelector('#lb-s').onclick = () => send();
    iEl.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
