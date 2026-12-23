const portfolioData = [
   {
    // Tribhumi
    categories: ['game','activity'],
    tags: ['Team','Competition', 'Character Modeling', 'Rigging','Animation', 'UX/UI', 'Story / Lore', 'Dialogue Writing', 'Quest Design'],
    title: 'Tribhumi : Ashes of Fate',
    video: ['https://drive.google.com/file/d/18V6ZmMGqWvF_1u_AM3FYs86LDPU6gBu6/view?usp=sharing'],
    videoCover: ['image/TribhumiCover.png'],
    imgs: ['image/Tribhumi01.png','image/Tribhumi02.png','image/Tribhumi03.png','image/Tribhumi04.png','image/Tribhumi05.png', 'image/Tribhumi06.jpg','image/Tribhumi07.jpg','image/Tribhumi08.jpg'],
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg', 'image/Tool_procreate.jpg','image/Tool_unity.png','image/Tool_ggsheet.png', 'image/Tool_word.png'],
    desc: {
      en: 'A Meta Quest 3 Mixed Reality action turn-based game using AI to help mitigate cybersickness',
      th: 'เกม Mixed Reality แนว Action Turn-Based บน Meta Quest 3 ที่ใช้ AI ช่วยลดอาการไซเบอร์ซิกเนส'
    },
    fullDesc: {
      en: [
        'Senior research thesis developing a Mixed Reality Game Using AI Controlling Player Interaction in Action Turn-Based Game for Mitigating Cybersickness, Tribhumi: Ashes of Fate game for Meta Quest 3 designed to mitigate cybersickness from the ground up. It combines tabletop-scale exploration on a scanned floor map with life-sized turn-based combat, perspective switching, and directional arm-swing attacks/parries, integrated with a Polar H10 chest strap and a two-part AI pipeline: an ONNX ANN Classifier estimating symptom severity from HRV and an RL Controller adapting enemy behavior each turn.',
        '',
        'What I Did',
        '• Co-designed the research methodology with the team and planned the overall research workflow.',
        '• Researched academic literature on MR hardware and cybersickness.',
        '• Co-designed core game systems and mechanics with the Game Design team.',
        '• Defined the Art Direction for characters and the overall game setting.',
        '• Led character 3D production from sculpting and rigging to animation.',
        '• Designed the narrative, lore, backstory, dialogue, quests, and quest progression.',
        '• Structured conditional databases for dialogue, quests, and events for smooth programmer integration.',
        '',
        'What I Learned',
        '• Gained academic insight into how MR hardware, game mechanics, AI, and cybersickness interact, including the limits of using stress/physiological proxies for cybersickness.',
        '• Learned to scope variables, sequence research pipelines, and align study execution with real software development.',
        '• Refined 3D modeling, rigging, and animation for MR performance constraints and viewing perspectives.',
        '• Learned to design flexible conditional quest, dialogue, and event databases that hand off cleanly to programmers.',
        '',
        'Competition & Showcase',
        'Entered the National Software Contest (NSC 2026) Entertainment Software track and advanced to the presentation round on July 23, 2026 at Thammasat University, Rangsit Campus (based on team records).'
      ].join('\n'),
      th: [
        'งานวิจัยและวิทยานิพนธ์จบ เรื่องการพัฒนาเกมความเป็นจริงผสมโดยใช้ปัญญาประดิษฐ์ควบคุมการโต้ตอบกับผู้เล่นในเกมรูปแบบแอคชั่นเทิร์นเบสเพื่อลดอาการไซเบอร์ซิกเนส ในชื่อเกม Tribhumi: Ashes of Fate เพื่อให้เล่นได้บนแว่น Meta Quest 3 โดยออกแบบกลไกเกมให้ลดอาการไซเบอร์ซิกเนสตั้งแต่โครงสร้างหลัก ทั้งการสลับระหว่างโหมดสำรวจบนแผนที่จำลองที่วางบนพื้นห้องจริงกับการต่อสู้แบบเทิร์นเบสขนาดเท่าคนจริง การสลับมุมมอง และการโจมตี-ปัดป้องที่สอดคล้องกับทิศทางการเหวี่ยงแขนจริง พร้อมเชื่อมสายคาดอก Polar H10 เข้ากับระบบ AI สองส่วน ได้แก่ ANN Classifier (รูปแบบ ONNX) สำหรับประเมินระดับอาการจาก HRV และ RL Controller สำหรับปรับพฤติกรรมศัตรูในแต่ละเทิร์น',
        '',
        'สิ่งที่ได้ทำ',
        '• ร่วมออกแบบรูปแบบและระเบียบวิธีวิจัยกับสมาชิกในกลุ่ม รวมถึงวางแผนลำดับการทำงานของระบบวิจัยทั้งหมด',
        '• ศึกษาเอกสารและข้อมูลเชิงวิชาการเกี่ยวกับอุปกรณ์ MR และอาการไซเบอร์ซิกเนส',
        '• ร่วมออกแบบระบบและรูปแบบการเล่นกับทีม Game Design',
        '• กำหนด Art Direction ของตัวละครและภาพรวมฉาก (Setting) ทั้งหมดของเกม',
        '• รับหน้าที่หลักด้านโมเดลตัวละคร ตั้งแต่การปั้น การทำ Rigging ไปจนถึงแอนิเมชันของตัวละครต่าง ๆ',
        '• ออกแบบเนื้อเรื่อง การเล่าเรื่อง ภูมิหลัง บทพูด เควสต์ และลำดับเควสต์',
        '• วางโครงสร้างฐานข้อมูลเงื่อนไขของบทสนทนา เควสต์ และเหตุการณ์ต่าง ๆ เพื่อให้โปรแกรมเมอร์ดึงข้อมูลไปใช้งานต่อได้สะดวก',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เข้าใจความเชื่อมโยงระหว่างอุปกรณ์ MR การออกแบบกลไกเกม ระบบ AI และอาการไซเบอร์ซิกเนสในเชิงวิชาการ รวมถึงข้อจำกัดของการนำตัวแปรทางสรีรวิทยาหรือความเครียดมาแทนอาการเมา',
        '• เรียนรู้การออกแบบกระบวนการวิจัย การคุมขอบเขตตัวแปร และการจัดลำดับงานให้สอดคล้องกับการพัฒนาซอฟต์แวร์จริง',
        '• ฝึกการปั้น การทำแอนิเมชัน และการออกแบบโมเดลให้เหมาะกับข้อจำกัดด้านประสิทธิภาพและมุมมองของเกม MR',
        '• เรียนรู้การวางระบบเงื่อนไขของฐานข้อมูลเควสต์ บทสนทนา และเหตุการณ์ให้ยืดหยุ่นและส่งต่องานให้ทีมโปรแกรมเมอร์ได้ราบรื่น',
        '',
        'การแข่งขันและเวทีนำเสนอ',
        'นำผลงานเข้าประกวดในเวที National Software Contest (NSC 2026) หมวดโปรแกรมเพื่อความบันเทิง (Entertainment Software) และผ่านเข้ารอบนำเสนอผลงาน พร้อมได้รับเงินรางวัล 2,000 บาท'
      ].join('\n')
    }
  },
  {
    // aran
    categories: ['game','graphic'],
    tags: ['Team', 'Environment Design', 'Environment Asset'],
    title: 'ARAN - Shrine of the Last Spirits',
    cover: ['https://drive.google.com/file/d/1qCAcryJ1Ye9jF8QHx2QDnEvKA5iuGdUN/view?usp=sharing'],
    video: ['https://drive.google.com/file/d/1qCAcryJ1Ye9jF8QHx2QDnEvKA5iuGdUN/view?usp=sharing'],
    videoCover: ['image/Aran00.png'],
    imgs: [ 'image/Aran09.png', 'image/Aran10.png','image/Aran04.png', 'image/Aran03.png', 'image/Aran05.png', 'image/Aran06.png', 'image/Aran07.png'],
    tools: ['image/Tool_ibis.png'],
    desc: {
      en: '2D Action RPG / Roguevania game that turns Thai ghosts into combat and combo-building mechanics',
      th: 'เกมแนว 2D Action RPG / Roguevania ที่นำผีไทยมาเป็นกลไกการต่อสู้และจัดคอมโบ'
    },
    fullDesc: {
      en: [
        'A PC 2D Action RPG / Roguevania reimagining Thai folklore and spirits through a sci-fi alien lens. It follows the Pneumasepia, an extraterrestrial species infiltrating Thailand to fuse Soul energy with living hosts into mutated Soulbies. Players control Aran, a boy searching for his abducted sister by channeling Thai spirits as weapons through dual sacred-thread bracelets.',
        '',
        'Key Highlights',
        '• Freeform dual-hand combo building where players arrange attack sequences by slotting up to 21 Thai spirits across left and right bracelet channels, paired with affixes and ailment interactions for varied builds every run.',
        '• Blends randomized room-by-room combat with progression across 14 biomes, Metroidvania ability gates for secret routes, and Reincarnation difficulty tiers 1–9 leading to the game’s ending.',
        '• Turns Thai shrine and offering traditions into permanent meta-progression, alongside Soul Discharge—a finisher that unleashes a spirit’s full power at the cost of shattering it.',
        '',
        'What I Did',
        '• Led the Art team, setting the overall Art Style direction and Color Palette across the entire project.',
        '• Designed and painted 2D environment assets—from backgrounds and atmosphere layers to platforms, props, and world objects.',
        '',
        'What I Learned',
        '• Learned to translate Thai folklore and spirits into intuitive combat mechanics and cohesive scene compositions while preserving narrative identity.',
        '• Learned to structure and export engine-ready 2D art files around scale, layer separation, and technical constraints.',
        '• Built prioritization and collaboration habits in an ad-hoc competition team under a sprint of less than one month.',
        '',
        'Competition & Showcase',
        'Developed as an entry for Thai Next Thainess: Thai Identity Games Going Global (NEXT-SHAPE “Worldbuilding” Game Development track).'
      ].join('\n'),
      th: [
        'เกมแนว 2D Action RPG / Roguevania บน PC ที่หยิบยกความเชื่อและตำนานผีไทยมาตีความใหม่ในรูปแบบ ไซไฟ-เอเลี่ยน เล่าเรื่องราวของเผ่าพันธุ์ต่างดาว Pneumasepia ที่แฝงตัวเข้ามาในไทยเพื่อทดลองผสานพลังงานวิญญาณเข้ากับสิ่งมีชีวิตจนเกิดเป็นสัตว์ประหลาดกลายพันธุ์ Soulbie ผู้เล่นจะได้รับบทเป็น "อรัญ" เด็กชายผู้ต้องออกเดินทางตามหาน้องสาวที่ถูกลักพาตัวไป โดยยืมพลังวิญญาณผีไทยมาเป็นอาวุธผ่านกำไลสายสิญจน์สองมือ',
        '',
        'จุดเด่นของเกม',
        '• ระบบจัดคอมโบอิสระสองมือที่ผู้เล่นจะได้ออกแบบลำดับท่าโจมตีเองได้ผ่านการเลือกใส่วิญญาณผีไทยที่มีอยู่ถึง 21 ชนิดลงในช่องของกำไลมือซ้ายและขวา ควบคู่กับระบบ Affix และการผสมปฏิกิริยาสถานะเพื่อสร้างสไตล์การเล่นที่หลากหลายในทุกรอบ',
        '• ผสานความสนุกของการสุ่มห้องต่อสู้ในแต่ละรอบ เข้ากับการเดินทางข้าม 14 ไบโอมเพื่อปลดล็อกความสามารถเปิดเส้นทางลับแบบ Metroidvania และระบบไต่ระดับความยาก Reincarnation 1–9 เพื่อมุ่งสู่ฉากจบของเกม',
        '• มีการนำวัฒนธรรมการตั้งศาลและการถวายของมาเป็นระบบพัฒนาตัวละครถาวร รวมถึงท่าไม้ตาย Soul Discharge ที่ให้ผู้เล่นปลดปล่อยพลังวิญญาณทั้งหมดออกมาแลกกับการสลายไปของวิญญาณดวงนั้น',
        '',
        'สิ่งที่ได้ทำ',
        '• ทำหน้าที่หัวหน้าฝั่ง Art กำหนดทิศทางงานภาพ (Art Style) และคุมโทนสี (Color Palette) ของเกมทั้งหมดให้ไปในทิศทางเดียวกัน',
        '• ออกแบบและวาด Environment Asset แบบ 2D ตั้งแต่ฉากหลัง เลเยอร์บรรยากาศ ไปจนถึงแพลตฟอร์ม พร็อพและสิ่งของประกอบฉากต่างๆ ในเกม',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้การหยิบวัฒนธรรมและตำนานผีไทยมาดัดแปลงเป็นกลไกการเล่น (Mechanics) ที่สนุกและเข้าใจง่าย และเป็นภาพรวมฉากที่สวยงาม โดยยังคงเสน่ห์ของเนื้อเรื่องและธีมเรื่องเอาไว้',
        '• เรียนรู้การออกแบบและจัดการไฟล์งานภาพให้พร้อมใช้งานจริงในเอนจิน ทั้งการกำหนดสเกล การแยกเลเยอร์ และข้อจำกัดทางเทคนิคของเกม 2D',
        '• ฝึกจัดลำดับความสำคัญของงานและทำงานร่วมกับทีมเฉพาะกิจได้อย่างมีประสิทธิภาพ ภายใต้ระยะเวลาการพัฒนาที่จำกัดไม่ถึง 1 เดือน (เนื่องจากเป็นทีมที่ฟอร์มขึ้นเพื่อการแข่งขันโดยเฉพาะ)',
        '',
        'การแข่งขันและเวทีนำเสนอ',
        'พัฒนาขึ้นเพื่อส่งเข้าประกวดในโครงการ Thai Next Thainess : เกมอัตลักษณ์ไทย ก้าวไกลสู่สากล (สาขาการพัฒนาเกม NEXT-SHAPE “ปั้นโลก”)'
      ].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'Thai Next Thainess',
            en: 'Thai Next Thainess'
          },
          href: 'portfolio-detail.html?id=2'
        }
      ]
    },
    load: 'https://nlstudioproject.itch.io/aran'
  },
  {
    categories: ['activity'],
    tags: ['Team','Competition'],
    imgs: ['image/Aran08.png','image/Aran01.jpg', 'image/Aran11.jpg', 'image/Aran02.jpg', 'image/Aran12.jpg','image/Aran13.jpg'],
    title: 'Thai next Thainess',
    desc: {
      en: 'Finalist in the Thai Next Thainess NEXT-SHAPE game track with ARAN – Shrine of the Last Spirits',
      th: 'ตัวแทนเข้าประกวดโครงการ Thai Next Thainess สาขา NEXT-SHAPE “ปั้นโลก” จากเกม ARAN – Shrine of the Last Spirits'
    },
    fullDesc: {
      en: ['Participated in the Thai Next Thainess competition under the NEXT-SHAPE game development track with our project, ARAN – Shrine of the Last Spirits. Organized by the Department of Cultural Promotion, Ministry of Culture, the competition challenged creators to reinterpret Thai history, folklore, beliefs, and cultural heritage through a contemporary lens—crafting worlds, characters, and gameplay mechanics capable of elevating Thai identity onto the global gaming stage.',
      '',
      'Our journey began with submitting our game concept paper and playable prototype. On October 13, our team was announced as one of the Top 15 finalists, advancing to the live pitching round before a panel of judges. Following the pitch, we were selected for the Top 10 finalists on October 23, earning the opportunity to showcase our game at a dedicated booth for public playtesting and compete in the final round throughout the 3-day gamescom asia × Thailand Game Show 2026 event.'
      ].join('\n'),
        th: ['เข้าร่วมการแข่งขันในโครงการ Thai Next Thainess : เกมอัตลักษณ์ไทย ก้าวไกลสู่สากล สาขาการพัฒนาเกม NEXT-SHAPE “ปั้นโลก” ด้วยเกม ARAN – Shrine of the Last Spirits ซึ่งจัดโดยกรมส่งเสริมวัฒนธรรม กระทรวงวัฒนธรรม ภายใต้แนวคิดการนำประวัติศาสตร์ ตำนาน ความเชื่อ และทุนทางวัฒนธรรมไทยมาตีความใหม่ในรูปแบบร่วมสมัย เพื่อสร้างสรรค์เป็นโลก ตัวละคร และกลไกการเล่นที่พร้อมผลักดันอัตลักษณ์ไทยสู่ตลาดเกมระดับสากล',
        '',
        'เส้นทางการแข่งขันเริ่มต้นจากการส่งแนวคิดเกม (Concept Paper) และตัวเกมต้นแบบ (Prototype) เข้าประกวด จนกระทั่งประกาศผลผ่านเข้ารอบ 15 ทีมสุดท้าย ในวันที่ 13 ตุลาคม เพื่อเข้าสู่รอบนำเสนอผลงาน (Pitching) ต่อหน้าคณะกรรมการ จากนั้นทีมสามารถผ่านการคัดเลือกเข้าสู่รอบ 10 ทีมสุดท้าย ในวันที่ 23 ตุลาคม เพื่อนำตัวเกมไปจัดแสดงบูธให้ผู้เข้าร่วมงานได้ทดลองเล่นจริง พร้อมแข่งขันรอบชิงชนะเลิศตลอดระยะเวลา 3 วัน ภายในงาน gamescom asia × Thailand Game Show 2026'
      ].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'ARAN – Shrine of the Last Spirits',
            en: 'ARAN – Shrine of the Last Spirits'
          },
          href: 'portfolio-detail.html?id=1'
        }
      ]
    }
  },
  {
    // บอสโมะ
    categories: ['3d','character','animation'],
    tags: ['Character design', 'Character Modeling', 'UV Unwrapping', 'Texturing', 'Rigging', 'Skinning', 'Animation'],
    cover: ['models/BossMo_Tpose.glb'],
    model3d: 'models/BossMo_Tpose.glb',
    modelCover: 'image/MoCover.png',
    title: 'Fate Weaver',
    video: ['https://drive.google.com/file/d/1-5PLjrySWzulul33f4kMzy3qlZqTl2G7/view?usp=sharing'],
    videoCover: ['image/MoCover.png'],
    imgs: ['image/Mo00.png','image/Mo01.png','image/Mo02.png','image/Mo03.png','image/Mo04.png','image/Mo05.png'],
    status: 'Completed',
    date: 'August 2026',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg', 'image/Tool_procreate.jpg'],
    desc: {
      en: '3D Arachnid-Humanoid boss character and animations for Tribhumi : Ashes of Fate',
      th: 'โมเดล 3D และแอนิเมชันบอสกึ่งมนุษย์กึ่งแมงมุมจากเกม Tribhumi : Ashes of Fate'
    },
    fullDesc: {
      en: ['A boss character model from the game project Tribhumi : Ashes of Fate, handling the entire creation process from start to finish (End-to-End Character Pipeline).',
        '',
        'Design Concept',
        'The character is designed with an Arachnid-Humanoid appearance, combining a mysterious and graceful female upper body with a massive spider lower body to establish a towering, intimidating boss presence that pressures players in combat. This design ties directly into her lore as the "Weaver and Caretaker of the World," blending the concept of weaving threads of fate with spiderwebs.',
        '',
        'What I Did',
        '• Sculpted and modeled the 3D character while optimizing the polycount at 16,670 polygons',
        '• Performed UV unwrapping and texturing',
        '• Set up the joint hierarchy and executed bind skinning',
        '• Created in-game animation sets including walk, attack, deceive, and fall animations, and exported as FBX files for integration into the Unity engine',
        '',
        'What I Learned',
        '• Learned how to model, place joints, and perform weight painting for a non-humanoid character with complex anatomy and multiple legs to ensure natural movement without mesh deformation',
        '• Studied and applied real-life spider locomotion to animate a hybrid arachnid-humanoid character effectively',
      ].join('\n'),
      th: ['โมเดลคาแรกเตอร์ระดับบอสจากโปรเจกต์เกม Tribhumi : Ashes of Fate ซึ่งรับผิดชอบงานสร้างสรรค์แบบครบวงจรตั้งแต่ขั้นตอนแรกจนจบกระบวนการ',
        '',
        'แนวคิดการออกแบบ',
        'ตัวละครถูกออกแบบให้มีรูปลักษณ์กึ่งมนุษย์กึ่งแมงมุม (Arachnid-Humanoid) โดยมีช่วงบนเป็นสตรีผู้ลึกลับและสง่างาม ผสานเข้ากับลำตัวช่วงล่างที่เป็นแมงมุมขนาดมหึมา เพื่อสร้างภาพจำของบอสที่ดูใหญ่โต น่าเกรงขาม และกดดันผู้เล่นในฉากต่อสู้ ดีไซน์นี้เชื่อมโยงโดยตรงกับปูมหลังของตัวละคร ในฐานะ "ผู้ถักทอและดูแลความเป็นไปของโลก" จึงหยิบยกคอนเซปต์ของการทอเส้นด้ายชะตากรรมมาผสานเข้ากับการชักใยของแมงมุม',
        '',
        'สิ่งที่ได้ทำ',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยควบคุม polygon อยู่ที่ 16,670 polygons',
        '• กาง UV และลงสีพื้นผิว (Texturing)',
        '• วางโครงสร้าง Joint และทำการ Bind Skin',
        '• สร้างชุดท่าทางแอนิเมชันสำหรับใช้งานจริงในเกม เช่น ท่าเดิน ท่าโจมตี ท่าหลอกล่อ และท่าล้ม และส่งออกเป็นไฟล์ FBX สำหรับนำไปใช้งานต่อในเอนจิน Unity',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้การปั้น วางตำแหน่ง Joint และการทำ Weight Painting ให้กับตัวละครที่มีสรีระซับซ้อนและมีจำนวนขามากกว่ามนุษย์ปกติ เพื่อให้ขยับได้อย่างเป็นธรรมชาติและไม่เกิดการบิดเบี้ยว',
        '• ได้ศึกษาและเรียนรู้ในการแอนิเมทตัวละคร โดยสังเกตจากการเคลื่อนไหวของแมงมุมจริงและนำมาประยุกต์ใช้กับตัวละครที่มีสรีระกึ่งมนุษย์กึ่งแมงมุม',
      ].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'Tribhumi : Ashes of Fate',
            en: 'Tribhumi : Ashes of Fate'
          },
          href: 'portfolio-detail.html?id=0'
        }
      ]
    }
  },
  {
    //มอบกรีก
    categories: ['3d','character','animation'],
    tags: ['Character design', 'Character Modeling', 'UV Unwrapping', 'Texturing', 'Rigging', 'Skinning', 'Animation'],
    model3d: 'models/Mob_Greek.glb',
    modelCover: 'image/MobGCover.png',
    cover: ['models/Mob_Greek.glb'],
    title: 'Fate\'s Servant',
    video: ['https://drive.google.com/file/d/1YXzYXXSSuh1Gh0hI1pHy_XW3s0mGC6Zn/view?usp=sharing'],
    videoCover: ['image/MobGCover.png'],
    imgs: ['image/MobG00.png','image/MobG01.png','image/MobG02.png'],
    status: 'Completed',
    date: 'July 2026',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg', 'image/Tool_procreate.jpg'],
    desc: {
      en: '3D Greek-inspired enemy character and animations for Tribhumi : Ashes of Fate',
      th: 'โมเดล 3D และแอนิเมชันศัตรูที่ได้แรงบันดาลใจจากกรีกในเกม Tribhumi : Ashes of Fate'
    },
    fullDesc: {
      en:         ['A standard enemy character model from the game project Tribhumi : Ashes of Fate, handling the entire creation pipeline from initial design to final animation.',
        '',
        'Design Concept',
        'Designed around the concept of a "Servant of Fate" who governs the destiny of souls, drawing strong inspiration from Greek Oracles and classical Greek sculptures. The character features a slender, graceful silhouette reminiscent of a living statue, wearing an eye-covering mask to evoke divine mystery and tapered legs suited for floating locomotion. Draped in asymmetrical robes and styled with a white-and-gold color palette, the design emphasizes elegance, divinity, and refined Greek-inspired aesthetics.',
        '',
        'What I Did',
        '• Sculpted and modeled the 3D character while optimizing the polycount at 9,748 polygons',
        '• Performed UV unwrapping and texturing with a white-and-gold palette and cloth material definition',
        '• Set up the joint hierarchy and executed bind skinning',
        '• Created in-game animation sets including floating movement, attack, and hit-reaction animations, and exported as FBX files for integration into the Unity engine',
        '',
        'What I Learned',
        '• Learned techniques for sculpting and structuring cloth topology to achieve natural-looking drapery reminiscent of authentic Greek statues, while maintaining clean deformation for rigging and animation',
        '• Learned to design attack poses and animate a weapon-wielding character naturally, utilizing Maya\'s Constraint system to link and control the weapon alongside the character\'s hands',
        ].join('\n'),
      th: ['โมเดลคาแรกเตอร์ศัตรูระดับทั่วไป จากโปรเจกต์เกม Tribhumi : Ashes of Fate ซึ่งรับผิดชอบงานสร้างสรรค์แบบครบวงจรตั้งแต่ขั้นตอนการออกแบบไปจนถึงการแอนิเมท',
        '',
        'แนวคิดการออกแบบ',
        'ตัวละครถูกออกแบบภายใต้แนวคิดของ "ผู้รับใช้แห่งโชคชะตา" ที่ทำหน้าที่ควบคุมชะตากรรมของดวงวิญญาณ ซึ่งได้รับแรงบันดาลใจมาจากเทพพยากรณ์ (Oracle) และประติมากรรมกรีกโบราณ จึงออกแบบสรีระให้ดูเพรียวบาง ชดช้อย และสมส่วนราวกับรูปปั้น สวมหน้ากากปิดช่วงตาเพื่อสื่อถึงความลึกลับเหนือมนุษย์ พร้อมปลายขาที่เรียวแหลมรับกับการเคลื่อนที่แบบลอยตัว เสริมด้วยผ้าคลุมพาดเฉียงและคู่สีขาว-ทอง เพื่อขับเน้นความเรียบหรู ศักดิ์สิทธิ์ และสง่างามตามแบบฉบับเทพกรีก',
        '',
        'สิ่งที่ได้ทำ',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยควบคุม polygon อยู่ที่ 9,748 polygons',
        '• กาง UV และลงสีพื้นผิว (Texturing) คุมโทนสีขาว-ทองและพื้นผิววัสดุผ้า',
        '• วางโครงสร้าง Joint และทำการ Bind Skin',
        '• สร้างชุดท่าทางแอนิเมชันสำหรับใช้งานจริงในเกม เช่น ท่าเคลื่อนที่แบบลอยตัว ท่าโจมตี และท่าถูกโจมตี พร้อมส่งออกเป็นไฟล์ FBX สำหรับนำไปใช้งานต่อในเอนจิน Unity',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้เทคนิคการปั้นและการจัดวาง Topology ของริ้วผ้า ให้ดูพริ้วไหวสวยงามเหมือนรูปปั้นกรีกจริงๆ แต่ยังคงโครงสร้างที่เหมาะสมกับการนำไปขยับท่าทางต่อในเกม',
        '• เรียนรู้การออกแบบท่าทางและแอนิเมทตัวละครที่ถืออาวุธให้ออกท่าโจมตีได้อย่างเหมาะสมและดูเป็นธรรมชาติ รวมถึงการใช้งานระบบ Constraint ในโปรแกรม Maya เพื่อควบคุมการเชื่อมโยงและขยับอาวุธควบคู่ไปกับมือของตัวละคร',
].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'Tribhumi : Ashes of Fate',
            en: 'Tribhumi : Ashes of Fate'
          },
          href: 'portfolio-detail.html?id=0'
        }
      ]
    }
  },
  {
    // มินิมอบกรีก
    categories: ['3d','character'],
    tags: ['Character design', 'Character Modeling', 'UV Unwrapping', 'Texturing', 'Rigging', 'Skinning', 'Animation'],
    cover: ['models/Mini_Mob_Greek.glb'],
    model3d: 'models/Mini_Mob_Greek.glb',
    modelCover: 'image/MiniMobG00.png',
    imgs: ['image/MiniMobG01.png','image/MiniMobG02.png','image/MiniMobG03.png'],
    title: 'Mini Fate\'s Servant',
    status: 'Completed',
    date: 'July 2026',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg', 'image/Tool_procreate.jpg'],
    desc: {
      en: 'Chibi 3D overworld enemy model adapted from Fate\'s Servant for Tribhumi : Ashes of Fate',
      th: 'โมเดล 3D ศัตรูสไตล์จิบิย่อส่วนจาก Fate\'s Servant สำหรับฉากแผนที่ใน Tribhumi : Ashes of Fate'
    },
    fullDesc: {
      en: ['An enemy character model in Super Deformed (Chibi-style) proportions adapted from Fate\'s Servant for overworld map exploration in the game project Tribhumi : Ashes of Fate, handling the entire creation pipeline from modeling to animation.',
        '',
        'What I Did',
        '• Sculpted and modeled the 3D character while optimizing the polycount at 1,270 polygons',
        '• Performed UV unwrapping and texturing',
        '• Set up the joint hierarchy and executed bind skinning',
        '• Created a floating movement animation for map navigation and exported as FBX files for integration into the Unity engine',
        '',
        'What I Learned',
        '• Learned how to model chibi-scale characters by simplifying geometry into basic shapes and relying on hand-painted textures to convey depth and detail instead of complex high-poly sculpting',
        '• Learned joint placement and weight painting tailored to chibi proportions—such as a large head and compact torso—to achieve appealing movement without mesh deformation',
        ].join('\n'),
      th: ['โมเดลคาแรกเตอร์ศัตรูในขนาดสัดส่วน Super Deformed (สไตล์ Chibi) ที่ย่อส่วนมาจาก Fate\'s Servant สำหรับนำไปใช้เดินสำรวจบนฉากแผนที่ ในโปรเจกต์เกม Tribhumi : Ashes of Fate โดยรับผิดชอบงานสร้างสรรค์ครบทุกขั้นตอนตั้งแต่การปั้นจนถึงการแอนิเมท',
        '',
        'สิ่งที่ได้ทำ',
        '• ปั้นและขึ้นรูปโมเดล โดยควบคุม polygon อยู่ที่ 1270 polygons',
        '• กาง UV และลงสีพื้นผิว (Texturing) คุมโทนสีขาว-ทองให้สอดคล้องกับตัวละครต้นแบบ',
        '• วางโครงสร้าง Joint และทำการ Bind Skin',
        '• สร้างแอนิเมชันท่าเคลื่อนที่แบบลอยตัวสำหรับใช้งานบนแมพ และส่งออกเป็นไฟล์ FBX สำหรับนำไปใช้งานต่อในเอนจิน Unity',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้หลักการปั้นโมเดลสเกลจิบิ (Chibi) ด้วยการลดทอนรายละเอียดของรูปทรงให้เรียบง่ายจากรูปทรงเรขาคณิตพื้นฐาน แล้วอาศัยการเพ้นท์ Texture เพื่อสร้างมิติและรายละเอียดแทนการปั้นโมเดลที่ซับซ้อน',
        '• เรียนรู้การวางตำแหน่ง Joint และการทำ Weight Painting ให้เหมาะสมกับสัดส่วนของตัวละครจิบิที่มีหัวโตและลำตัวสั้น เพื่อให้สามารถขยับท่าทางได้อย่างน่ารักและไม่เกิดการบิดเบี้ยว',
        ].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'Tribhumi : Ashes of Fate',
            en: 'Tribhumi : Ashes of Fate'
          },
          href: 'portfolio-detail.html?id=0'
        },
        {
          label: {
            th: "Fate's Servant",
            en: "Fate's Servant"
          },
          href: 'portfolio-detail.html?id=4'
        }
      ]
    }
  },
  {
    // มินิ mc
    categories: ['3d','character','animation'],
    tags: ['Character design', 'Character Modeling', 'UV Unwrapping', 'Texturing', 'Rigging', 'Skinning', 'Animation'],
    cover: ['models/Mini_Mc.glb'],
    model3d: 'models/Mini_Mc.glb',
    modelCover: 'image/McCover.png',
    title: 'Mini Nameless Child',
    video: ['https://drive.google.com/file/d/1M6eZvG-i88Roy7s6Bo3W97pxWqqVGAQO/view?usp=sharing'],
    videoCover: ['image/McCover.png'],
    imgs: ['image/Mc00.png','image/Mc01.png','image/Mc02.png'],
    status: 'Completed',
    date: 'July 2026',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg', 'image/Tool_procreate.jpg'],
    desc: {
      en: 'Chibi 3D protagonist model for Tribhumi : Ashes of Fate',
      th: 'โมเดล 3D ตัวละครหลักสไตล์จิบิสำหรับฉากแผนที่ใน Tribhumi : Ashes of Fate'
    },
    fullDesc: {
      en: ['A Main Character model in Super Deformed (Chibi-style) proportions designed for overworld map exploration in the game project Tribhumi : Ashes of Fate. Responsible for the full-scale character concept design as well as the complete 3D production pipeline for the in-game miniature model.',
        '',
        'Design Concept',
        'According to the game\'s lore, the character possesses a body made of galaxy textures as a soul detached from the world\'s system. To conceal this unusual appearance from others, the character wears a cat-themed mask and an oversized cloak. Translated into a miniature form for overworld navigation, the design simplifies details to look appealing and cute—highlighting the mask, spiky hair, and fur-trimmed blue cloak.',
        '',
        'What I Did',
        '• Designed the main character concept in both full-scale and Super Deformed proportions',
        '• Sculpted and modeled the 3D character while optimizing the polycount at 2,692 polygons',
        '• Performed UV unwrapping and texturing',
        '• Set up the joint hierarchy and executed bind skinning',
        '• Created overworld animation sets including Idle and Walk cycles, and exported as FBX files for integration into the Unity engine',
        '',
        'What I Learned',
        '• Learned low-poly modeling techniques for organic, non-geometric shapes—such as spiky, layered hair—on a chibi-style character while maintaining visual appeal within a strict polycount budget',
        '• Learned joint placement, weight painting, and animation techniques to make a solid, cylinder-shaped cloak mesh move and deform fluidly like real fabric during locomotion',
        ].join('\n'),
      th: ['โมเดลตัวละครหลัก (Main Character) ในขนาดสัดส่วน Super Deformed (สไตล์ Chibi) สำหรับใช้เดินสำรวจบนฉากแผนที่ในโปรเจกต์เกม Tribhumi : Ashes of Fate โดยรับผิดชอบตั้งแต่งานออกแบบคอนเซปต์ตัวละครเต็มตัว ไปจนถึงการขึ้นรูปโมเดล 3D และแอนิเมทตัวละครขนาดย่อส่วนสำหรับใช้งานจริงในเกม',
        '',
        'แนวคิดการออกแบบ',
        'ตามปูมหลังของเรื่อง ตัวละครนี้มีร่างกายเป็นพื้นผิวกลุ่มดาวและกาแล็กซี เนื่องจากเป็นดวงวิญญาณที่หลุดออกจากระบบกฎเกณฑ์ของโลก จึงต้องสวมใส่หน้ากากรูปแมวและผ้าคลุมยาวทรงหลวมเพื่อปกปิดตัวตนและรูปลักษณ์ที่แปลกแยกจากผู้อื่น เมื่อนำมาออกแบบเป็นโมเดลขนาดย่อส่วนสำหรับเดินบนแผนที่ จึงลดทอนรายละเอียดให้ดูน่ารักน่า โดยเน้นเอกลักษณ์ที่หน้ากาก เส้นผมฟู และผ้าคลุมสีน้ำเงินแต่งขอบขนฟู',
        '',
        'สิ่งที่ได้ทำ',
        '• ออกแบบคอนเซปต์คาแรกเตอร์ตัวหลัก ทั้งเวอร์ชันเต็มตัวและเวอร์ชันสัดส่วน Super Deformed',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยควบคุม polygon อยู่ที่ 2,692 polygons',
        '• กาง UV และลงสีพื้นผิว (Texturing)',
        '• วางโครงสร้าง Joint และทำการ Bind Skin',
        '• สร้างชุดท่าทางแอนิเมชันสำหรับใช้งานบนแผนที่ ได้แก่ ท่ายืน และท่าเดิน พร้อมส่งออกเป็นไฟล์ FBX สำหรับนำไปใช้งานต่อในเอนจิน Unity',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้เทคนิคการปั้นโมเดล Low-Poly สไตล์จิบิในส่วนที่ไม่ได้มีโครงสร้างเป็นรูปทรงเรขาคณิตตายตัว เช่น เส้นผมที่มีความฟูและปลายแหลม ให้ยังคงดูมีมิติและสวยงามภายใต้ข้อจำกัดของจำนวนโพลิกอน',
        '• เรียนรู้การวาง Joint และการทำ Weight Painting / Animation เพื่อบังคับให้โมเดลผ้าคลุมที่ปั้นขึ้นรูปเป็นทรงกระบอกตัน สามารถขยับพริ้วไหวและยืดหยุ่นได้คล้ายกับผ้าจริงในขณะเดิน',
        ].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'Tribhumi : Ashes of Fate',
            en: 'Tribhumi : Ashes of Fate'
          },
          href: 'portfolio-detail.html?id=0'
        }
      ]
    }
  },
  {
    // โจรสลัด เกม island
    tags: ['Character design', '3D Modeling', 'UV Unwrapping', 'Texturing'],
    categories: ['3d'],
    cover: 'models/island_char3.glb',
    model3d: ['models/island_char1.glb','models/island_char2.glb','models/island_char3.glb'],
    modelCover: ['image/PirateCover01.png','image/PirateCover02.png','image/PirateCover03.png'],
    imgs: ['image/Pirate01.png','image/Pirate02.png'],
    title: 'Pirate Character',
    status: 'Completed',
    date: 'May 2026',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg', 'image/Tool_procreate.jpg'],
    desc: {
      en: 'Modular 3D sky-pirate player character models for Sky Island',
      th: 'โมเดล 3D ตัวละครโจรสลัดน่านฟ้าแบบสลับชิ้นส่วนหัวได้จากเกม Sky Island'
    },
    fullDesc: {
      en: ['A player character model with interchangeable head parts from the game project Sky Island, handling the creative pipeline from concept design, 3D modeling, and UV unwrapping to texturing.',
        '',
        'Design Concept',
        'Designed to match the game\'s overarching floating-island theme, reimagining the classic "pirate" concept into sky pirates rather than sea-faring ones. The character features a simple, doll-like low-poly silhouette with customizable faces and headwear (such as bandanas, eyepatches, and captain hats) to fit the fun, accessible atmosphere of a party game.',
        '',
        'What I Did',
        '• Designed the sky-pirate character concept along with modular head and accessory variations',
        '• Sculpted and modeled the 3D character while keeping the polycount around 2,300 to 2,600 polygons per character, separating the head and body meshes to support the in-game customization system',
        '• Performed UV unwrapping and texturing',
        '',
        'What I Learned',
        '• Learned how to design and model human characters without relying on realistic anatomy, simplifying forms into basic, doll-like geometric shapes that remain readable, cute, and distinctive',
        ].join('\n'),
      th: ['โมเดลตัวละครผู้เล่นแบบสามารถสลับปรับเปลี่ยนส่วนหัวได้ จากโปรเจกต์เกม Sky Island โดยรับผิดชอบงานสร้างสรรค์ตั้งแต่งานออกแบบคอนเซปต์ ปั้นโมเดล กาง UV ไปจนถึงการทำพื้นผิว (Texturing)',
        '',
        'แนวคิดการออกแบบ',
        'ตัวละครถูกออกแบบให้สอดคล้องกับธีมหลักของเกมซึ่งเป็นโลกแห่งเกาะลอยฟ้า โดยหยิบยกคอนเซปต์ของ "โจรสลัด" มาตีความใหม่ให้กลายเป็นโจรสลัดน่านฟ้าแทนท้องทะเล ตัวละครมีรูปทรงแบบ Low-Poly ที่เรียบง่ายคล้ายตุ๊กตา ปรับแต่งใบหน้าและเครื่องแต่งกายได้หลากหลายรูปแบบ (เช่น ผ้าโพกหัว ผ้าปิดตา หมวกกัปตัน) เพื่อให้เข้ากับบรรยากาศที่สนุกสนานและเข้าถึงง่ายของเกมแนวปาร์ตี้',
        '',
        'สิ่งที่ได้ทำ',
        '• ออกแบบคอนเซปต์ตัวละครโจรสลัดน่านฟ้า พร้อมชิ้นส่วนหัวและเครื่องประดับแบบถอดเปลี่ยนได้',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยควบคุม polygon อยู่ที่ประมาณ 2,300 ถึง 2,600 polygons ต่อ 1 ตัวละคร ที่สามารถแยกชิ้นส่วนหัวและลำตัวให้รองรับระบบปรับแต่งตัวละครในเกม',
        '• กาง UV และลงสีพื้นผิว (Texturing)',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้การออกแบบและปั้นโมเดลตัวละครมนุษย์ที่ไม่ได้ยึดติดกับ Anatomy แบบสมจริง แต่ลดทอนรูปทรงให้เป็นเรขาคณิตที่เรียบง่ายคล้ายตุ๊กตา ซึ่งยังคงสื่อสารความเป็นตัวละครได้อย่างชัดเจนและดูน่ารักเป็นเอกลักษณ์',
        ].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'Sky Island',
            en: 'Sky Island'
          },
          href: 'portfolio-detail.html?id=19'
        }
      ]
    }
  },
  {
    // เห็ด
    categories: ['3d','character','Rigging'],
    tags: ['character design', 'Character Modeling', 'UV Unwrapping', 'Texturing', 'Facial Rig'],
    cover: ['models/Hed.glb'],
    model3d: 'models/Hed.glb',
    modelCover: 'image/hedCover.png',
    imgs: ['image/CharSheet06.png','image/model_hed_1.png','image/model_hed_2.png','image/model_hed_3.png','image/model_hed_4.png'],
    title: 'Drowpy Shroom',
    status: 'In Progress',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg', 'image/Tool_procreate.jpg'],
    desc: {
      en: '3D mushroom spirit NPC model with facial rig for Running Away with Princess',
      th: 'โมเดล 3D NPC ภูติเห็ดพร้อมระบบ Facial Rig จากเกม Running Away with Princess'
    },
    fullDesc: {
      en: ['A mushroom spirit NPC character model from the game Running Away with Princess, appearing randomly across event rooms within the dungeon. Responsible for 3D modeling, UV unwrapping, base color application, and building the facial controller rig before handing the asset off to the team for body joint placement and animation.',
        '',
        'Design Concept',
        'Designed as a chubby mushroom spirit with short, stubby arms and legs for an endearing appearance, accented with subtle organic details like hanging mycelium strands along the cap\'s edge and a small twig on top. Its defining trait is a "drowsy and world-weary" personality—conveyed through half-lidded eyes and a downturned mouth—adding charm and humor to player interactions during dungeon events.',
        '',
        'What I Did',
        '• Sculpted and modeled the 3D character at 11,364 polygons',
        '• Performed UV unwrapping and applied base colors to establish the character\'s primary color palette',
        '• Built a Facial Controller Rig to control various facial expressions and emotions, then handed the model off to team members for body joint setup and animation',
        '',
        'Note : The model currently features flat base colors for initial project integration, with plans to revisit and paint detailed textures in the future.',
        '',
        'What I Learned',
        '• Learned facial modeling and topology layout principles (around the eyes, eyelids, and mouth) to support smooth facial animation and expression changes without mesh deformation',
        '• Learned how to build an intuitive Facial Rig and Controllers so animators can easily adjust the character\'s emotions to match diverse in-game events',
        ].join('\n')
,
      th: ['โมเดลตัวละคร NPC ภูติเห็ดจากเกม Running Away with Princess ซึ่งเป็นตัวละครที่สุ่มปรากฏตัวตามห้องอีเวนต์ต่างๆ ภายในดันเจี้ยน โดยรับผิดชอบงานสร้างสรรค์ตั้งแต่การปั้นโมเดล กาง UV ลงสีพื้น ไปจนถึงการสร้างระบบคอนโทรลเลอร์สำหรับควบคุมสีหน้าก่อนส่งต่อให้ทีมนำไปวางกระดูกลำตัวและแอนิเมทต่อ',
        '',
        'แนวคิดการออกแบบ',
        'ออกแบบเป็นภูติเห็ดตัวกลมป้อมที่มีแขนและขาสั้นเพื่อความน่ารักน่าเอ็นดู เสริมรายละเอียดเล็กๆ น้อยๆ อย่างใยเห็ดที่ห้อยตามขอบหมวกและเศษกิ่งไม้บนหมวกเห็ดให้ดูเป็นธรรมชาติ โดยมีจุดเด่นอยู่ที่บุคลิก "ง่วงซึมและเบื่อโลก" ผ่านดวงตาที่ปรือและมุมปากตก เพื่อสร้างเสน่ห์และสีสันให้กับเหตุการณ์โต้ตอบของผู้เล่นในดันเจี้ยน',
        '',
        'สิ่งที่ได้ทำ',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยมีอยู่ที่ 11,364 polygons',
        '• กาง UV และลงสีพื้น (Base Color) เพื่อกำหนดโทนสีหลักของตัวละคร',
        '• สร้างระบบ Facial Controller Rig สำหรับควบคุมการแสดงสีหน้าและอารมณ์ต่างๆ แล้วส่งต่อโมเดลให้สมาชิกในทีมนำไปวาง Joint ลำตัวและทำแอนิเมชันต่อ',
        '',
        'หมายเหตุ : ปัจจุบันตัวโมเดลลงไว้เฉพาะ Base Color เพื่อนำไปใช้งานในโปรเจกต์ก่อน และมีแผนจะกลับมาเพ้นท์ลงรายละเอียด Texture เพิ่มเติมในอนาคต',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้หลักการปั้นโมเดลและจัดวางเส้น Topology บริเวณใบหน้า (เช่น ดวงตา เปลือกตา และปาก) ให้รองรับการขยับเปลี่ยนสีหน้าและการทำ Facial Animation ได้อย่างลื่นไหลโดยไม่เกิดการบิดเบี้ยว',
        '• เรียนรู้การสร้างระบบ Facial Rig และ Controllers ที่ใช้งานง่าย เพื่อให้ทีมแอนิเมเตอร์สามารถนำไปปรับเปลี่ยนอารมณ์ของตัวละครได้สะดวกและหลากหลายตามอีเวนต์ในเกม',
        ].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'Running Away with Princess',
            en: 'Running Away with Princess'
          },
          href: 'portfolio-detail.html?id=18'
        }
      ]
    }
  },
  {
    // อัศวินม่วง
    categories: ['3d','Rigging','animation'],
    tags: ['character design', 'Character Modeling', 'UV Unwrapping', 'Texturing', 'Rigging', 'Skinning', 'Animation'],
    cover: ['models/Character.glb'],
    model3d: 'models/Character.glb',
    modelCover: 'image/CharCover.png',
    video: 'https://drive.google.com/file/d/1ETEFXaXNbJg9kdENGItswydN6-sTNbZY/view?usp=drive_link',
    videoCover: ['image/CharViCover.png'],
    imgs: ['image/CharSheet07.jpg','image/model_char_1.png','image/model_char_2.png'],
    title: 'Amethyst Paladin',
    status: 'Completed',
    date: 'August 2025',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg', 'image/Tool_ibis.png'],
    desc: {
      en: 'A holy knight character model in amethyst-silver armor',
      th: 'โมเดลอัศวินศักดิ์สิทธิ์หญิงชุดเกราะม่วง-เงิน'
    },
    fullDesc: {
      en: ['My first 3D character model sculpted for a university coursework assignment with a 15,000-polygon limit, handling the process from character design, modeling, UV unwrapping, texturing, joint placement, rigging, and controller setup to walk cycle animation.',
        '',
        'Design Concept',
        'A female holy knight blending elegance with warrior strength, styled in a deep amethyst-purple palette contrasted against silver plate armor and gold trims to convey nobility and presence. Features long blonde hair, pointed puffed sleeves, and an asymmetrical waist cape to enhance the character\'s visual flow.',
        '',
        'What I Did',
        '• Designed the character concept in both front and side views',
        '• Sculpted and modeled the 3D character while keeping the polycount within budget at 10,393 polygons',
        '• Unwrapped and packed the UV layout, and applied texturing',
        '• Set up the joint hierarchy, executed bind skinning, and built a controller rig for posing and movement',
        '• Created a walk cycle animation',
        '',
        'What I Learned',
        '• Learned the process of sculpting human proportions from scratch, focusing on proper anatomical topology and joint edge flow so the mesh bends and moves naturally',
        '• Learned UV unwrapping and packing principles to keep layouts organized and proportional, making the texturing process straightforward and crisp',
        '• Gained a foundational understanding of the rigging workflow—from joint placement, weight painting, and controller creation to understanding how IK and FK systems work to effectively control limbs when animating a walk cycle',
        ].join('\n'),
      th: ['โมเดลคาแรกเตอร์ 3D ตัวแรกที่ปั้น ภายใต้โจทย์รายวิชาเรียน จำกัดจำนวนโพลิกอนไม่เกิน 15,000 polygons โดยทำตั้งแต่ขั้นตอนการออกแบบตัวละคร ปั้นโมเดล กาง UV ทำพื้นผิว วางกระดูก ริก สร้างคอนโทรลเลอร์ ไปจนถึงการแอนิเมทท่าเดิน',
        '',
        'แนวคิดการออกแบบ',
        'ตัวละครอัศวินศักดิ์สิทธิ์หญิงที่ผสมผสานความสง่างามเข้ากับความแข็งแกร่งของนักรบ โดยใช้คู่สีหลักเป็นสีม่วงเข้มของอัญมณีอเมทิสต์ ตัดกับชุดเกราะโลหะสีเงินและลวดลายขอบสีทองเพื่อขับเน้นความหรูหราและน่าเกรงขาม เสริมด้วยผมยาวสีบลอนด์ แขนเสื้อทรงพองปลายแหลม และผ้าคลุมข้างเอวที่ช่วยเพิ่มความพริ้วไหวให้กับตัวละคร',
        '',
        'สิ่งที่ได้ทำ',
        '• ออกแบบคอนเซปต์คาแรกเตอร์ ทั้งมุมมองด้านหน้าและด้านข้าง',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยควบคุม polygon ให้อยู่ภายใต้เงื่อนไขที่ 10,393 polygons',
        '• กาง UV จัดเรียง UV Layout และลงสีพื้นผิว (Texturing)',
        '• วางโครงสร้าง Joint ทำการ Bind Skin และสร้างชุดตัวควบคุม (Controller Rig) สำหรับการขยับท่าทาง',
        '• สร้างแอนิเมชันท่าเดิน',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้กระบวนการปั้นและขึ้นรูปสัดส่วนร่างกายมนุษย์ตั้งแต่เริ่มต้น โดยเฉพาะการจัดวางเส้นโมเดล Topology ตามหลักกายวิภาคและการเคลื่อนไหวของข้อต่อ เพื่อให้โมเดลสามารถโค้งงอและขยับท่าทางได้อย่างเป็นธรรมชาติ',
        '• เรียนรู้หลักการ UV Unwrapping & Packing ให้เป็นระเบียบและสัมพันธ์กับสัดส่วนพื้นที่ เพื่อให้ขั้นตอนการลงสีและทำ Texture ทำงานได้ง่ายและคมชัด',
        '• เข้าใจพื้นฐานและกระบวนการทำ Rigging ตั้งแต่การวางตำแหน่ง Joint การทำ Weight Painting การสร้าง Controller และเข้าใจหลักการทำงานของระบบ IK และ FK เพื่อให้สามารถเลือกใช้ควบคุมส่วนแขนและขาในการทำแอนิเมชันท่าเดินได้อย่างเหมาะสม',
        ].join('\n')
    }
  },
  {
    // mc นักผจญภัย
    categories: ['3d','character'],
    tags: ['Character design', '3D Modeling', 'UV Unwrapping', 'Texturing', ],
    cover: ['models/MC_hed.glb'],
    model3d: 'models/MC_hed.glb',
    modelCover: 'image/MChedCover.png',
    imgs: ['image/CharSheet01.png','image/model_mched_1.png'],
    title: 'The Adventurer',
    status: 'In Progress',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg'],
    desc: {
      en: '3D protagonist model in Running Away with Princess',
      th: 'โมเดล 3D ตัวละครหลักจากเกม Running Away with Princess'
    },
    fullDesc: {
      en: ['The main character model from the game Running Away with Princess, an adventurer delving into a dungeon to rescue the princess. Responsible for 3D modeling built to support facial rigging, UV unwrapping, and applying base colors before handing the asset off to the team for rigging and animation.',
        '',
        'Design Concept',
        'Designed as an agile, action-ready young anime-style adventurer dressed in a dark outfit contrasted against an off-white inner shirt, complete with a short navy shoulder cape, a waist pouch for supplies, and messy reddish-brown gradient hair—creating an approachable silhouette suited for a traveler surviving inside a dungeon.',
        '',
        'What I Did',
        '• Sculpted and modeled the 3D character while keeping the polycount at 17,226 polygons, structuring the face and mouth geometry to support facial rigging',
        '• Performed UV unwrapping and applied base colors to establish the character\'s primary color palette before handing it off to the team for rigging and animation',
        '',
        'Note : The model currently features flat base colors for initial project integration, with plans to revisit and paint detailed textures in the future.',
        '',
        'What I Learned',
        '• Learned facial modeling and topology layout techniques for anime-style human characters to support facial rigging—including sculpting interior mouth structures such as teeth and a tongue inside the head mesh so the character can open its mouth, speak, and express emotions naturally',
        ].join('\n')
,
      th: ['โมเดลตัวละครหลัก จากเกม Running Away with Princess ซึ่งเป็นนักผจญภัยผู้บุกฝ่าดันเจี้ยนเพื่อช่วยเหลือเจ้าหญิง โดยรับผิดชอบงานสร้างสรรค์ตั้งแต่การปั้นโมเดล 3D ที่รองรับการทำ Facial Rigging ไปจนถึงการกาง UV และลงสีพื้น (Base Color) ก่อนส่งต่อให้ทีมนำไปวางกระดูกและทำแอนิเมชันต่อ',
        '',
        'แนวคิดการออกแบบ',
        'ออกแบบเป็นนักผจญภัยหนุ่มสไตล์อนิเมะที่มีความคล่องตัวและพร้อมลุย สวมใส่เครื่องแต่งกายโทนสีเข้มตัดกับเสื้อตัวในสีขาวนวล พร้อมผ้าคลุมไหล่สั้นสีกรมท่า กระเป๋าคาดเอวสำหรับเก็บเสบียง และทรงผมยุ่งๆ ไล่เฉดสีน้ำตาลแดง เพื่อให้ดูเข้าถึงง่ายและสอดคล้องกับบทบาทนักเดินทางที่ต้องเอาชีวิตรอดในดันเจี้ยน',
        '',
        'สิ่งที่ได้ทำ',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยควบคุม polygon อยู่ที่ 17,226 polygons พร้อมวางโครงสร้างใบหน้าและช่องปากให้รองรับการทำ Facial Rigging',
        '• กาง UV และลง Base Color เพื่อกำหนดโทนสีหลักของตัวละครก่อนส่งต่อให้ทีมนำไปทำ Rigging และ Animation ต่อ',
        '',
        'หมายเหตุ : ปัจจุบันตัวโมเดลลงไว้เฉพาะ Base Color เพื่อนำไปใช้งานในโปรเจกต์ก่อน และมีแผนจะกลับมาเพ้นท์ลงรายละเอียด Texture Painting เพิ่มเติมในอนาคต',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้เทคนิคการปั้นและวางโครงสร้างเส้น Topology บริเวณใบหน้าของตัวละครมนุษย์สไตล์อนิเมะ เพื่อรองรับการทำ Facial Rigging รวมถึงการปั้นรายละเอียดโครงสร้างภายในช่องปากทั้งฟันและลิ้นภายในกะโหลกศีรษะ เพื่อให้ตัวละครสามารถอ้าปากพูดและแสดงสีหน้าได้อย่างสมบูรณ์และเป็นธรรมชาติ',
        ].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'Running Away with Princess',
            en: 'Running Away with Princess'
          },
          href: 'portfolio-detail.html?id=18'
        }
      ]
    }
  },
  {
    // เจ้าหญิง
    categories: ['3d','character'],
    tags: ['Character design', '3D Modeling', 'UV Unwrapping', 'Texturing',],
    cover: ['models/Princess_hed.glb'],
    model3d: 'models/Princess_hed.glb',
    modelCover: 'image/PrincCover.png',
    imgs: ['image/CharSheet02.png','image/model_prinshed_1.png'],
    title: 'The Princess',
    status: 'In Progress',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg'],
    desc: {
      en: '3D princess character model in Running Away with Princess',
      th: 'โมเดล 3D ตัวละครเจ้าหญิงจากเกม Running Away with Princess'
    },
    fullDesc: {
      en: ['The princess character model from the game Running Away with Princess, serving as the key objective whom players must delve into the dungeon to rescue. Responsible for 3D modeling built to support facial rigging, UV unwrapping, and applying base colors before handing the asset off to the team for rigging and animation.',
        '',
        'Design Concept',
        'Designed as a sweet and adorable anime-style princess dressed in a pink-and-white dress with a dark brown corset and puffed sleeves. Accented with long blonde braids, pointed elf-like ears, and a heart-shaped gem set in the center of her forehead, the design conveys nobility and charm that motivates players to embark on the rescue.',
        '',
        'What I Did',
        '• Sculpted and modeled the 3D character while keeping the polycount at 12,538 polygons, structuring the face and mouth geometry to support facial rigging',
        '• Performed UV unwrapping and applied base colors to establish the character\'s primary color palette before handing it off to the team for rigging and animation',
        '',
        'Note : The model currently features flat base colors for initial project integration, with plans to revisit and paint detailed textures in the future.',
        '',
        'What I Learned',
        '• Learned facial modeling and topology layout techniques for anime-style human characters to support facial rigging including sculpting interior mouth structures such as teeth and a tongue inside the head mesh so the character can open its mouth, speak, and express emotions naturally'
        ].join('\n')
,
      th: ['โมเดลตัวละครเจ้าหญิงจากเกม Running Away with Princess ซึ่งเป็นเป้าหมายสำคัญที่ผู้เล่นต้องบุกฝ่าดันเจี้ยนเข้าไปช่วยเหลือ โดยรับผิดชอบงานสร้างสรรค์ตั้งแต่การปั้นโมเดล 3D ที่รองรับการทำ Facial Rigging ไปจนถึงการกาง UV และลงสีพื้น (Base Color) ก่อนส่งต่อให้ทีมนำไปวางกระดูกและทำแอนิเมชันต่อ',
        '',
        'แนวคิดการออกแบบ',
        'ออกแบบเป็นเจ้าหญิงสไตล์อนิเมะที่มีความอ่อนหวานและน่ารัก สวมใส่ชุดเดรสโทนสีชมพูสลับขาวพร้อมคอร์เซ็ตสีน้ำตาลเข้มและแขนเสื้อทรงพอง เสริมเอกลักษณ์ด้วยผมเปียยาวสีบลอนด์ ใบหูเรียวแหลมคล้ายเอลฟ์ และอัญมณีรูปหัวใจประดับกลางหน้าผาก เพื่อสะท้อนความสูงศักดิ์และเสน่ห์ที่ชวนให้ผู้เล่นอยากออกเดินทางไปช่วยเหลือ',
        '',
        'สิ่งที่ได้ทำ',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยควบคุม polygon อยู่ที่ 12,538 polygons พร้อมวางโครงสร้างใบหน้าและช่องปากให้รองรับการทำ Facial Rigging',
        '• กาง UV และลง Base Color เพื่อกำหนดโทนสีหลักของตัวละครก่อนส่งต่อให้ทีมนำไปทำ Rigging และ Animation ต่อ',
        '',
        'หมายเหตุ : ปัจจุบันตัวโมเดลลงไว้เฉพาะ Base Color เพื่อนำไปใช้งานในโปรเจกต์ก่อน และมีแผนจะกลับมาเพ้นท์ลงรายละเอียด Texture Painting เพิ่มเติมในอนาคต',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้เทคนิคการปั้นและวางโครงสร้างเส้น Topology บริเวณใบหน้าของตัวละครมนุษย์สไตล์อนิเมะ เพื่อรองรับการทำ Facial Rigging รวมถึงการปั้นรายละเอียดโครงสร้างภายในช่องปากทั้งฟันและลิ้นภายในกะโหลกศีรษะ เพื่อให้ตัวละครสามารถอ้าปากพูดและแสดงสีหน้าได้อย่างสมบูรณ์และเป็นธรรมชาติ'
        ].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'Running Away with Princess',
            en: 'Running Away with Princess'
          },
          href: 'portfolio-detail.html?id=18'
        }
      ]
    }
  },
  {
    // มอบไทย
    categories: ['3d','character','animation'],
    tags: ['Character design', '3D Modeling', 'UV Unwrapping', 'Texturing', 'Rigging', 'Skinning', 'Animation'],
    cover: ['models/Mob_Thai.glb'],
    model3d: 'models/Mob_Thai.glb',
    modelCover: 'image/MobTCover.png',
    title: 'Tainted Soul',
    video: ['https://drive.google.com/file/d/1-hfHGF6_mac_WeOH7yuunDi3zaxgujAh/view?usp=sharing'],
    videoCover: ['image/MobTCover.png'],
    imgs: ['image/MobT00.png','image/MobT01.png','image/MobT02.png','image/MobT03.png'],
    status: 'In Progress',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg', 'image/Tool_ibis.png'],
    desc: {
      en: '3D enemy character for Tribhumi : Ashes of Fate.',
      th: 'โมเดล 3D ได้แรงบันดาลใจจากยมทูตในเกม Tribhumi : Ashes of Fate'
    },
    fullDesc: {
      en: ['A standard enemy character model from the game project Tribhumi : Ashes of Fate, handling the creation pipeline from initial character design to final animation.',
        '',
        'Design Concept',
        'Designed as a "Karma Keeper of Souls," drawing inspiration from Yommathut (guardians of the underworld) in Thai and Buddhist beliefs, traditionally depicted with crimson-red skin. The character features a muscular, fierce, and intimidating physique accented with cranial spikes, a blindfold, and beast-like clawed feet. Dressed in a traditional Thai loincloth (Chong Kraben) and wielding a massive warhammer, the design conveys the heavy, unrelenting nature of karmic punishment.',
        '',
        'What I Did',
        '• Designed the character concept',
        '• Sculpted and modeled the 3D character while optimizing the polycount at 10,836 polygons',
        '• Performed UV unwrapping and applied base colors to establish the character\'s primary palette',
        '• Set up the joint hierarchy and executed bind skinning',
        '• Created in-game animation sets and exported as FBX files for integration into the Unity engine',
        '',
        'Note : Due to development timeline constraints, the model currently features flat base colors, with detailed texturing planned for a future update.',
        '',
        'What I Learned',
        '• Studied and understood animal foot anatomy to design and sculpt the character\'s legs and feet',
        '• Learned posing and animation principles for characters wielding oversized, heavy weapons (a giant hammer)-focusing on weight distribution, swing momentum, and movement so that actions look powerful and fit the character\'s persona naturally',
        ].join('\n'),
      th: ['โมเดลคาแรกเตอร์ศัตรูระดับทั่วไป จากโปรเจกต์เกม Tribhumi : Ashes of Fate โดยรับผิดชอบงานสร้างสรรค์ตั้งแต่ขั้นตอนการออกแบบไปจนถึงการแอนิเมท',
        '',
        'แนวคิดการออกแบบ',
        'ตัวละครถูกออกแบบให้เป็น "ผู้ดูแลกรรมของดวงวิญญาณ" โดยได้รับแรงบันดาลใจมาจากยมทูตหรือนายนิรยบาลตามความเชื่อของไทยและพุทธศาสนา ซึ่งมักมีภาพจำของผิวกายสีแดงเข้ม จึงออกแบบสรีระให้ดูกำยำ ดุดัน และน่าเกรงขาม เสริมด้วยหนามแหลมรอบศีรษะ ผ้าปิดตา และเท้าลักษณะคล้ายสัตว์ประหลาด พร้อมนุ่งโจงกระเบนและแบกค้อนขนาดมหึมา เพื่อสื่อถึงความหนักแน่นและการลงทัณฑ์แห่งกรรม',
        '',
        'สิ่งที่ได้ทำ',
        '• ออกแบบคอนเซปต์คาแรกเตอร์',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยควบคุม polygon อยู่ที่ 10,836 polygons',
        '• กาง UV และลงสี Base Color เพื่อกำหนดโทนสีหลักของตัวละคร',
        '• วางโครงสร้าง Joint และทำการ Bind Skin',
        '• สร้างชุดท่าทางแอนิเมชันสำหรับใช้งานจริงในเกม และส่งออกเป็นไฟล์ FBX สำหรับนำไปใช้งานต่อในเอนจิน Unity',
        '',
        'หมายเหตุ : เนื่องจากข้อจำกัดด้านระยะเวลาในการพัฒนาเกม ตัวโมเดลจึงลงไว้เฉพาะสี Base Color และมีแผนจะกลับมาลงรายละเอียดพื้นผิวเพิ่มเติมในภายหลัง',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• ได้ศึกษาและทำความเข้าใจโครงสร้างทางกายวิภาคของเท้าสัตว์ เพื่อนำมาออกแบบและปั้นส่วนขาและเท้าของตัวละคร',
        '• เรียนรู้หลักการออกแบบท่าทางและแอนิเมทตัวละครที่ถืออาวุธขนาดใหญ่และมีน้ำหนักมาก (ค้อนยักษ์) ทั้งการถ่ายน้ำหนักตัว จังหวะการเหวี่ยง และการเคลื่อนไหวให้ดูทรงพลังและเข้ากับบุคลิกของตัวละครโดยไม่ดูขัดตา',
        ].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'Tribhumi : Ashes of Fate',
            en: 'Tribhumi : Ashes of Fate'
          },
          href: 'portfolio-detail.html?id=0'
        }
      ]
    }
  },
   {
    // supernova
    categories: ['3d','character','animation'],
    tags: ['Character design', '3D Modeling', 'UV Unwrapping', 'Rigging', 'Skinning', 'Animation'],
    cover: ['models/BossCat.glb'],
    model3d: 'models/BossCat.glb',
    modelCover: 'image/SupnoCover.png',
    title: 'Supernova',
    video: ['https://drive.google.com/file/d/1v3ow13jXpRxzQVUeoMLuOSAzHHmEY7c8/view?usp=sharing'],
    videoCover: ['image/SupnoCover.png'],
    imgs: ['image/Supno01.png','image/Supno02.png','image/Supno03.png'],
    status: 'In Progress',
    tools: ['image/Tool_maya.png'],
    desc: {
      en: '3D secret boss model and animations for Tribhumi : Ashes of Fate',
  th: 'โมเดล 3D และแอนิเมชันบอสลับจากเกม Tribhumi : Ashes of Fate'
    },
    fullDesc: {
      en: ['A secret boss character model from the game project Tribhumi : Ashes of Fate, handling the entire creation pipeline from concept design, 3D modeling, UV unwrapping, joint placement, and rigging to in-game animation.',
        '',
        'Design Concept',
        'This character is the true form of "Nova", the companion guide transformed into a secret boss for the player to fight. It retains Nova\'s core visual motifs—including the long ears, fluffy neck ruff, and galaxy-patterned body—while altering the proportions to be taller, more muscular, and intimidating to fit a boss role. Multiple large tentacles were also added to the back to enable diverse attack patterns and more complex Boss Mechanics than standard enemies, while further emphasizing an extraterrestrial aesthetic.',
        '',
        'What I Did',
        '• Designed the character concept by expanding upon Nova\'s original design',
        '• Sculpted and modeled the 3D character while optimizing the polycount at 21,236 polygons',
        '• Performed UV unwrapping to prepare the mesh for texturing and shader setup',
        '• Set up the joint hierarchy, executed bind skinning, and built the rig for both the main body and back tentacles',
        '• Created in-game animation sets and exported as FBX files for integration into the Unity engine',
        '',
        'Note : Because the galaxy pattern on the character\'s surface needed to be animated just like Nova\'s, the texturing phase was handed over to a Technical Artist, with plans to personally revisit and add texture details in the future.',
        '',
        'What I Learned',
        '• Practiced sculpting head and foot anatomy for a character blending human and supernatural traits, achieving balanced and intimidating proportions',
        '• Learned the end-to-end process of creating tentacles—from sculpting and structuring dense segmented topology for smooth bending to placing multi-joint chains and animating sequential joint-by-joint motion so the tentacles move fluidly and naturally',
        ].join('\n'),
      th: ['โมเดลตัวละครบอสลับจากโปรเจกต์เกม Tribhumi : Ashes of Fate โดยรับผิดชอบงานสร้างสรรค์ตั้งแต่งานออกแบบคอนเซปต์ ปั้นโมเดล กาง UV วางกระดูก ริก ไปจนถึงการแอนิเมทสำหรับใช้งานจริงในเกม',
        '',
        'แนวคิดการออกแบบ',
        'ตัวละครนี้คือร่างที่แท้จริงของ "Nova" คู่หูผู้ช่วยที่กลายมาเป็นบอสลับให้ผู้เล่นได้ต่อสู้ จึงยังคงเอกลักษณ์หลักของ Nova เอาไว้ ทั้งใบหูทรงยาว แผงขนฟูรอบคอ และพื้นผิวร่างกายลายกลุ่มดาวกาแล็กซี แต่ปรับเปลี่ยนสัดส่วนให้สูงใหญ่ กำยำ และน่าเกรงขามสมกับบทบาทบอส นอกจากนี้ยังได้ออกแบบหนวดระยางค์ ขนาดใหญ่จำนวนหลายเส้นงอกออกมาจากด้านหลัง เพื่อเพิ่มความหลากหลายของท่าโจมตีและ Boss Mechanics ที่ซับซ้อนกว่าศัตรูทั่วไป พร้อมทั้งขับเน้นกลิ่นอายของสิ่งมีชีวิตต่างดาวให้ชัดเจนยิ่งขึ้น',
        '',
        'สิ่งที่ได้ทำ',
        '• ออกแบบคอนเซปต์คาแรกเตอร์ โดยต่อยอดมาจากดีไซน์ของ Nova',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยควบคุม polygon อยู่ที่ 21,236 polygons',
        '• กาง UV เพื่อเตรียมความพร้อมสำหรับการทำพื้นผิวและการสร้าง Shader',
        '• วางโครงสร้าง Joint ทำการ Bind Skin และสร้างระบบ Rig สำหรับส่วนลำตัวและหนวดระยางค์ด้านหลัง',
        '• สร้างชุดท่าทางแอนิเมชันสำหรับใช้งานจริงในเกม และส่งออกเป็นไฟล์ FBX สำหรับนำไปใช้งานต่อในเอนจิน Unity',
        '',
        'หมายเหตุ : เนื่องจากต้องการให้พื้นผิวลายกาแล็กซีบนตัวละครสามารถเคลื่อนไหวได้เช่นเดียวกับ Nova จึงได้ส่งต่อขั้นตอนการทำ Texture ให้กับฝ่าย Technical Artist รับผิดชอบ ซึ่งมีแผนจะกลับมาลงรายละเอียด Texture เพิ่มเติมด้วยตัวเองในภายหลัง',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• ได้ฝึกปั้นโครงสร้างส่วนศีรษะและเท้าของตัวละครที่มีลักษณะผสมผสานระหว่างมนุษย์กับสิ่งมีชีวิตเหนือธรรมชาติ ให้มีสัดส่วนที่สมดุลและดูน่าเกรงขาม',
        '• ได้เรียนรู้กระบวนการสร้างหนวดระยางค์ ตั้งแต่การปั้นและจัดวางเส้น Topology เป็นปล้องข้อถี่ๆ เพื่อให้รองรับการโค้งงอ ไปจนถึงการวางสาย Joint จำนวนมากและการไล่ขยับอนิเมชันทีละข้อต่อ ให้หนวดเคลื่อนไหวได้อย่างพลิ้วไหวและเป็นธรรมชาติ',
        ].join('\n'),
      inlineLinks: [
        {
          label: {
            th: 'Tribhumi : Ashes of Fate',
            en: 'Tribhumi : Ashes of Fate'
          },
          href: 'portfolio-detail.html?id=0'
        },
        {
          label: {
            th: '"Nova"',
            en: '"Nova"'
          },
          href: 'portfolio-detail.html?id=14'
        }
      ]
    }
  },
  {
    // nova
    categories: ['3d'],
    tags: ['character design', '3D Modeling', 'UV Unwrapping'],
    cover: ['models/Cat.glb'],
    model3d: 'models/Cat.glb',
    modelCover: 'image/NovaCover.png',
    title: 'Nova',
    imgs: ['image/Nova01.png','image/Nova02.png','image/Nova03.png'],
    status: 'In Progress',
    date: 'Last update - August 2026',
    tools: ['image/Tool_maya.png', 'image/Tool_ibis.png'],
    desc: {
      en: '3D mascot and companion guide model with galaxy textures for Tribhumi : Ashes of Fate',
      th: 'โมเดล 3D มาสคอตคู่หูผู้ช่วยลายกาแล็กซีจากเกม Tribhumi : Ashes of Fate'
    },
    fullDesc: {
      en: ['A companion and tutorial guide character model that travels alongside and assists the player throughout the game (similar to Paimon\'s role in Genshin Impact) from the game project Tribhumi : Ashes of Fate. Responsible for the initial concept design through 3D modeling and UV unwrapping.',
        '',
        'Design Concept',
        'Designed as the game\'s mascot with a cute, friendly, and memorable appearance to help players build a bond throughout their journey. As an extraterrestrial entity in the lore, the character\'s body features galaxy and constellation patterns, complemented by long jester-hat-like ears tipped with small spheres and a fluffy scarf to emphasize a playful and endearing personality.',
        '',
        'What I Did',
        '• Designed the character concept for the game\'s mascot',
        '• Sculpted and modeled the 3D character while optimizing the polycount at 4,468 polygons',
        '• Performed UV unwrapping to prepare the mesh for texturing and shader setup',
        '',
        'Note : Because the galaxy pattern on the character\'s surface needed to be animated, the texturing phase was handed over to a Technical Artist. Additionally, due to project timeline constraints, the animations were left incomplete, with plans to personally revisit the texturing and animation work in the future.',
        '',
        'What I Learned',
        '• Practiced sculpting a mascot type character with small animal-plush proportions and facial features which differs significantly from human anatomy by focusing on smooth, rounded silhouettes and appealing proportions',
      ].join('\n'),
      th: ['โมเดลตัวละครคู่หูผู้ช่วย (Companion / Tutorial Guide) ที่คอยเดินทางและให้คำแนะนำแก่ผู้เล่นตลอดทั้งเกม (คล้ายกับบทบาทของ Paimon ในเกม Genshin Impact) จากโปรเจกต์เกม Tribhumi : Ashes of Fate โดยรับผิดชอบตั้งแต่งานออกแบบคอนเซปต์ ไปจนถึงการปั้นโมเดล 3D และการกาง UV',
        '',
        'แนวคิดการออกแบบ',
        'ตัวละครถูกออกแบบให้เป็น "มาสคอตประจำเกม" ที่มีรูปลักษณ์น่ารัก เป็นมิตร และจดจำง่าย เพื่อให้ผู้เล่นรู้สึกผูกพันตลอดการเดินทาง เนื่องจากตามเนื้อเรื่องตัวละครนี้เดินทางมาจากนอกโลก จึงออกแบบให้พื้นผิวร่างกายมีลวดลายของกลุ่มดาวและกาแล็กซี เสริมด้วยหูยาวทรงคล้ายหมวกตัวตลกที่มีลูกกลมประดับตรงปลาย และผ้าพันคอทรงกลมฟู เพื่อขับเน้นความขี้เล่นและน่าเอ็นดู',
        '',
        'สิ่งที่ได้ทำ',
        '• ออกแบบคอนเซปต์คาแรกเตอร์ตัวละครมาสคอตประจำเกม',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยควบคุม polygon อยู่ที่ 4,468 polygons',
        '• กาง UV เพื่อเตรียมความพร้อมสำหรับการทำพื้นผิวและการสร้าง Shader',
        '',
        'หมายเหตุ : เนื่องจากต้องการให้พื้นผิวลายกาแล็กซีบนตัวละครสามารถเคลื่อนไหวได้ จึงได้ส่งต่อขั้นตอนการทำ Texture ให้กับฝ่าย Technical Artist รับผิดชอบ รวมถึงข้อจำกัดด้านระยะเวลาของโปรเจกต์จึงยังไม่ได้ทำส่วนแอนิเมชัน ซึ่งมีแผนจะกลับมาลงรายละเอียด Texture และทำแอนิเมชันเพิ่มเติมด้วยตัวเองในภายหลัง',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• ได้ฝึกปั้นโมเดลตัวละครประเภทมาสคอต ที่มีสัดส่วนและใบหน้าคล้ายตุ๊กตาสัตว์ขนาดเล็ก ซึ่งแตกต่างจากการปั้นตัวละครที่มีโครงสร้างแบบมนุษย์ โดยต้องเน้นความโค้งมนของรูปทรงและสัดส่วนที่ดูน่ารัก',
      ].join('\n')
    }
  },
  {
    // บ้าน
    categories: ['3d', 'Design'],
    tags: ['design', '3D Modeling', 'UV Unwrapping', 'Texturing'],
    model3d: 'models/house.glb',
    modelCover: 'image/HouseCover.png',
    imgs: ['image/model_house_1.png'],
    title: 'Abyssal Galleon House',
    status: 'Completed',
    date: 'November 2024',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg', 'image/Tool_ibis.jpg'],
    desc: {
      en: 'A fantasy building model topped with a giant galleon ship roof and wraparound aquarium windows',
      th: 'โมเดลบ้านแฟนตาซีหลังคาเรือแกลเลียนขนาดใหญ่และหน้าต่างตู้ปลามหาสมุทร'
    },
    fullDesc: {
      en: ['A fantasy 3D building model created under a strict 10,000-polygon budget, handling the creative process from concept design, 3D modeling, and UV unwrapping to texturing.',
        '',
        'Design Concept',
        'Designed as a fantasy house blending themes of high-seas adventure and the deep ocean. Its defining feature is a roof transformed into a massive galleon ship with full sails, as if a vessel had sailed across the waves and come to rest atop the structure. The lower building features wraparound glass windows designed as giant aquariums simulating an underwater ocean ecosystem, complemented by a large arched stained-glass centerpiece and an observation balcony to evoke a mysterious, intriguing, and lively atmosphere.',
        '',
        'What I Did',
        '• Designed the building concept blending architectural forms with a fantasy sailing ship',
        '• Sculpted and modeled the 3D structure while keeping the polycount within budget at 8,178 polygons',
        '• Performed UV unwrapping and texturing',
        '',
        'What I Learned',
        '• Learned architectural modeling principles for structures with complex forms and curved surfaces to achieve balanced proportions matching the original design',
        '• Learned techniques for modeling a ship and billowing sails with appropriate depth and flow while effectively managing and optimizing the polycount within project constraints',
        ].join('\n')
,
      th: ['โมเดลสิ่งปลูกสร้าง 3D สไตล์แฟนตาซีที่สร้างสรรค์ขึ้นภายใต้โจทย์การควบคุมจำนวนโพลิกอนไม่เกิน 10,000 polygons โดยทำตั้งแต่งานออกแบบคอนเซปต์ ปั้นโมเดล กาง UV ไปจนถึงการทำพื้นผิว (Texturing)',
        '',
        'แนวคิดการออกแบบ',
        'ออกแบบเป็นบ้านแฟนตาซีที่ถ่ายทอดเรื่องราวของการผจญภัยและโลกใต้ท้องทะเลเข้าไว้ด้วยกัน จุดเด่นอยู่ที่หลังคาซึ่งดัดแปลงมาจากเรือแกลเลียนลำใหญ่พร้อมใบเรือเต็มผืน ราวกับเรือเดินสมุทรที่แล่นฝ่าคลื่นลมมาเกยตื้นอยู่บนยอดอาคาร ส่วนโครงสร้างตัวบ้านด้านล่างออกแบบให้หน้าต่างกระจกรอบตัวบ้านเป็นตู้ปลาขนาดใหญ่ที่จำลองระบบนิเวศใต้ท้องมหาสมุทรไว้ภายใน เสริมด้วยหน้าต่างกระจกสีทรงโค้งขนาดใหญ่ตรงกลางและระเบียงชมวิว เพื่อสร้างบรรยากาศลึกลับ น่าค้นหา และดูมีชีวิตชีวา',
        '',
        'สิ่งที่ได้ทำ',
        '• ออกแบบคอนเซปต์สิ่งปลูกสร้างผสมผสานสถาปัตยกรรมเข้ากับเรือเดินสมุทรแฟนตาซี',
        '• ปั้นและขึ้นรูปโมเดล 3D โดยควบคุม polygon ให้อยู่ภายใต้เงื่อนไขที่ 8,178 polygons',
        '• กาง UV และลงสีพื้นผิว (Texturing)',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้หลักการปั้นและขึ้นรูปโมเดลสิ่งปลูกสร้าง ที่มีโครงสร้างซับซ้อนและส่วนโค้งเว้า ให้ได้สัดส่วนและรูปทรงที่สวยงามตามที่ออกแบบไว้',
        '• เรียนรู้เทคนิคการปั้นโมเดลเรือและใบเรือให้ดูมีมิติและพริ้วไหวอย่างเหมาะสม ควบคู่ไปกับการบริหารจัดการและควบคุมจำนวนโพลิกอนให้ไม่เกินข้อจำกัดที่โจทย์กำหนด',
        ].join('\n')
    }
  },
  {
     // ปืน
    categories: ['3d'],
    tags: ['3D Modeling', 'UV Unwrapping', 'Texturing'],
    model3d: 'models/gun.glb',
    modelCover: 'image/GunCover.png',
    imgs: ['image/model_gun_1.png'],
    status: 'Completed',
    date: 'October 2024',
    title: 'Assault Rifle Model',
    tools: ['image/Tool_maya.png', 'image/Tool_photoshop.jpg'],
    desc: {
      en: 'A reference-accurate hard-surface assault rifle model',
      th: 'โมเดลปืนไรเฟิลจู่โจม Hard-Surface ตามแบบอ้างอิง'
    },
    fullDesc: {
      en: ['A 3D firearm model created for a university coursework assignment with a strict 3,000-polygon budget, requiring accurate modeling based on a provided reference to practice mechanical forms and polycount optimization for game-ready assets.',
        '',
        'What I Did',
        '• Modeled the 3D assault rifle with all key mechanical components intact while keeping the polycount within budget at 2,924 polygons',
        '• Performed UV unwrapping and texturing',
        '',
        'What I Learned',
        '• Learned hard-surface modeling principles for objects with mechanical details, cylindrical parts, and sharp angles to achieve accurate proportions matching the reference',
        '• Practiced detailed polycount management and optimization so the model retains a clean, readable silhouette even under a strict 3,000-polygon limit',
        ].join('\n')
,
      th: ['โมเดลอาวุธปืน 3D ที่ปั้นขึ้นภายใต้โจทย์รายวิชาเรียน โดยจำกัดจำนวนโพลิกอนไม่เกิน 3,000 polygons และต้องปั้นตามแบบที่กำหนด เพื่อฝึกทักษะการขึ้นรูปทรงเชิงกลไกและการบริหารจัดการโพลิกอนให้เหมาะกับการนำไปใช้งานจริงในเกม',
        '',
        'สิ่งที่ได้ทำ',
        '• ปั้นและขึ้นรูปโมเดล 3D ปืนไรเฟิลจู่โจม โดยเก็บรายละเอียดชิ้นส่วนสำคัญครบถ้วน และควบคุมจำนวนโพลิกอนให้อยู่ภายใต้เงื่อนไขที่ 2,924 polygons',
        '• กาง UV และลงสีพื้นผิว (Texturing)',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้หลักการปั้นโมเดลประเภท Hard-Surface ที่มีรายละเอียดเชิงกลไก ชิ้นส่วนทรงกระบอก และเหลี่ยมมุมที่ซับซ้อน ให้ได้สัดส่วนที่สมจริงตามแบบอ้างอิง',
        '• ฝึกการบริหารจัดการและลดทอนจำนวนโพลิกอน เพื่อให้ตัวโมเดลยังคงรูปทรงที่ชัดเจนและสวยงามแม้จะอยู่ภายใต้ข้อจำกัดไม่เกิน 3,000 polygons',
        ].join('\n')
    }
  },
  {
    // sprite sheet
    categories: ['graphic'],
    cover: ['image/Sprite01.png', 'image/Sprite02.png', 'image/Sprite03.png', 'image/Sprite04.png', 'image/Sprite05.png', 'image/Sprite06.png'],
    imgs: ['image/Sprite01.png', 'image/Sprite02.png', 'image/Sprite03.png', 'image/Sprite04.png', 'image/Sprite05.png', 'image/Sprite06.png'],
    title: 'Ancient Ruins Cat Sprites and Tileset',
    video: ['https://drive.google.com/file/d/1QFLlighXxCYBaUN8U-8DaMbkk3V7oOEf/view?usp=sharing'],
    videoCover: ['image/Sprite00.png'],
    tools: ['image/Tool_ibis.png','image/Tool_unity.png'],
    desc: {
      en: '2D character sprite sheets and an ancient ruins Rule Tile system set up',
      th: 'ชุด 2D Sprite Sheet และระบบฉาก Rule Tile ธีมซากปรักหักพัง'
    },
    fullDesc: {
      en: ['A collection of 2D Game Assets, Sprite Sheets, and an ancient ruins-themed Tileset created for a 2D Platformer game. Responsible for the entire pipeline from 2D art creation to 2D Technical Art—importing, configuring, assembling scenes, and setting up animation systems ready for production in the Unity engine.',
        '',
        'What I Did',
        '• Designed and illustrated 2D characters arranged into Sprite Sheets for animation, alongside collectible items and ancient ruins environmental props',
        '• Created a ground Tileset and configured a Rule Tile system in Unity so the Tile Palette Brush automatically swaps top edges, middle fills, and side borders based on placement rules',
        '• Managed scene layers to establish visual depth between background elements, foreground details, and walkable platforms',
        '• Configured animations in Unity and linked state transitions so characters respond accurately to player controls',
        '',
        'What I Learned',
        '• Learned how to design and slice 2D assets (Sprite Slicing & Grid Alignment) with consistent pixel proportions so tiles and props snap together seamlessly without visual gaps',
        '• Gained hands-on understanding of the 2D Technical Art workflow in Unity—from building Rule Tiles to speed up level design to organizing Sorting Layers and connecting the Animator Controller seamlessly with gameplay logic',
        ].join('\n')
,
      th: ['ชุดผลงานออกแบบ 2D Game Assets, Sprite Sheets และระบบฉาก (Tileset) ในธีมซากปรักหักพังโบราณสำหรับเกมแนว 2D Platformer โดยรับผิดชอบตั้งแต่งานวาด Asset ไปจนถึงงานด้าน 2D Technical Art เพื่อนำภาพเข้ามาตั้งค่า ประกอบฉาก และวางระบบแอนิเมชันให้พร้อมใช้งานจริงในเอนจิน Unity',
        '',
        'สิ่งที่ได้ทำ',
        '• ออกแบบและวาดตัวละคร 2D พร้อมจัดเรียงเป็น Sprite Sheet สำหรับทำแอนิเมชัน รวมถึงไอเทมและพร็อพประกอบฉากซากปรักหักพัง',
        '• วาดและสร้างชุดภาพพื้นผิว (Tileset) พร้อมตั้งค่าระบบ Rule Tile ใน Unity เพื่อกำหนดเงื่อนไขให้ Tile Palette Brush สามารถเปลี่ยนรูปภาพขอบบน ตรงกลาง และขอบด้านข้างได้โดยอัตโนมัติตามตำแหน่งที่ลากวาง',
        '• จัดการเลเยอร์ของฉาก เพื่อแยกมิติความลึกตื้นระหว่างฉากหลัง ฉากหน้า และพื้นที่ที่ตัวละครเดินเหยียบได้',
        '• ตั้งค่าแอนิเมชันใน Unity และเชื่อมโยงเงื่อนไขการเปลี่ยนท่าทางให้ตัวละครตอบสนองตามการควบคุม',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้หลักการออกแบบและตัดแบ่ง 2D Assets (Sprite Slicing & Grid Alignment) ให้มีสัดส่วนและพิกเซลที่เหมาะสม เพื่อให้สามารถนำมาต่อกันเป็นฉากได้อย่างแนบเนียนและไม่มีรอยต่อผิดเพี้ยน',
        '• เข้าใจกระบวนการทำงานด้าน 2D Technical Art ใน Unity ตั้งแต่การสร้าง Rule Tile เพื่อเพิ่มความรวดเร็วในการออกแบบด่าน ไปจนถึงการจัดการ Sorting Layers และการเชื่อมระบบ Animator Controller ให้ทำงานร่วมกับโค้ดเกมเพลย์ได้อย่างสมบูรณ์',
        ].join('\n')
    }
  },
  {
    // Running
    categories: ['game','graphic'],
    tags: ['Team','UX/UI','Modeling'],
    title: 'Running Away with Princess',
    video: ['https://drive.google.com/file/d/1hLeylhyRe1PEXGMfgpJccQZfpCc-l22T/view?usp=sharing'],
    videoCover: ['image/run02.jpg'],
    imgs: ['image/run02.jpg', 'image/run01.png', 'image/run03.png'],
    tools: ['image/Tool_maya.png','image/Tool_photoshop.jpg', 'image/Tool_ibis.png'],
    desc: {
      en: 'A dungeon survival adventure where choices and character bonds shape 6 endings',
      th: 'เกมผจญภัยเอาชีวิตรอดในดันเจี้ยน เลือกตอบสนองอีเวนต์และบริหารความสัมพันธ์เพื่อช่วยเจ้าหญิง'
    },
    fullDesc: {
      en: ['A dungeon escape and survival adventure game where players take on the role of an adventurer traversing a 6-floor dungeon to rescue a princess captured by a dragon. Each floor is divided into multiple rooms featuring randomized events.',
        '',
        'Key Features',
        '• Choice & Relationship System: Players choose how to react during each event—such as talking to or gifting items to mushroom spirits and dungeon inhabitants—which directly impacts relationship levels and the diverse emotional states of each character.',
        '• 6 Distinct Endings Player decisions, relationship levels, and character emotions interconnect to shape the narrative path, leading to 6 different endings.',
        '• Survival & Route Planning Beyond event choices, players must plan their exploration routes, manage resources, gather items, and eat food to survive across rooms, while plotting their escape before the dragon awakens.',
        '',
        'What I Did',
        '• Designed and modeled 3D characters, structuring and setting up facial rigs capable of expressing a wide variety of facial expressions and emotions',
        '• Designed the UI layout and visual structure, and created the in-game UI assets',
        '',
        'What I Learned',
        '• Learned techniques for modeling and rigging 3D character faces to support facial animation, enabling clear communication of distinct emotions tied to the narrative',
        '• Practiced designing UI layouts and creating UI assets tailored to a dungeon adventure atmosphere, making it intuitive for players to read event choices and manage items and food',
        ].join('\n')
,
      th: ['เกมแนวผจญภัยเอาชีวิตรอดและหนีออกจากดันเจี้ยน ผู้เล่นจะได้รับบทเป็นนักผจญภัยที่บุกฝ่าดันเจี้ยน 6 ชั้นเพื่อช่วยเหลือเจ้าหญิงที่ถูกมังกรจับตัวมา โดยภายในแต่ละชั้นจะแบ่งออกเป็นห้องๆ ที่สุ่มเหตุการณ์แตกต่างกันไป',
        '',
        'จุดเด่นของเกม',
        '• ระบบทางเลือกและค่าความสัมพันธ์ ผู้เล่นสามารถเลือกการกระทำในแต่ละเหตุการณ์ได้ เช่น การพูดคุยหรือมอบไอเทมให้กับเหล่าภูติเห็ดและตัวละครในดันเจี้ยน ซึ่งจะส่งผลต่อค่าความสัมพันธ์และสภาวะอารมณ์ที่หลากหลายของตัวละครแต่ละตัว',
        '• ฉากจบ 6 รูปแบบ การตัดสินใจ ระดับความสัมพันธ์ และอารมณ์ของตัวละครจะเชื่อมโยงและส่งผลโดยตรงต่อเส้นทางเนื้อเรื่อง นำไปสู่ฉากจบที่แตกต่างกันถึง 6 แบบ',
        '• การวางแผนเอาชีวิตรอด นอกจากการเลือกตอบสนองต่ออีเวนต์แล้ว ผู้เล่นยังต้องวางแผนเส้นทางการสำรวจ บริหารทรัพยากร เก็บไอเทม และกินอาหารเพื่อประทังชีวิตระหว่างเดินทางผ่านแต่ละห้อง และต้องวางแผนเดินทางหลบหนีออกจากดันเจี้ยนก่อนที่มังกรจะตื่นขึ้นมา',
        '',
        'สิ่งที่ได้ทำ',
        '• ออกแบบและปั้นโมเดล 3D ตัวละคร โดยวางโครงสร้างและระบบให้สามารถแสดงสีหน้าและอารมณ์ได้หลากหลายรูปแบบ',
        '• ออกแบบการจัดวางหน้าตาและองค์ประกอบของ UI Layout พร้อมทำ UI Asset ที่ใช้ในเกม',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้เทคนิคการปั้นและวางระบบโครงสร้างใบหน้าตัวละคร 3D เพื่อรองรับการทำ Facial Animation ให้สามารถสื่อสารอารมณ์ที่แตกต่างกันได้อย่างชัดเจนตามเนื้อเรื่อง',
        '• ฝึกการออกแบบ UI Layout และจัดทำ UI Asset ให้เข้ากับบรรยากาศของเกมแนวผจญภัยในดันเจี้ยน และช่วยให้ผู้เล่นอ่านข้อมูลการเลือกอีเวนต์ รวมถึงบริหารไอเทมและอาหารได้ง่าย',
        ].join('\n')
    },
    load: 'https://srettawut.itch.io/runningawaywithprincess'
  },
  {
    // sky
    categories: ['game','UX/UI'],
    tags: ['Team','UX/UI','Environment Design', 'Character Modeling'],
    title: 'Sky Island',
    video: ['https://drive.google.com/file/d/1lSVXe774gwWCRJRIRF5BNhnDyr8n2BCq/view?usp=sharing'],
    videoCover: ['image/Sky01.png'],
    imgs: ['image/Sky01.png', 'image/Sky02.png', 'image/Sky03.png', 'image/Sky04.png', 'image/Sky05.png'],
    tools: ['image/Tool_unity.png','image/Tool_git.png' , 'image/Tool_ibis.png', 'image/Tool_word.png'],
    desc: {
      en: 'A floating-island party game to steal treasure, grab buffs, and bomb rivals.',
      th: 'เกมปาร์ตี้บนเกาะลอยฟ้า แย่งชิงสมบัติ เก็บบัฟ และปาระเบิดขัดขวางคู่แข่ง'
    },
    fullDesc: {
      en: ['A 2-4 player Party Multiplayer game on PC set in a floating-island adventure theme. Players compete to collect and steal treasure, race for randomly spawning buffs, and throw bombs to sabotage opponents aiming to hold the most treasure when the match ends to claim victory.',
        '',
        'What I Did',
        '• Designed the visual layout and placement of all UI elements, structured the UI flow, button input sequences, and feedback displays, and assembled and configured the assets in the Unity engine for seamless programmer integration',
        '• Designed and modeled the 3D player characters as well as selected environmental props for the game',
        '• Designed and arranged platforms, level layouts, and stage aesthetics to keep each level engaging and supportive of the core gameplay',
        '',
        'What I Learned',
        '• Learned the UX/UI design workflow for a multiplayer game, from mapping out user flows for the lobby and character customization screens to implementing functional UI assets in Unity',
        '• Practiced level design and environmental layout tailored to party gameplay, ensuring spaces facilitate continuous chasing and player interaction among 2-4 players',
        ].join('\n'),
      th: ['เกมแนว Party Multiplayer สำหรับผู้เล่น 2-4 คนบน PC ในธีมการผจญภัยบนเกาะลอยฟ้า ผู้เล่นต้องแข่งขันกันเก็บและขโมยสมบัติ แย่งชิงไอเทมบัฟที่สุ่มเกิดในฉาก รวมถึงปาระเบิดเพื่อขัดขวางผู้เล่นคนอื่น เป้าหมายคือการสะสมสมบัติให้ได้มากที่สุดเมื่อจบเกมเพื่อคว้าชัยชนะ',
        '',
        'สิ่งที่ได้ทำ',
        '• ออกแบบหน้าตาและตำแหน่งของ UI ทั้งหมด วางลำดับ UI Flow ลำดับการกดปุ่ม และการแสดงผลลัพธ์ต่างๆ พร้อมนำ Asset เข้าไปประกอบและตั้งค่าในเอนจิน Unity เพื่อส่งต่อให้โปรแกรมเมอร์สามารถเรียกใช้งานได้',
        '• ออกแบบและปั้นโมเดล 3D ตัวละครผู้เล่น รวมถึงพร็อพประกอบฉากบางส่วนสำหรับใช้งานในเกม',
        '• ออกแบบและจัดวางแพลตฟอร์ม โครงสร้างด่าน และบรรยากาศของฉากการเล่นในแต่ละด่านให้สนุกและเอื้อต่อเกมเพลย์',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้กระบวนการออกแบบ UX/UI สำหรับเกมมัลติเพลเยอร์ตั้งแต่การวาง User Flow หน้าล็อบบี้และหน้าต่างปรับแต่งตัวละคร ไปจนถึงการนำ Asset มาประกอบใช้งานจริงใน Unity',
        '• ฝึกการออกแบบด่าน (Level Design) และจัดวางองค์ประกอบฉากให้สอดคล้องกับเกมเพลย์แนวปาร์ตี้ ที่ผู้เล่น 2-4 คนที่ต้องวิ่งไล่ล่าและขัดขวางกันอย่างต่อเนื่อง',
        ].join('\n')
    }
  },
  {
    categories: ['game','graphic'],
    tags: ['Team','Board Game','Project Lead','Game Design','Quest Design','2D Art'],
    video: 'https://drive.google.com/file/d/1PWzwS-BY4rTH-hndGxQk8aMAQ4oIOPty/view?usp=sharing',
    videoCover: 'image/HPN01.png',
    imgs: ['image/HPN01.png', 'image/HPN02.png', 'image/HPN03.png', 'image/HPN04.png', 'image/HPN05.png', 'image/HPN06.png', 'image/HPN07.png', 'image/HPN08.png'],
    title: 'Board Game : How Come Paranomal',
    tools: ['image/Tool_ibis.png', 'image/Tool_canva.png'],
    desc: {
      en: 'Online board game developed and played in Tabletop Simulator',
      th: 'บอร์ดเกมออนไลน์ที่พัฒนาเกมและให้เล่นใน Tabletop Simulator'
    },
    fullDesc: {
      en: ['An online semi-cooperative party board game with betrayal mechanics developed on Tabletop Simulator. The story follows a group of strangers who awaken in a mysterious realm filled with supernatural energy (spanning a Mansion, Temple, and Hospital) and must find a way to escape. Gameplay is divided into three main phases: drawing fortune sticks (Siam Si) to explore, gather resources, and fight ghosts (Phase 1); completing quests to find the "Red Thread" to return to the living world, where anyone who fails to obtain the true Red Thread becomes "Possessed" (Phase 2); and a climax where remaining survivors must cooperate to destroy talisman pieces and defeat the evil boss within a time limit, while the possessed player transforms into the boss to sabotage and eliminate the others (Phase 3). The experience is further enriched by a Tarot card random event system (upright/reversed), Merit point collection, and psychological combat cards.',
        '',
        'What I Did',
        '• Served as Team Lead, planning workflows, delegating tasks, and managing the development timeline to keep the team on track',
        '• Designed the core game systems, structuring the 3-phase gameplay loop, combat rules, and Tarot card mechanics',
        '• Designed player character concepts, balancing the base stats and unique abilities for each class',
        '• Illustrated and created artwork for selected cards and game tokens',
        '',
        'What I Learned',
        '• Learned the board game design process from scratch—from structuring a 3-phase game flow and designing semi-cooperative betrayal rules to balancing character stats, items, and monster difficulty',
        '• Practiced leadership and team management skills, including project planning and communicating game mechanics clearly so real players can easily understand them',
        ].join('\n')
,
      th: ['บอร์ดเกมออนไลน์แนวปาร์ตี้กึ่งสวมบทบาทและหักเหลี่ยม ที่พัฒนาขึ้นบนแพลตฟอร์ม Tabletop Simulator โดยเล่าเรื่องราวของกลุ่มคนแปลกหน้าที่ลืมตาตื่นขึ้นในสถานที่ลึกลับซึ่งเต็มไปด้วยพลังงานเหนือธรรมชาติ (คฤหาสน์ วัด และโรงพยาบาล) และต้องหาทางหนีออกไปให้ได้ ตัวเกมแบ่งการเล่นออกเป็น 3 เฟสหลัก เริ่มจากการเสี่ยงเซียมซีเดินสำรวจเก็บทรัพยากรและต่อสู้กับเหล่าภูตผี (เฟส 1) การทำภารกิจตามหา "ด้ายแดง" เพื่อหาทางกลับสู่แดนคนเป็น ซึ่งจะคัดเลือกผู้ที่ไม่ได้รับด้ายแดงแท้ให้กลายเป็น "ผู้ถูกผีสิง" (เฟส 2) ไปจนถึงช่วงไคลแมกซ์ที่ผู้เล่นที่เหลือต้องร่วมมือกันทำลายชิ้นส่วนอาคมและปราบบอสผีร้ายภายในเวลาที่กำหนด ในขณะที่ผู้เล่นที่ถูกผีสิงจะกลายร่างเป็นบอสคอยขัดขวางและกำจัดผู้เล่นคนอื่น (เฟส 3) เสริมความสนุกด้วยระบบไพ่ทาโรต์สุ่มเหตุการณ์ (หงาย/คว่ำ) การสะสมแต้มบุญ และไพ่ต่อสู้วัดใจ',
        '',
        'สิ่งที่ได้ทำ',
        '• ทำหน้าที่หัวหน้าทีมวางแผนการดำเนินงาน แบ่งหน้าที่ และควบคุมไทม์ไลน์การพัฒนาของทีมให้เป็นไปตามเป้าหมาย',
        '• ออกแบบระบบเกมหลัก วางโครงสร้างการเล่นทั้ง 3 เฟส กติกาการต่อสู้ และระบบไพ่ทาโรต์',
        '• ออกแบบคอนเซปต์ตัวละครผู้เล่น พร้อมกำหนดค่าสถานะ และความสามารถพิเศษของแต่ละอาชีพให้สมดุล',
        '• วาดและจัดทำอาร์ตเวิร์กของการ์ดและโทเคนบางส่วน',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้กระบวนการออกแบบบอร์ดเกมตั้งแต่เริ่มต้น ตั้งแต่การวางโครงสร้าง Game Flow 3 เฟส การออกแบบกติกาให้รองรับทั้งการร่วมมือและหักเหลี่ยม (Semi-Coop) ไปจนถึงการคำนวณความสมดุลของค่าสถานะตัวละคร ไอเทม และความยากของมอนสเตอร์',
        '• ฝึกทักษะความเป็นผู้นำและการบริหารจัดการทีม ทั้งการวางแผนงาน การสื่อสารไอเดียให้ชัดเจนและเข้าใจง่ายสำหรับผู้เล่นจริง',
        ].join('\n')

    },
    manualLink: 'https://drive.google.com/file/d/1iAtBeOL_OezUXblxPZjbo2MMO1ex57nh/view?usp=sharing'
  },
  {
    categories: ['game'],
    tags: ['Individual', 'Game Design', 'Narrative Design', '2D Art','Programming'],
    video: 'https://drive.google.com/file/d/1fhjxdKuzHv0FNAj9pjBgDzIw8mfEFWL2/view?usp=drive_link',
    videoCover: 'image/Scent00.png',
    title: 'Scent Shield Heroes Game',
    imgs: ['image/Scent01.png', 'image/Scent02.png', 'image/Scent03.png', 'image/Scent04.png', 'image/Scent05.png'],
    tools: ['image/Tool_unity.png', 'image/Tool_procreate.jpg'],
    desc: {
      en: 'A 2D top-down wave survival game inspired by a trusty herbal inhaler\'s cosmic scent power',
      th: 'เกม 2D Top-Down Wave Survival ตะลุยอวกาศตามหาพลังความหอมของยาดมคู่ใจ'
    },
    fullDesc: {
      en: ['My first game developed in the Unity engine for a Creative Design coursework assignment, which challenged students to turn an everyday object into a creative project. I chose a "favorite herbal inhaler used for 6–7 years that still retains its refreshing scent" and reimagined it into a 2D Top-Down Wave Survival game.',
        '',
        'Story & Gameplay',
        '• Follows a cosmic superhero whose powers derive from a "magical herbal inhaler jar." When its energizing scent suddenly fades away, the hero must journey across different planets to gather aromatic essences and restore their powers.',
        '• Players control the character to dodge and survive against incoming waves of enemies, collecting coins to purchase stat-boosting items and herbal inhalers in the shop after each round before advancing to the next, more challenging planet.',
        '',
        'What I Did',
        '• Conceptualized the core game idea, crafted a storyline inspired by an everyday object, and designed the wave-survival gameplay loop paired with an upgrade shop system',
        '• Designed and illustrated all 2D assets in the game myself, ranging from the main character, enemies, and planet map backgrounds to shop UI and story cutscenes',
        '• Imported assets, assembled scenes, and programmed all core mechanics in Unity—including character movement, shooting combat, enemy spawning, and the shop system',
        '',
        'What I Learned',
        '• Learned the fundamentals of the Unity engine and the end-to-end solo game development workflow for the first time—from structuring projects and managing Scenes, Prefabs, and UI to writing C# scripts for gameplay mechanics',
        '• Practiced creative thinking by transforming personal attachment to a mundane everyday item into a unique, fun game world, character, and gameplay system',
        ].join('\n')
,
      th: ['เกมแรกที่พัฒนาขึ้นด้วยเอนจิน Unity ภายใต้โจทย์รายวิชา Creative Design ที่ให้หยิบยกสิ่งของรอบตัวมาต่อยอดเป็นผลงานสร้างสรรค์ โดยเลือก "ยาดมคู่ใจที่ใช้มานานกว่า 6–7 ปีแต่กลิ่นยังคงความสดชื่น" มาตีความและพัฒนาเป็นเกมแนว 2D Top-Down Wave Survival',
        '',
        'เนื้อเรื่องและรูปแบบการเล่น',
        '• เรื่องราวของซูเปอร์ฮีโร่ผู้พิทักษ์จักรวาลที่ดึงพลังมาจาก "กระปุกยาดมวิเศษ" แต่เมื่อวันหนึ่งกลิ่นหอมอันเป็นแหล่งพลังงานได้จางหายไป ตัวเอกจึงต้องออกเดินทางข้ามไปยังดวงดาวต่างๆ เพื่อรวบรวมมวลสารความหอมและฟื้นคืนพลังกลับมาอีกครั้ง',
        '• ผู้เล่นจะต้องบังคับตัวละครหลบหลีกและต่อสู้เอาชีวิตรอดจากฝูงศัตรูที่บุกเข้ามาเป็นระลอก สะสมเหรียญเพื่อนำไปซื้อไอเทมและขวดยาดมเพิ่มค่าสถานะในร้านค้าหลังจบแต่ละรอบ จากนั้นจึงออกเดินทางไปยังดาวดวงถัดไปที่ท้าทายยิ่งขึ้น',
        '',
        'สิ่งที่ได้ทำ',
        '• วางแนวคิดหลักของเกม ออกแบบโครงเรื่องจากสิ่งของใกล้ตัว และวางระบบการเล่นแบบ Wave Survival ควบคู่กับระบบร้านค้าอัปเกรด',
        '• ออกแบบและวาด Asset 2D ทั้งหมดในเกมด้วยตัวเอง ตั้งแต่ตัวละครหลัก ศัตรู ฉากแผนที่ดวงดาว UI ร้านค้า ไปจนถึงภาพคัตซีนเล่าเรื่อง',
        '•  นำเข้า Asset จัดวางฉาก และเขียนโค้ดควบคุมระบบพื้นฐานทั้งหมดใน Unity ตั้งแต่การเคลื่อนที่ของตัวละคร ระบบยิงโจมตี การเกิดของศัตรู ไปจนถึงระบบซื้อขายไอเทม',
        '',
        'สิ่งที่ได้เรียนรู้',
        '• เรียนรู้พื้นฐานการใช้งานเอนจิน Unity และกระบวนการสร้างเกมด้วยตัวเองเป็นครั้งแรก ตั้งแต่การวางโครงสร้างโปรเจกต์ การจัดการ Scene, Prefabs, UI ไปจนถึงการเขียนสคริปต์ C# ควบคุมกลไกเกมเพลย์',
        '• ฝึกทักษะการคิดเชิงสร้างสรรค์ในการหยิบจับเรื่องราวและความผูกพันกับสิ่งของธรรมดาในชีวิตประจำวัน มาแปลงเป็นโลกของเกม ตัวละคร และระบบการเล่นที่สนุกและมีเอกลักษณ์',
        ].join('\n')
    }
  },
  {
    // TA AI canva
    categories: ['activity'],
    tags: ['TA'],
    imgs: ['image/TA101.jpg','image/TA102.jpg','image/TA103.jpg'],
    title: 'TA : Generative AI Workshop',
    desc: {
      en: 'TA for Creative AI Learning Workshop for School Teachers',
      th: 'ผู้ช่วยสอนสำหรับเวิร์กช็อปการเรียนรู้ AI สร้างสรรค์สำหรับครูโรงเรียน'
    },
    fullDesc: {
      en: ['Served as a Teaching Assistant (TA) for a teacher training workshop at Suksanareewittaya School on May 12, 2026, focusing on the application of Generative AI, Prompt Engineering, and AI-powered presentation tools for creative learning. Assisted the speaker by providing hands-on guidance, demonstrating tool workflows, and troubleshooting technical issues for participating teachers throughout the session.',
        ].join('\n'),
      th: ['ทำหน้าที่เป็นผู้ช่วยวิทยากร (Teaching Assistant) ในโครงการอบรมเชิงปฏิบัติการให้แก่คณะครูโรงเรียนศึกษานารีวิทยา เมื่อวันที่ 12 พฤษภาคม 2569 ในหัวข้อการประยุกต์ใช้ Generative AI, เทคนิคการเขียนคำสั่ง (Prompt Engineering) และเครื่องมือช่วยสร้างสื่อการนำเสนอที่ขับเคลื่อนด้วย AI เพื่อการจัดการเรียนรู้อย่างสร้างสรรค์ โดยคอยดูแลให้คำแนะนำอย่างใกล้ชิด ช่วยสาธิตการใช้งานเครื่องมือจริง และแก้ไขปัญหาทางเทคนิคให้แก่ผู้เข้าอบรมตลอดกิจกรรม',
        ].join('\n')
    }
  },
  {
    // TA AI
    categories: ['activity'],
    tags: ['TA'],
    imgs: ['image/TA201.jpg','image/TA202.jpg','image/TA203.jpg','image/TA204.jpg'],
    title: 'TA : AI & Computer Vision Workshop',
    desc: {
      en: 'TA for High School Workshop on Modern AI Developer Workflow, MediaPipe & Custom YOLO',
      th: 'ผู้ช่วยสอนสำหรับเวิร์กช็อปโรงเรียนมัธยมศึกษาเกี่ยวกับกระบวนการพัฒนา AI สมัยใหม่, MediaPipe & Custom YOLO'
    },
    fullDesc: {
      en: ['Served as a Teaching Assistant (TA) for the "Pixel to Perception : Foundations of AI and Image Processing" course, designed to introduce high school students to the End-to-End AI Workflow covering code management, data preparation, model training, and real-time deployment. Provided hands-on guidance and assisted students with troubleshooting code throughout the workshops.',
        ].join('\n'),
      th: ['ทำหน้าที่เป็นผู้ช่วยสอน (Teaching Assistant) ในหลักสูตร "Pixel to Perception : Foundations of AI and Image Processing" ซึ่งมุ่งเน้นการปูพื้นฐานให้นักเรียนระดับมัธยมศึกษาเข้าใจกระบวนการทำงานของนักพัฒนา AI แบบ End-to-End ตั้งแต่การจัดการโค้ด การเตรียมข้อมูล การเทรนโมเดล ไปจนถึงการนำไปประยุกต์ใช้งานจริงแบบเรียลไทม์ โดยคอยให้คำแนะนำเชิงปฏิบัติการและช่วยแก้ไขปัญหาด้านการเขียนโค้ดให้แก่นักเรียนตลอดการอบรม',
        ].join('\n')
    }
  },
  {
    // TA Scratch 
    categories: ['activity'],
    tags: ['TA'],
    imgs: ['image/TA301.jpg','image/TA302.jpg','image/TA303.jpg','image/TA304.jpg'],
    title: 'TA : Basic Scratch Coding',
    desc: {
      en: 'TA for Introductory Scratch Programming & Coding Logic Workshop',
      th: 'ผู้ช่วยสอนสำหรับเวิร์กช็อปการเรียนรู้ Scratch เบื้องต้น & ตรรกะการเขียนโปรแกรม'
    },
    fullDesc: {
      en: ['Served as a Teaching Assistant (TA) for an all-ages introductory workshop on Scratch, helping learners understand foundational programming logic, computational thinking, and block-based coding principles. Provided close hands-on guidance and assisted participants with troubleshooting their projects throughout the session.',
        ].join('\n'),
      th: ['ทำหน้าที่เป็นผู้ช่วยสอน (Teaching Assistant) ในโครงการอบรมเชิงปฏิบัติการที่เปิดรับผู้เรียนทุกช่วงวัย โดยสอนการใช้งานโปรแกรม Scratch เบื้องต้น เพื่อปูพื้นฐานความคิดเชิงตรรกะ (Computational Thinking & Logic) และหลักการเขียนโค้ดแบบบล็อกคำสั่ง (Block-based Coding) พร้อมคอยดูแลให้คำแนะนำอย่างใกล้ชิดและช่วยแก้ไขปัญหาให้แก่ผู้เรียนตลอดกิจกรรม',
        ].join('\n')
    }
  }
];