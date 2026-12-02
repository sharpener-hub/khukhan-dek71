/* =========================================================
   Workshop Content Data — DEK71 โรงเรียนขุขันธ์ จ.ศรีสะเกษ
   Aligned 100% with Khukhan TCAS 4-Round Workbook & Slides
   ========================================================= */

window.KHUKHAN_CONFIG = {
  supabaseUrl: 'https://ergfvdhtdhwumowbgxrl.supabase.co',
  supabaseKey: 'sb_publishable_CiG0SjnDmShn5Y3nxryl5g_y-99KRXf',
  liveUrl: 'https://sharpener-hub.github.io/khukhan-dek71/',
  hostPin: '7171',
  rooms: [
    { id: 'KHUKHAN71', label: 'ห้องรวม DEK71 ขุขันธ์' },
    { id: 'KHUKHAN-SCI', label: 'ห้องสายวิทย์ฯ (เช้า/บ่าย)' },
    { id: 'KHUKHAN-ART', label: 'ห้องสายศิลป์ฯ (เช้า/บ่าย)' }
  ]
};

window.LIVE_POLL = {
  question: 'ตอนนี้ DEK71 ขุขันธ์ เล็ง TCAS รอบไหนไว้เป็นเป้าหมายหลัก?',
  subtitle: 'เลือกได้ 1 ข้อ แล้วดูผลโหวตเพื่อนทั้งห้องขึ้นจอสด ๆ!',
  options: [
    { id: 'r1', label: 'รอบ 1 Portfolio — ปั้นพอร์ต + เขียน SOP ให้ปัง' },
    { id: 'r2', label: 'รอบ 2 Quota — ลุยโควตา มข. & The New NETSAT 2027' },
    { id: 'r3', label: 'รอบ 3 Admission — เก็บ TGAT / TPAT / A-Level เต็มสูบ' },
    { id: 'all', label: 'ยังไม่แน่ใจ / วางแผนเผื่อไว้ทุกรอบ!' }
  ]
};

window.DREAM_QUICK_CHIPS = [
  'แพทย์ มข.', 'พยาบาล', 'วิศวกรรมศาสตร์', 'ครุศาสตร์/ศึกษาศาสตร์',
  'เภสัช/ทันตะ', 'วิทย์คอม / AI', 'บัญชี / บริหาร', 'นิติศาสตร์ / รัฐศาสตร์',
  'อักษรฯ / มนุษยศาสตร์', 'นิเทศศาสตร์', 'สถาปัตยกรรม', 'เกษตร / วิทยาศาสตร์'
];

window.LIVE_QUIZ_TCAS = [
  {
    id: 'tq1',
    tag: 'TCAS 4 รอบ · กฎเหล็ก mytcas',
    q: 'น้องสอบติดรอบ 1 Portfolio แล้วเผลอกด "ยืนยันสิทธิ์" ไปแล้ว แต่อยากเปลี่ยนใจไปสอบรอบ 3 Admission ต้องทำอย่างไร?',
    choices: [
      'สมัครรอบ 3 ได้เลย ระบบตัดรอบ 1 ให้เอง',
      'ต้องกด "สละสิทธิ์" ในวันเวลาที่ ทปอ. กำหนด (ใช้สิทธิ์ได้ 1 ครั้ง)',
      'ปล่อยผ่านไม่ต้องทำอะไร เดี๋ยวสิทธิ์หลุดเอง',
      'สมัครรอบ 2 และ 3 พร้อมกันแล้วค่อยเลือกทีหลัง'
    ],
    answer: 1,
    tip: 'จำให้แม่น! ยืนยันสิทธิ์แล้วจะสมัครรอบถัดไปไม่ได้จนกว่าจะกด "สละสิทธิ์" และตลอดปี TCAS สละสิทธิ์ได้แค่ 1 ครั้งเท่านั้น!'
  },
  {
    id: 'tq2',
    tag: 'THE NEW NETSAT 2027 · มข. × Pearson',
    q: 'หัวใจสำคัญของข้อสอบ "The New NETSAT 2027" ที่ มข. ปรับโฉมใหม่ร่วมกับ Pearson คืออะไร?',
    choices: [
      'เน้นท่องจำสูตรและเนื้อหาให้ครบทุกบทแบบเก่า',
      'Thinking over Memorization — เน้นคิดวิเคราะห์และประยุกต์ใช้จริง',
      'เปลี่ยนเป็นข้อสอบเขียนเรียงความภาษาอังกฤษทั้งหมด',
      'ยกเลิกการใช้คะแนน NETSAT ในรอบโควตา มข.'
    ],
    answer: 1,
    tip: 'The New NETSAT 2027 เน้น "Thinking over Memorization" วัดสมรรถนะการคิด วิเคราะห์ เชื่อมโยง มากกว่าท่องจำ!'
  },
  {
    id: 'tq3',
    tag: 'TCAS รอบ 1 vs รอบ 2',
    q: 'ถ้าสอบติดรอบ 1 แต่ "ไม่ชอบคณะนี้" และอยากเก็บสิทธิ์ไปลุ้นรอบ 2 โควตา มข. โดยไม่เสียโควตาสละสิทธิ์ ควรกดปุ่มไหน?',
    choices: [
      'กด "ยืนยันสิทธิ์" แล้วค่อยไปสละสิทธิ์ทีหลัง',
      'กด "ไม่ใช้สิทธิ์" ในระบบ mytcas.com',
      'โทรไปแจ้งอาจารย์ที่ปรึกษาให้ลบชื่อออก',
      'ลบแอคเคานต์ mytcas แล้วสมัครใหม่'
    ],
    answer: 1,
    tip: 'กด "ไม่ใช้สิทธิ์" จะไม่นับเป็นการสละสิทธิ์! น้องสามารถไปต่อรอบ 2 และยังเก็บโควตาสละสิทธิ์ 1 ครั้งไว้เผื่อฉุกเฉินได้ด้วย'
  },
  {
    id: 'tq4',
    tag: 'TCAS รอบ 3 Admission',
    q: 'ในรอบ 3 Admission น้องสามารถเลือกจัดอันดับคณะ/สาขาได้สูงสุดกี่อันดับ และสูตรจัดอันดับที่พี่ชาร์ปแนะนำคืออะไร?',
    choices: [
      'สูงสุด 4 อันดับ (สูตร 1-2-1)',
      'สูงสุด 6 อันดับ (สูตร 2-2-2)',
      'สูงสุด 10 อันดับ (สูตร 3 คณะในฝัน : 4 คณะลุ้นได้ : 3 คณะเซฟตี้)',
      'เลือกได้ไม่จำกัดอันดับ ขึ้นอยู่กับค่าสมัคร'
    ],
    answer: 2,
    tip: 'รอบ 3 เลือกได้สูงสุด 10 อันดับ! ใช้สูตร 3-4-3 (ฝัน 3 · ลุ้น 4 · เซฟ 3) และห้ามใส่คณะที่ "ติดแล้วไม่เอา" เด็ดขาด'
  },
  {
    id: 'tq5',
    tag: 'ข้อสอบกลาง A-Level & TGAT',
    q: 'ข้อสอบกลางอย่าง TGAT / TPAT2–5 / A-Level จัดสอบโดยหน่วยงานใด?',
    choices: [
      'ทปอ. (ที่ประชุมอธิการบดีแห่งประเทศไทย) ผ่าน mytcas.com',
      'สทศ. (ผู้จัดสอบ O-NET)',
      'กรมการขนส่งทางบก',
      'แต่ละโรงเรียนออกข้อสอบเองทั้งหมด'
    ],
    answer: 0,
    tip: 'TGAT / TPAT2–5 / A-Level จัดสอบโดย ทปอ. (เช็กข้อมูลจริงที่ mytcas.com เสมอ ส่วน TPAT1 กสพท สมัครแยกตามประกาศ กสพท)'
  }
];

window.LIVE_QUIZ_SOP = [
  {
    id: 'sq1',
    tag: 'SOP ภาษาไทย · พี่เวฟ',
    q: 'ประโยคเปิดเรื่อง (Hook) ข้อไหนที่กรรมการอ่านแล้วอยากอ่านต่อมากที่สุด?',
    choices: [
      '"ตั้งแต่เด็ก ฉันมีความฝันอยากเป็นหมอเพื่อช่วยเหลือสังคม"',
      '"ดิฉันเป็นคนขยัน ตั้งใจเรียน มีความรับผิดชอบ และรักในวิชาวิทยาศาสตร์"',
      '"วันที่ยายลืมกินยาความดัน 3 วันติด ทำให้ฉันเริ่มออกแบบกล่องยาเตือนเสียงในโครงงาน ม.5"',
      '"มหาวิทยาลัยนี้มีชื่อเสียงและบรรยากาศดี ดิฉันจึงอยากเข้ามาศึกษา"'
    ],
    answer: 2,
    tip: 'สูตรพี่เวฟ: Show, Don\'t Tell! เปิดด้วย "เหตุการณ์จริงที่เจาะจง" แล้วเชื่อมเข้าสู่ลงมือทำ กรรมการจะจำเราได้ทันที!'
  },
  {
    id: 'sq2',
    tag: 'SOP ภาษาไทย · โครงสร้าง 5 ช่อง',
    q: 'เวลาเล่าผลงานหรือกิจกรรมใน SOP ควรเล่าแบบไหนให้กรรมการเห็นศักยภาพเราชัดที่สุด?',
    choices: [
      'ไล่ชื่อเกียรติบัตรให้ครบทุกใบตั้งแต่ม.1 ถึง ม.6 ให้มากที่สุด',
      'เล่าเหตุการณ์ → ปัญหาที่เจอ → สิ่งที่เราลงมือแก้ → บทเรียนที่ได้ (STAR)',
      'เขียนชมอาจารย์และมหาวิทยาลัยให้ยาวที่สุด 2 หน้ากระดาษ',
      'คัดลอกคำอธิบายรายวิชาจากเว็บคณะมาใส่ทั้งย่อหน้า'
    ],
    answer: 1,
    tip: 'กรรมการไม่ได้นับจำนวนเกียรติบัตร แต่มองหา "บทบาทจริง + การแก้ปัญหา + การเติบโต" ของเราจากกิจกรรมนั้น!'
  },
  {
    id: 'sq3',
    tag: 'SOP ภาษาอังกฤษ · พี่ชาร์ป',
    q: 'คำขึ้นต้น SOP ภาษาอังกฤษข้อไหนคือ "คำต้องห้ามยอดฮิต (Cliché)" ที่ควรหลีกเลี่ยงที่สุด?',
    choices: [
      '"Debugging my first sensor circuit at 2 a.m. taught me patience."',
      '"Since I was a child, I have always had a passion for helping people."',
      '"Growing up in Sisaket, I noticed how drought affects local jasmine rice farmers."',
      '"During my school science camp, I led a 4-member team to test water pH."'
    ],
    answer: 1,
    tip: 'พี่ชาร์ปเตือนแล้ว! "Since I was a child..." กับ "passion for..." กรรมการเจอวันละเป็นร้อยฉบับ เปลี่ยนเป็นฉากจริงของเราเลย!'
  },
  {
    id: 'sq4',
    tag: 'SOP ภาษาอังกฤษ · Smart AI Rule',
    q: 'การใช้ AI (เช่น ChatGPT / Gemini) ช่วยทำ SOP ภาษาอังกฤษ วิธีไหนปลอดภัยและได้คะแนนดีที่สุด?',
    choices: [
      'สั่ง AI ว่า "Write a 500-word SOP for Engineering" แล้วก๊อปส่งเลย',
      'ร่างเรื่องราว 5 ช่องจากชีวิตจริงเราเองก่อน แล้วให้ AI ช่วยตรวจ Grammar & ปรับคำให้กระชับ',
      'ใช้ AI แปลภาษาไทยเป็นอังกฤษตรงตัวโดยไม่อ่านทวน',
      'ให้ AI แต่งเรื่องกิจกรรมที่ไม่ได้ทำจริงให้ดูหรูขึ้น'
    ],
    answer: 1,
    tip: 'Smart AI Rule: "You are the Author, AI is the Editor" — เนื้อเรื่องและตัวตนต้องมาจากเรา 100% แล้วค่อยให้ AI ช่วยเกลาภาษา!'
  }
];

window.SURVIVOR_SCENARIOS = [
  {
    step: 'ด่าน 1 / 7 · เกมชิงสิทธิ์รอบ 1',
    title: 'ติดคณะสำรองรอบ 1 แต่ใจยังอยากลุ้นรอบ 2 โควตา มข.!',
    story: 'น้องยื่น Portfolio รอบ 1 แล้วสอบติดคณะที่ "ยังไม่ค่อยใช่" ขณะที่คะแนนสอบ NETSAT รอบแรกของน้องกำลังมาแรงมาก น้องควรกดปุ่มอะไรในระบบ mytcas.com?',
    choices: [
      { text: 'กด "ไม่ใช้สิทธิ์" เพื่อไปต่อรอบ 2 แบบไม่เสียโควตาสละสิทธิ์', correct: true, delta: 0, msg: 'เฉียบมาก! การกด "ไม่ใช้สิทธิ์" ทำให้ไปต่อรอบ 2 ได้เลย โดยยังเก็บสิทธิ์ "สละสิทธิ์ 1 ครั้ง" ไว้ใช้ยามจำเป็นจริง ๆ' },
      { text: 'กด "ยืนยันสิทธิ์" เก็บไว้ก่อน เดี๋ยวค่อยไปสมัครรอบ 2 เพิ่ม', correct: false, delta: -1, msg: 'ระวัง! ถ้ายืนยันสิทธิ์แล้ว ระบบจะล็อกไม่ให้สมัครรอบ 2 จนกว่าจะกดสละสิทธิ์ (ซึ่งใช้ได้แค่ 1 ครั้งตลอดปี!)' },
      { text: 'ไม่ต้องเข้าระบบ ปล่อยไว้เฉย ๆ ก็พอ', correct: false, delta: -1, msg: 'แม้ไม่กดยืนยันสิทธิ์จะถือว่าไม่ใช้สิทธิ์ แต่ควรเข้าไปกดยืนยันสถานะและเก็บหลักฐานหน้าจอใน mytcas.com ให้ชัวร์เสมอ!' }
    ]
  },
  {
    step: 'ด่าน 2 / 7 · The New NETSAT 2027',
    title: 'เจาะสนาม มข. โฉมใหม่ (มข. × Pearson)',
    story: 'DEK71 คือรุ่นที่เจอกับ "The New NETSAT 2027" พัฒนาร่วมกับ Pearson เพื่อนชวนอ่านหนังสือโต้รุ่งท่องนิยามศัพท์ยาว 50 หน้า น้องจะวางแผนเตรียมตัวยังไง?',
    choices: [
      { text: 'ฝึกอ่านโจทย์สถานการณ์จริง วิเคราะห์กราฟ/บทความ และเชื่อมโยงความรู้ (Thinking over Memorization)', correct: true, delta: 0, msg: 'ถูกต้อง 100%! The New NETSAT 2027 วัดสมรรถนะการคิดวิเคราะห์และการนำไปใช้จริง ไม่ใช่การท่องจำดื้อ ๆ' },
      { text: 'ท่องจำข้อสอบเก่าปี 2565 ทุกข้อให้ขึ้นใจโดยไม่ต้องทำความเข้าใจ', correct: false, delta: -1, msg: 'พลาดเลย! โครงสร้างใหม่เน้นแนวคิดประยุกต์ หากท่องจำอย่างเดียวจะไปสะดุดเมื่อเจอโจทย์สถานการณ์ใหม่' },
      { text: 'รอสอบรอบเดียวตอนปลาย ม.6 ค่อยเริ่มอ่าน', correct: false, delta: -1, msg: 'NETSAT มีให้สอบเก็บคะแนนได้ตั้งแต่ ม.5–ม.6! เริ่มลองสนามไว เห็นจุดอ่อนไว ได้เปรียบกว่าเยอะ' }
    ]
  },
  {
    step: 'ด่าน 3 / 7 · ปั้น Portfolio ให้เตะตากรรมการ',
    title: '30 วินาทีตัดสินชะตาพอร์ต!',
    story: 'กรรมการ 1 คนต้องอ่าน Portfolio วันละเกือบร้อยเล่ม! น้องมีเกียรติบัตร 25 ใบ (ตั้งแต่วิ่งมาราธอน ยันแข่งคัดลายมือ) จะยื่นเข้าคณะวิศวกรรมศาสตร์ น้องจะจัดเล่มยังไง?',
    choices: [
      { text: 'คัดเฉพาะ 5–6 ผลงานที่ตรงสายวิทย์-คณิต/โครงงาน/แก้ปัญหา แล้วเล่าบทบาทจริง + ผลลัพธ์ให้ชัด', correct: true, delta: 0, msg: 'ใช่เลย! "น้อยแต่ลึกและตรงคณะ" ชนะ "เยอะแต่จับฉ่าย" ขาดลอย กรรมการเห็นแล้วรู้เลยว่าน้องพร้อมเรียน!' },
      { text: 'ใส่ให้ครบทั้ง 25 ใบ ย่อรูปเล็ก ๆ แปะหน้าละ 8 ใบให้ดูขยัน', correct: false, delta: -1, msg: 'กรรมการตาลายแน่นอน! กิจกรรมที่ไม่เกี่ยวกับคณะไม่ได้ช่วยเพิ่มคะแนน แถมยังกลบผลงานเด่นของเราด้วย' },
      { text: 'เน้นตกแต่งกราฟิกวิบวับ ฟอนต์ 5 แบบ แต่ไม่ต้องอธิบายว่าทำอะไรในกิจกรรมนั้น', correct: false, delta: -1, msg: 'ดีไซน์สวยช่วยให้อ่านง่าย แต่ "เนื้อหาและบทบาทจริง" คือตัวตัดสินว่าผ่านหรือไม่ผ่าน!' }
    ]
  },
  {
    step: 'ด่าน 4 / 7 · กลยุทธ์รอบ 3 Admission',
    title: 'จัด 10 อันดับยังไงไม่ให้ "หลุดหมดทุกอันดับ"?',
    story: 'ถึงโค้งสุดท้ายรอบ 3 Admission น้องได้คะแนน TGAT + A-Level ออกมาแล้ว เพื่อนแนะนำให้ใส่อันดับ 1–10 เป็นคณะคะแนนสูงเวอร์ทั้งหมดเพราะ "ฝันให้ไกล" น้องจะจัดยังไง?',
    choices: [
      { text: 'ใช้สูตร 3-4-3: อันดับ 1–3 คณะในฝัน · อันดับ 4–7 คณะคะแนนสูสี · อันดับ 8–10 คณะเซฟตี้ที่ติดแล้วเรียนจริง', correct: true, delta: 0, msg: 'มือโปรสุด ๆ! สูตร 3-4-3 ช่วยให้ทั้งได้ลุ้นคณะในฝัน และมีที่เรียนชัวร์โดยไม่เสียใจทีหลัง' },
      { text: 'ใส่คณะที่คะแนนสูงเกินเราทุกอันดับ 10 อันดับ เผื่อฟลุก', correct: false, delta: -1, msg: 'เสี่ยงหลุดทั้ง 10 อันดับสูงมาก! ต้องเช็กสถิติคะแนนต่ำสุดย้อนหลัง + คะแนนฝืด-เฟ้อปีล่าสุดเสมอ' },
      { text: 'ใส่อันดับ 10 เป็นคณะอะไรก็ได้ที่คะแนนต่ำ ๆ แม้เราจะไม่คิดจะเรียน', correct: false, delta: -1, msg: 'กับดักยอดฮิต! ถ้าติดอันดับ 10 ที่ไม่อยากเรียนแล้วไม่เอา เท่ากับเสียอันดับไปฟรี ๆ ห้ามใส่คณะที่ติดแล้วไม่เรียนเด็ดขาด' }
    ]
  },
  {
    step: 'ด่าน 5 / 7 · ภารกิจเขียน SOP ภาษาไทย (พี่เวฟ)',
    title: 'ประโยคเปิด SOP แบบไหนไม่โดนปัดตก?',
    story: 'น้องกำลังเปิดหน้าว่างเขียน SOP ยื่นคณะพยาบาลศาสตร์/สาธารณสุขศาสตร์ ประโยคเปิดเรื่องแบบไหนที่จะดึงสายตากรรมการได้ตั้งแต่บรรทัดแรก?',
    choices: [
      { text: 'เล่าฉากจริงตอนช่วยดูแลผู้สูงอายุในชุมชน/ที่บ้าน แล้วเชื่อมสู่คำถามที่ทำให้อยากเรียนวิชานี้', correct: true, delta: 0, msg: 'สุดยอด! นี่คือเทคนิค Show, Don\'t Tell ของพี่เวฟ ทำให้เรื่องมีชีวิตและเป็นเรื่องที่มีแค่น้องคนเดียวที่เขียนได้' },
      { text: '"สวัสดีครับคณะกรรมการที่เคารพ ผมชื่อ... เรียนอยู่ รร.ขุขันธ์ ตั้งแต่เด็กผมชอบช่วยเหลือคน"', correct: false, delta: -1, msg: 'ซ้ำซากเกินไป! ชื่อ-โรงเรียนมีอยู่ในหน้าปกแล้ว อย่าเปลืองบรรทัดทองคำแรกไปกับการแนะนำตัวแบบใบสมัครงาน' },
      { text: 'ก๊อปคำคมสร้างแรงบันดาลใจจากอินเทอร์เน็ตมาแปะไว้ครึ่งหน้า', correct: false, delta: -1, msg: 'กรรมการอยากฟังเสียงของน้อง ไม่ใช่เสียงของนักปราชญ์! ใช้ประสบการณ์จริงของตัวเองทรงพลังกว่าเยอะ' }
    ]
  },
  {
    step: 'ด่าน 6 / 7 · ภารกิจ SOP ภาษาอังกฤษ (พี่ชาร์ป)',
    title: 'ใช้ AI ช่วยเขียน SOP ภาษาอังกฤษยังไงให้รอด?',
    story: 'น้องต้องส่ง SOP ภาษาอังกฤษ 1 หน้า แต่ไม่มั่นใจเรื่องไวยากรณ์ (Grammar) เลยเปิด AI ขึ้นมา น้องจะใช้งาน AI แบบไหน?',
    choices: [
      { text: 'เขียนโครง 5 ช่องและเรื่องจริงของเราเองก่อน แล้วให้ AI ช่วยเช็ก Grammar & ปรับประโยคให้เป็นธรรมชาติ (Smart AI Rule)', correct: true, delta: 0, msg: 'เป๊ะตามสูตรพี่ชาร์ป! You are the Author, AI is the Editor — ได้ทั้งภาษาเป๊ะและคงตัวตนจริง ตอบคำถามสัมภาษณ์ได้ 100%' },
      { text: 'พิมพ์สั้น ๆ ว่า "Write an impressive SOP for Computer Science" แล้วก๊อปส่งทั้งดุ้น', correct: false, delta: -1, msg: 'อันตรายมาก! สำนวน AI มักมีคำซ้ำ ๆ อย่าง delve/tapestry/testament แถมเวลาสัมภาษณ์กรรมการถามลึกจะตอบไม่ได้ทันที' },
      { text: 'เปิดพจนานุกรมหาคำศัพท์หรูที่สุดที่ตัวเองยังไม่รู้จักความหมายมายัดทุกประโยค', correct: false, delta: -1, msg: 'ภาษาอังกฤษที่ดีคือ "ชัดเจน กระชับ สื่อสารตรงประเด็น" ไม่ใช่ศัพท์ยากจนอ่านไม่รู้เรื่อง!' }
    ]
  },
  {
    step: 'ด่าน 7 / 7 · บอสใหญ่ก่อนสอบสัมภาษณ์',
    title: 'ทำไมต้อง "คณะนี้ มหาวิทยาลัยนี้"?',
    story: 'ในย่อหน้า "Why This University" ของ SOP น้องจะเขียนยังไงให้กรรมการรู้ว่าน้องไม่ได้ก๊อป SOP เดียวกันส่งไป 5 มหาวิทยาลัย?',
    choices: [
      { text: 'เจาะจงชื่อรายวิชา ห้องแล็บ โครงการ หรือจุดเด่นของคณะนั้น แล้วเชื่อมกับเป้าหมายที่น้องอยากทำ', correct: true, delta: 0, msg: 'ปิดเกมอย่างงดงาม! การทำการบ้านอ่านหลักสูตรจริงของคณะ แสดงให้เห็นความตั้งใจจริงที่เหนือกว่าคู่แข่ง 90%!' },
      { text: 'เขียนว่า "เพราะเป็นมหาวิทยาลัยชั้นนำ มีชื่อเสียง และบรรยากาศร่มรื่น"', correct: false, delta: -1, msg: 'ประโยคนี้เอาไปใช้กับมหาลัยไหนก็ได้บนโลก! กรรมการดูออกทันทีว่าน้องยังไม่ได้ศึกษาหลักสูตรจริง' },
      { text: 'เขียนแค่ว่า "ใกล้บ้าน เดินทางสะดวก"', correct: false, delta: -1, msg: 'แม้จะจริงใจ แต่ยังไม่พอที่จะพิสูจน์ความพร้อมทางวิชาการ ต้องผูกกับจุดเด่นหลักสูตรและเป้าหมายในอนาคตด้วย!' }
    ]
  }
];

window.SURVIVOR_ARCHETYPES = [
  {
    minScore: 7,
    badge: 'ระดับตำนาน DEK71 · 7/7 เต็ม!',
    title: 'ตัวตึงวางแผน TCAS ระดับมาสเตอร์',
    emoji: '🏆',
    desc: 'น้องเข้าใจระบบ TCAS 4 รอบ, The New NETSAT 2027 และหัวใจการเขียน SOP ไทย–อังกฤษแบบทะลุปรุโปร่ง พร้อมลุยทุกสนามและไม่ตกหลุมพรางแน่นอน!',
    checklist: [
      'เริ่มกรอกตาราง SOP 5 ช่องในแท็บ "ร่าง SOP" คืนนี้เลยตอนไฟกำลังติด',
      'เช็กเกณฑ์คะแนนปีล่าสุดที่ mytcas.com และ netsat.kku.ac.th',
      'เลือก 1 โครงงาน/กิจกรรมเด่น แล้วบันทึกหลักฐานภาพ + บทบาทให้ครบ'
    ]
  },
  {
    minScore: 5,
    badge: 'สายสตรอง DEK71 · รอดชัวร์!',
    title: 'นักล่าพอร์ต & โควตาสมองเพชร',
    emoji: '🚀',
    desc: 'พื้นฐานแน่นมาก! เก็บรายละเอียดอีกนิดเรื่องกฎสละสิทธิ์และการเล่าเรื่อง SOP แบบ Show, Don\'t Tell รับรองคณะในฝันอยู่แค่เอื้อม!',
    checklist: [
      'ทบทวนข้อที่พลาดเมื่อกี้ในชีท TCAS 4 รอบขุขันธ์',
      'ลองร่าง Hook เปิดเรื่อง SOP ภาษาไทย/อังกฤษ แบบไม่ใช้คำว่า "ตั้งแต่เด็ก"',
      'ตั้งเป้าคะแนน TGAT / NETSAT แล้วแบ่งตารางซ้อมโจทย์วิเคราะห์สัปดาห์ละ 3 วัน'
    ]
  },
  {
    minScore: 3,
    badge: 'สายลุยกำลังอัปเวล DEK71',
    title: 'นักสู้ Admission รอจังหวะพุ่ง',
    emoji: '⚡',
    desc: 'เริ่มเห็นภาพรวม TCAS แล้ว! แต่ยังมีกับดักเล็ก ๆ ที่อาจทำให้เสียสิทธิ์โดยไม่ตั้งใจ โชคดีมากที่มาลองสนามก่อนวันนี้!',
    checklist: [
      'ท่องกฎเหล็กให้ขึ้นใจ: "ไม่ใช้สิทธิ์ ≠ สละสิทธิ์" และสละสิทธิ์ได้แค่ 1 ครั้ง',
      'โฟกัสผลงานที่ตรงกับคณะในฝัน แทนการสะสมเกียรติบัตรแบบหว่านแห',
      'ใช้ตัวช่วย "SOP 5-Box Builder" ในเว็บนี้ลองร่างโครงเรื่องแรกของตัวเอง'
    ]
  },
  {
    minScore: 0,
    badge: 'มือใหม่ไฟแรง DEK71',
    title: 'ผู้กล้าเริ่มต้นใหม่ — ยังทัน 100%!',
    emoji: '🌱',
    desc: 'ไม่ต้องกังวล! น้องอยู่ ม.5–ม.6 การรู้กับดักตั้งแต่ตอนนี้คือแต้มต่อที่ใหญ่ที่สุด ลองเล่นซ้ำอีก 1 รอบแล้วจะเข้าใจระบบ TCAS ทั้งหมดใน 3 นาที!',
    checklist: [
      'เปิดเว็บ mytcas.com เพื่อค้นหาคณะในฝันและดูว่ารับรอบไหนบ้าง',
      'จดสรุป Key Takeaways 3 ข้อจากสไลด์พี่ชาร์ปและพี่เวฟวันนี้',
      'ลองกดเล่น TCAS Survivor อีกครั้งเพื่อพิชิต 7/7!'
    ]
  }
];

window.SOP_TEMPLATES = {
  th: {
    speaker: 'สูตรพี่เวฟ (สรวิชญ์ แก้วใส) — SOP ภาษาไทย ตรงตาราง 5 ช่อง ชีทหน้า 8',
    facultyPlaceholder: 'เช่น คณะแพทยศาสตร์ มข. / คณะวิศวกรรมศาสตร์ / คณะพยาบาลศาสตร์',
    boxes: [
      {
        id: 'hook',
        title: 'ช่องที่ 1: จุดเริ่มต้น / เหตุการณ์จุดประกาย (Hook)',
        hint: 'เล่าฉากจริง 1 เหตุการณ์ที่ทำให้สนใจสายนี้ (ห้ามเปิดว่า "ตั้งแต่เด็กฉันชอบ...")',
        placeholder: 'เช่น ตอน ม.5 ผมเห็นชาวบ้านใน อ.ขุขันธ์ ประสบปัญหา... ทำให้ผมตั้งคำถามว่า...',
        goodEx: '✅ ปัง: "เสียงแจ้งเตือนแอปวัดความชื้นในแปลงนาที่ผมลองต่อวงจร Arduino เองตอน ม.5 คือจุดเริ่มต้นที่ทำให้ผมหลงใหลวิศวกรรมเกษตรอัจฉริยะ"',
        badEx: '❌ พัง: "ตั้งแต่เด็กผมมีความฝันอยากเป็นวิศวกร เพราะเป็นคนขยันและชอบเรียนคณิตศาสตร์"'
      },
      {
        id: 'evidence',
        title: 'ช่องที่ 2: ผลงาน & ประสบการณ์ลงมือทำจริง (Evidence / STAR)',
        hint: 'เลือก 1–2 กิจกรรมเด่นที่ตรงคณะ ระบุ "บทบาทของเรา + ปัญหา + วิธีแก้ + ผลลัพธ์"',
        placeholder: 'เช่น ผมรับหน้าที่หัวหน้าทีมโครงงานวิทย์ฯ แก้ปัญหา... โดยทดลอง... จนได้ผลลัพธ์คือ...',
        goodEx: '✅ ปัง: "ในค่ายอาสาดูแลผู้สูงอายุ ผมออกแบบตารางสีช่วยจำเวลาทานยา ลดความสับสนของคุณตาคุณยายในชุมชนได้กว่า 15 ครัวเรือน"',
        badEx: '❌ พัง: "ผมเข้าร่วมค่ายอาสาและได้เกียรติบัตรมากมาย"'
      },
      {
        id: 'growth',
        title: 'ช่องที่ 3: จุดเปลี่ยน & สิ่งที่ได้เรียนรู้ (Growth / Reflection)',
        hint: 'ความผิดพลาดหรืออุปสรรคครั้งนั้นสอนทักษะอะไรที่ทำให้เราพร้อมเรียนคณะนี้?',
        placeholder: 'เช่น แม้การทดลองรอบแรกจะล้มเหลว แต่ทำให้ผมเรียนรู้การวิเคราะห์ข้อมูลอย่างเป็นระบบและทำงานเป็นทีม...',
        goodEx: '✅ ปัง: "การที่โครงงานตกรอบระดับเขตครั้งแรก สอนให้ผมรู้จักรับฟังจุดอ่อนของงานและกลับไปทดสอบซ้ำจนเข้าใจแก่นของปัญหา"',
        badEx: '❌ พัง: "กิจกรรมนี้ทำให้ผมได้ความรู้และประสบการณ์ที่ดีมาก"'
      },
      {
        id: 'why',
        title: 'ช่องที่ 4: ทำไมต้องคณะนี้ มหาวิทยาลัยนี้ (Why This Faculty)',
        hint: 'อ้างอิงชื่อวิชา ห้องแล็บ ศูนย์วิจัย หรือจุดเด่นเฉพาะของคณะที่น้องศึกษามาจริง',
        placeholder: 'เช่น หลักสูตรของคณะ... มีรายวิชา... และห้องปฏิบัติการ... ซึ่งตรงกับความสนใจของผมในด้าน...',
        goodEx: '✅ ปัง: "ผมประทับใจหลักสูตรวิศวกรรมคอมพิวเตอร์ มข. ที่เปิดโอกาสให้ทำโปรเจกต์ด้าน AI เพื่อชุมชนอีสานตั้งแต่ชั้นปีที่ 2"',
        badEx: '❌ พัง: "เพราะเป็นมหาวิทยาลัยที่มีชื่อเสียง บรรยากาศดี และใกล้บ้าน"'
      },
      {
        id: 'goal',
        title: 'ช่องที่ 5: เป้าหมายในอนาคต & สิ่งที่จะส่งต่อ (Future Impact)',
        hint: 'เรียนจบแล้วอยากสร้างคุณค่าอะไรให้วิชาชีพ ชุมชน หรือบ้านเกิด จ.ศรีสะเกษ?',
        placeholder: 'เช่น เมื่อสำเร็จการศึกษา ผมตั้งใจนำความรู้ไปพัฒนา... เพื่อยกระดับคุณภาพชีวิตคนในชุมชน...',
        goodEx: '✅ ปัง: "ผมตั้งเป้าพัฒนาเทคโนโลยีตรวจคุณภาพดินราคาประหยัด เพื่อช่วยเกษตรกรใน อ.ขุขันธ์ และภาคอีสานลดต้นทุนปุ๋ย"',
        badEx: '❌ พัง: "อยากเรียนจบมีงานทำดี ๆ และช่วยเหลือสังคม"'
      }
    ],
    cliches: [
      { pattern: /ตั้งแต่เด็ก|ตั้งแต่ยังเล็ก|สมัยเด็ก/g, word: 'ตั้งแต่เด็ก', fix: 'เปลี่ยนเป็น "เหตุการณ์จริงช่วง ม.ปลาย" ที่เจาะจงวัน/สถานการณ์ จะน่าเชื่อถือกว่ามาก!' },
      { pattern: /ความฝันของฉัน|ความฝันของผม|ใฝ่ฝันมาตลอด/g, word: 'ความฝันของฉัน/ผม', fix: 'แทนที่จะบอกว่า "ฝัน" ให้โชว์ว่า "ลงมือทำอะไรไปแล้วบ้าง" เพื่อพิสูจน์ความตั้งใจ!' },
      { pattern: /เป็นคนขยัน|ตั้งใจเรียน|มีความรับผิดชอบ/g, word: 'เป็นคนขยัน/ตั้งใจเรียน', fix: 'Show, Don\'t Tell! เล่าเหตุการณ์ที่พิสูจน์ความรับผิดชอบ แทนการชมตัวเองตรง ๆ' },
      { pattern: /ช่วยเหลือสังคม|พัฒนาประเทศ/g, word: 'ช่วยเหลือสังคม (กว้างเกินไป)', fix: 'ระบุกลุ่มเป้าหมายให้ชัด! เช่น ผู้สูงอายุในชุมชน, เกษตรกรในศรีสะเกษ, เด็กนักเรียนต่างจังหวัด' },
      { pattern: /มหาวิทยาลัยที่มีชื่อเสียง|บรรยากาศดี|ใกล้บ้าน/g, word: 'มีชื่อเสียง/บรรยากาศดี/ใกล้บ้าน', fix: 'เจาะจงชื่อรายวิชา หลักสูตร หรือห้องแล็บของคณะนั้น เพื่อให้กรรมการรู้ว่าเราทำการบ้านมาจริง!' }
    ]
  },
  en: {
    speaker: 'สูตรพี่ชาร์ป (สหโชค เพียรการ) — English SOP ตรงตาราง 5 ช่อง ชีทหน้า 16',
    facultyPlaceholder: 'e.g., Faculty of Engineering, Khon Kaen University / Medicine / Computer Science',
    boxes: [
      {
        id: 'hook',
        title: 'Box 1: The Hook (Specific Moment)',
        hint: 'Open with a vivid scene or question — AVOID "Since I was a child..."',
        placeholder: 'e.g., When my grandmother mixed up her blood pressure pills twice in one week, I decided to build a simple color-coded reminder...',
        goodEx: '✅ Strong: "Watching my first Python script predict local rainfall patterns in Sisaket sparked my determination to study Data Science."',
        badEx: '❌ Weak: "Since I was a child, I have always had a passion for technology."'
      },
      {
        id: 'evidence',
        title: 'Box 2: Evidence & Action (STAR Method)',
        hint: 'Highlight 1–2 concrete projects/activities: Situation, Task, Action, measurable Result.',
        placeholder: 'e.g., As the project lead for our M.5 science team, I designed a low-cost water pH tester and tested 12 community ponds...',
        goodEx: '✅ Strong: "Leading a 4-student team at Khukhan School, I built a solar-powered dryer that cut chili drying time by 35%."',
        badEx: '❌ Weak: "I joined many science camps and received a lot of certificates."'
      },
      {
        id: 'growth',
        title: 'Box 3: Growth & Key Lesson (Reflection)',
        hint: 'What challenge changed your mindset or built a skill needed for this major?',
        placeholder: 'e.g., Although our prototype failed twice, debugging the circuit taught me systematic troubleshooting and resilience...',
        goodEx: '✅ Strong: "Failing our first regional pitch taught me to translate complex technical data into clear solutions for real users."',
        badEx: '❌ Weak: "This activity gave me good experience and made me a better person."'
      },
      {
        id: 'why',
        title: 'Box 4: Why This Program & University',
        hint: 'Name a specific course, lab, professor, or program feature that fits your goals.',
        placeholder: 'e.g., The hands-on curriculum and AI Research Lab at KKU align directly with my goal of applying technology to rural healthcare...',
        goodEx: '✅ Strong: "KKU’s Biomedical Engineering lab and community-based clinical rotation offer the exact bridge between theory and rural impact I seek."',
        badEx: '❌ Weak: "Your university is famous, prestigious, and has a nice campus."'
      },
      {
        id: 'goal',
        title: 'Box 5: Future Vision & Contribution',
        hint: 'Connect your degree to a clear, realistic future impact for your field or community.',
        placeholder: 'e.g., After graduation, I aim to design affordable diagnostic tools for community hospitals across Northeastern Thailand...',
        goodEx: '✅ Strong: "Within five years of graduating, I aim to develop bilingual telemedicine tools that empower rural clinics in Sisaket."',
        badEx: '❌ Weak: "I want to get a good job and help society in the future."'
      }
    ],
    cliches: [
      { pattern: /since i was a child|since i was young|from a young age|ever since i was/gi, word: 'Since I was a child/young', fix: 'Too cliché! Start with a concrete high-school moment (M.4–M.6) instead.' },
      { pattern: /\bpassion for\b|\bpassionate about\b/gi, word: 'passion for / passionate about', fix: 'Overused! Show your curiosity through actions (e.g., "built", "investigated", "designed").' },
      { pattern: /\bdelve\b|\btapestry\b|\btestament to\b|\bembark on a journey\b|\bbeacon of\b/gi, word: 'AI Buzzword (delve/tapestry/testament)', fix: 'Red flag for AI-generated essays! Replace with clear, natural student English.' },
      { pattern: /\bmy dream is\b|\bi have always wanted\b/gi, word: 'My dream is / always wanted', fix: 'Swap "dream" for an active goal: "My goal is to..." backed by what you already tried.' },
      { pattern: /\bfamous university\b|\bprestigious\b|\bnice campus\b/gi, word: 'famous / prestigious / nice campus', fix: 'Name a real course, lab, or curriculum highlight from the faculty website!' }
    ]
  }
};
