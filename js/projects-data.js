// ==========================================================================
// Theetraikhun Ruayaree — Hall of Frame project data
// แหล่งข้อมูลกลาง ใช้ทั้งในหน้า portfolio.html (การ์ดรายการ) และ project.html (หน้ารายละเอียด)
// เพิ่มผลงานใหม่: คัดลอกก้อน { ... } ด้านล่างสักก้อน แล้วแก้ค่าให้เป็นผลงานของคุณ
// category: ป้ายหมวดหมู่บนการ์ด ใส่ได้ 2 แบบ
//   ป้ายเดียว  ->  category: 'Conference'
//   หลายป้าย   ->  category: ['Conference', 'International']   (ใส่กี่ป้ายก็ได้)
//   ⚠️ ห้ามเขียน category สองบรรทัดซ้อนกัน JavaScript จะเอาบรรทัดล่างทับบรรทัดบนเงียบๆ
//      แล้วป้ายแรกจะหายไปโดยไม่มี error เตือน ต้องใช้แบบลิสต์ [...] เท่านั้น
// images: ใส่ path รูปได้กี่รูปก็ได้ รูปแรกจะถูกใช้เป็นภาพปกในหน้า Hall of Frame
// paper: (ไม่บังคับ) path ไปยังไฟล์ PDF เช่น 'files/papers/xxx.pdf' ถ้าใส่ไว้จะมีปุ่ม "View Paper" โผล่ขึ้นในหน้ารายละเอียด ถ้าไม่มีก็ไม่ต้องใส่ฟิลด์นี้เลย
// doi: (ไม่บังคับ) ลิงก์ DOI ไป paper ตัวจริงบนเว็บสำนักพิมพ์ ถ้าใส่ไว้จะมีปุ่ม "View on IEEE Xplore" (ปุ่มน้ำเงิน) โผล่ขึ้นข้างปุ่ม View Paper
//   ใส่แบบเต็มเสมอ เช่น 'https://doi.org/10.1109/xxxxx' (อย่าใส่แค่เลข 10.1109/... เฉยๆ เพราะจะกดไม่ได้)
//   DOI คือรหัสถาวรที่สำนักพิมพ์ออกให้ ลิงก์นี้จะใช้ได้ตลอดไปแม้เว็บสำนักพิมพ์ย้ายที่อยู่
//   ⚠️ ใส่เฉพาะผลงานที่ตีพิมพ์จริงและมี DOI แล้วเท่านั้น — ตอนนี้มีชิ้นเดียวคือ paper WAIE 2025
// group: กลุ่มของผลงาน ตัวนี้เป็นตัวกำหนดว่าจะไปโผล่หน้าไหน ใส่ได้ 3 ค่า
//   'mainframe'    -> หน้า Hall of Frame แท็บ Mainframe (งานหุ่นยนต์/AI/วิศวะ)
//   'other-skills' -> หน้า Hall of Frame แท็บ Other Skills (ดนตรี กีฬา ภาษา)
//   'my-work'      -> หน้า My Work (mywork.html) งานซ่อมรถที่รับทำ — ไม่โผล่ใน Hall of Frame
//   ⚠️ ต้องใส่ให้ถูกทุกก้อน ถ้าใส่ผิด/ไม่ใส่ ผลงานชิ้นนั้นจะไม่โผล่ที่ไหนเลย (ไม่มีแท็บ "All" แล้ว)
// video: (ไม่บังคับ) คลิปตอนลงมือทำ ใส่ได้ 2 แบบ ระบบดูจากลิงก์เองว่าเป็นแบบไหน
//   ลิงก์ YouTube -> 'https://youtu.be/xxxxxxxxxxx'  (แนะนำแบบนี้ ไม่กินพื้นที่รีโป)
//   ไฟล์ในเว็บ    -> 'files/videos/xxx.mp4'
//   ⚠️ อย่าเอาไฟล์วิดีโอใหญ่ๆ ใส่ใน git เพราะ git เก็บประวัติไว้ตลอดไป ลบทีหลังก็ไม่คืนพื้นที่
// description / descriptionEn: รายละเอียดงาน 2 ภาษา (ไทย / อังกฤษ)
// award / awardEn: รางวัล 2 ภาษา (ไทย / อังกฤษ) — ใส่ <br> กับ <em> ได้
//   สองคู่นี้คือจุดที่สลับภาษาได้ ส่วน title (ชื่องาน) กับ date (วันที่) จะแสดงตามที่พิมพ์ไว้เสมอ ไม่สลับภาษา
//   ถ้าไม่ใส่ descriptionEn / awardEn จะใช้ข้อความภาษาไทยแสดงทั้งสองภาษา
// ==========================================================================


//========================= Mainframe ==========================

const PROJECTS = [
  {
    slug: 'sorter-robot',
    title: 'การแข่งขันหุ่นยนต์อัตโนมัติและปัญญาประดิษฐ์เยาวชน ระดับชาติ (Innovedex2026)',
    category: ['competition', 'national'],
    group: 'mainframe',
    date: 'วันที่ 4–5 กรกฎาคม 2026 · Zeer Rangsit, Pathum Thani, Thailand',
    description: '&emsp;&emsp;&emsp;&emsp;ออกแบบ สร้าง และเขียนโปรแกรมควบคุมหุ่นยนต์อัตโนมัติแบบไม่เคลื่อนที่ สำหรับจำลองการทำงานของระบบคัดแยกสินค้าในศูนย์กระจายสินค้า โดยหุ่นยนต์สามารถตรวจจับประเภทของวัตถุ หยิบจับ และเคลื่อนย้ายวัตถุไปยังตำแหน่งที่กำหนดได้โดยอัตโนมัติ ภายใต้ข้อจำกัดด้านเวลาและความแม่นยำของการทำงาน <br> &emsp;&emsp;&emsp;&emsp;ระบบได้รับการออกแบบให้ทำงานตามลำดับขั้นตอนที่กำหนด ตั้งแต่การตรวจจับและจำแนกวัตถุ การกำหนดตำแหน่งในการหยิบจับ การควบคุมการเคลื่อนที่ของแขนกล ไปจนถึงการนำวัตถุไปวางในพื้นที่คัดแยกที่ถูกต้อง โดยเน้นการทำงานที่ต่อเนื่องและลดความผิดพลาดระหว่างกระบวนการ เพื่อให้สามารถทำภารกิจได้ครบถ้วนภายในเวลาที่กำหนด',
    descriptionEn: '&emsp;&emsp;&emsp;&emsp;Designed, built, and programmed an autonomous stationary robot to simulate an automated sorting system in a distribution center. The robot was designed to detect and classify objects, pick them up, and transport them to their designated sorting locations autonomously, while operating under time and accuracy constraints. <br> &emsp;&emsp;&emsp;&emsp;The system was designed to perform the complete sorting process, including object detection and classification, determining pick-up positions, controlling the robotic arms movements, and placing each object in the correct sorting area. The system focused on maintaining continuous operation and minimizing errors throughout the process in order to complete the assigned task within the given time limit.',
    award: 'ได้รับ คะแนนระดับเหรียญทอง — การแข่งขันหุ่นยนต์อัตโนมัติและปัญญาประดิษฐ์เยาวชนระดับชาติ (Innovedex 2026) ซึ่งเป็นการแข่งขันระดับประเทศด้าน Robotics, AI และ Automation สำหรับเยาวชน โดยการแข่งขันมุ่งเน้นการประยุกต์ใช้หุ่นยนต์อัตโนมัติและการแก้ปัญหาจากสถานการณ์จำลองจริง',
    awardEn: 'Received a Gold Medal score — National Youth Autonomous Robotics and Artificial Intelligence Competition (Innovedex 2026). The competition is a national-level youth competition focused on the application of Robotics, AI, and Automation to real-world simulated challenges.',
    images: [
      'images/projects/innovedex-2026-fn/1.jpg',
      'images/projects/innovedex-2026-fn/2.jpg',
      'images/projects/innovedex-2026-fn/3.jpg',
      'images/projects/innovedex-2026-fn/4.jpg',
      'images/projects/innovedex-2026-fn/5.jpg',
      'images/projects/innovedex-2026-fn/6.jpg',
      'images/projects/innovedex-2026-fn/7.jpg',
      'images/projects/innovedex-2026-fn/8.jpg',
      'images/projects/innovedex-2026-fn/9.jpg'     
    ]
  },
  {
    slug: 'IEEE',
    title: 'RESEACH PROJECT FOR 6th INTERNATIONAL CONFERENCE ON EDUCATIONAL COMMUNICATIONS AND TECHNOLOGY (ICTAECT 2026)',
    category: ['research', 'INTERNATIONAL'],
    group: 'mainframe',
    date: 'วันที่ 1 ธันวาคม 2026 ·That Associational Communications and Teachnology(ThaiAECT)CO-HOST Thailand Cyber University(TCU) TECHNICAL CO-SPONSORSIEEE Education Society·IEEE Education Society Thailand Chapter·IEEE Thailand Section',
    description: 'โปรเจค EduRAG Insight An Integrated Chatbot and Attendance Reconciliation System for School เริ่มต้นมาจากการที่ทีมของผมสังเกตเห็นว่า ระบบการเช็กชื่อนักเรียนที่เข้าแถวและมาสายของโรงเรียนยังคงใช้กระดาษในการจดบันทึกข้อมูลอยู่ และผมก็นึกขึ้นได้ว่าทางฝ่ายปกครองมีรายชื่อของนักเรียนที่บันทึกอยู่ในไฟล์ Excel อยู่แล้ว ซึ่งผมมีงานก่อนหน้านี้ที่ใช้ AI เข้ามาช่วยในการค้นหาข้อมูล ทำให้ทีมผมนำระบบนั้นมาพัฒนาต่อยอดเพื่อใช้สำหรับการเช็กชื่อ นักเรียนที่มาเข้าแถวและมาสาย โดยมีโครงสร้างการเก็บข้อมูลจากไฟล์ Excel เหมือนกับงานของ WATE ก่อนหน้านี้ สิ่งที่แตกต่างกันคือ ผมเลือกใช้ Chatbot รุ่นที่ใหม่กว่า และเพิ่มระบบที่สามารถอัปเดตข้อมูลได้ตลอดเวลาเมื่ออาจารย์ที่ปรึกษาหรือคณะกรรมการนักเรียนกดบันทึก นอกจากนี้ยังมีการลดการใช้ Token ของ Chatbot โดยการนำคำถามมาตรวจสอบเงื่อนไขก่อน หากพบคำที่ตรงกับที่ตั้งค่าไว้ ระบบจะดึงข้อมูลที่มีอยู่ออกมาตอบได้ทันที่ ทำให้ไม่จำเป็นต้องเสีย Token ในการประมวลผลคำถามเลย สำหรับการอัปโหลดไฟล์ ผมได้พัฒนาระบบตรวจสอบไฟล์ก่อนการอัปโหลดเพื่อเพิ่มความแม่นยำในการตอบคำถาม ตัวอย่างเช่น หากไม่มีการระบุเพศไว้ในไฟล์ ระบบจะพิจารณาจากคำนำหน้านาม โดย นาย คือผู้ชายและ นางสาว คือผู้หญิง เป็นต้น แม้ว่าข้อมูลที่นำมาใช้งานจริงกับทางโรงเรียนจะไม่ได้ใส่ข้อมูลในส่วนของโรคประจำตัวและข้อมูลผู้ปกครองเนื่องจากติดข้อจำกัดด้านกฎหมายความเป็นส่วนตัว แต่ตัวระบบถูกออกแบบมารองรับและสามารถตรวจจับข้อมูลส่วนนี้ได้ โดยผมได้ใช้ข้อมูลจำลองของนักเรียนจำนวน 30 คนในการทดสอบระบบ ซึ่งผลการทดลองพบว่าระบบสามารถตรวจสอบและระบุข้อมูลได้อย่างถูกต้องแม่นยำ ปัจจุบันตัวระบบได้ถูกนำไปทดลองใช้งานจริงภายในโรงเรียนและจัดอยู่ในระดับความพร้อมทางเทคโนโลยี TRL 6 ครับ ตอนนี้ส่ง paper ของงานวิจัยเรียบร้อยแล้วและผ่านเข้างาน conference ระดับนานาชาติปลายปีนี้แล้วครับ โดยเป็นงานที่ร่วมกับหน่วยงาน IEEE ครับ',
    descriptionEn: '&emsp;&emsp;&emsp;&emsp;EduRAG Insight: An Integrated Chatbot and Attendance Reconciliation System for School Our project started after my team noticed that the school still tracked morning assembly and late arrivals on paper. I remembered that the student affairs office already kept student rosters in Excel files, and since I had previously built an AI-powered information retrieval system, my team decided to build on that foundation for assembly and tardiness attendance. It uses the same Excel data structure as my earlier WATE project, but differs by adopting a newer chatbot model and adding real-time updates whenever homeroom advisors or student council members log entries. We also reduced chatbot token usage by running queries through rule checks first—if a query matches a preset trigger, the system pulls the answer directly without spending tokens on model processing. For file handling, I built a pre-upload validation system to boost response accuracy—for example, inferring gender from Thai titles ("นาย" for male and "นางสาว" for female) when no gender column is provided. Although the live school deployment left out medical conditions and parent contact details due to privacy laws, the system is engineered to support and detect those fields as well. Testing with a simulated dataset of 30 students confirmed that it verifies and identifies data accurately. Today, the system is being piloted in the school at Technology Readiness Level 6 (TRL 6). We have also submitted the research paper and been accepted to present at an international IEEE-affiliated conference later this year.',
    images: [
      'images/projects/IEEE/1.jpg',
      'images/projects/IEEE/2.jpg',
      'images/projects/IEEE/3.jpg',
      'images/projects/IEEE/4.jpg',
      'images/projects/IEEE/5.jpg',
      'images/projects/IEEE/6.jpg',
      'images/projects/IEEE/7.jpg'
    ]
  },
  {
    slug: 'innovedex-regional',
    title: 'การแข่งขันหุ่นยนต์อัตโนมัติและปัญญาประดิษฐ์เยาวชน — รอบภาคกลางและภาคตะวันออก (Innovedex2026)',
    category: ['competition', 'regional'],
    group: 'mainframe',
    date: 'วันที่ 23–24 พฤษภาคม 2026 · มจพ. วิทยาเขตปราจีนบุรี, Prachinburi, Thailand',
    description: '&emsp;&emsp;&emsp;&emsp;ออกแบบ สร้าง และเขียนโปรแกรมควบคุมหุ่นยนต์อัตโนมัติแบบไม่เคลื่อนที่ สำหรับจำลองการทำงานของระบบคัดแยกสินค้าในศูนย์กระจายสินค้า โดยหุ่นยนต์สามารถตรวจจับประเภทของวัตถุ หยิบจับ และเคลื่อนย้ายวัตถุไปยังตำแหน่งที่กำหนดได้โดยอัตโนมัติ ภายใต้ข้อจำกัดด้านเวลาและความแม่นยำของการทำงาน <br> &emsp;&emsp;&emsp;&emsp;ระบบได้รับการออกแบบให้ทำงานตามลำดับขั้นตอนที่กำหนด ตั้งแต่การตรวจจับและจำแนกวัตถุ การกำหนดตำแหน่งในการหยิบจับ การควบคุมการเคลื่อนที่ของแขนกล ไปจนถึงการนำวัตถุไปวางในพื้นที่คัดแยกที่ถูกต้อง โดยเน้นการทำงานที่ต่อเนื่องและลดความผิดพลาดระหว่างกระบวนการ เพื่อให้สามารถทำภารกิจได้ครบถ้วนภายในเวลาที่กำหนด',
    descriptionEn: '&emsp;&emsp;&emsp;&emsp;Designed, built, and programmed an autonomous stationary robot to simulate an automated sorting system in a distribution center. The robot was designed to detect and classify objects, pick them up, and transport them to their designated sorting locations autonomously, while operating under time and accuracy constraints. <br> &emsp;&emsp;&emsp;&emsp;The system was designed to perform the complete sorting process, including object detection and classification, determining pick-up positions, controlling the robotic arms movements, and placing each object in the correct sorting area. The system focused on maintaining continuous operation and minimizing errors throughout the process in order to complete the assigned task within the given time limit.',
    award: 'ได้รับ คะแนนระดับเหรียญทอง — การแข่งขันหุ่นยนต์อัตโนมัติและปัญญาประดิษฐ์เยาวชนระดับภูมิภาค (Innovedex 2026) ซึ่งเป็นการแข่งขันระดับภูมิภาคด้าน Robotics, AI และ Automation สำหรับเยาวชน โดยการแข่งขันมุ่งเน้นการประยุกต์ใช้หุ่นยนต์อัตโนมัติและการแก้ปัญหาจากสถานการณ์จำลองจริง',
    awardEn: 'Received a Gold Medal score — Regional Youth Autonomous Robotics and Artificial Intelligence Competition (Innovedex 2026). The competition is a regional -level youth competition focused on the application of Robotics, AI, and Automation to real-world simulated challenges.',
    images: [
      'images/projects/innovedex-2026-regional/1.jpg',
      'images/projects/innovedex-2026-regional/2.jpg',
      'images/projects/innovedex-2026-regional/3.jpg',
      'images/projects/innovedex-2026-regional/4.jpg',
      'images/projects/innovedex-2026-regional/5.jpg'
    ]
  },
  {
    slug: 'PTBK2026',
    title: 'SM PTBK2026 นำเสนอผลงานและฝึกบังคับแขนหุ่นยนต์แก่น้องๆผ่าการลงมือทำจริง',
    category: 'Community Outreach',
    group: 'mainframe',
    date: 'วันที่ 10 กันยายน 2026 · Prathomthanbin Kamphaensean School, Nakhon Pathom, Thailand',
    description: 'อาสาให้ความรู้น้องๆ ผ่านการลงมือทำจริง โดยให้น้องได้ฝึกควบคุมแขนกลหุ่นยนต์โดยการจำลองการทำงานในสถานีคัดแยกสินค้า พร้อมอธิบายหลักการทำงานและการนำไปใช้ในโรงงานอุตสาหกรรม เพื่อจุดประกายความสนใจด้านหุ่นยนต์ และเพิ่มโอกาสในการเข้าถึงการเรียนรู้ด้านเทคโนโลยีให้แก่น้องๆ',
    descriptionEn: 'Volunteered to teach primary students through hands-on learning, letting them practice controlling a robotic arm at a simulated product-sorting station while explaining how it works and how it is used in industry, to spark their interest in robotics and give them greater access to technology education.',
    images: [
      'images/projects/PTBK2026/1.jpg',
      'images/projects/PTBK2026/2.jpg',
      'images/projects/PTBK2026/3.jpg',
      'images/projects/PTBK2026/4.jpg',
      'images/projects/PTBK2026/5.jpg',
      'images/projects/PTBK2026/6.jpg',
      'images/projects/PTBK2026/7.jpg'
    ]
  },
  {
    slug: 'KM STEM-Digital(Coding Robot)2568:Arduino',
    title: 'KM STEM-Digital หุ่นยนต์โปรแกรม(Coding Robot)2568:Arduino',
    category: 'University-wide trainning',
    group: 'mainframe',
    date: 'วันที่ 28 พฤศจิกายน 2568 · ศูนย์คอมพิวเตอร์ คณะวิศวกรรมศาสตร์ มจพ. ชั้น7อาคาร88,King Mongkut\'s University of Technology North Bangkok',
    description: 'ผมได้เข้าร่วมการอบรมเชิงปฏิบัติการด้าน STEM Education และ Digital Literacy โดยได้เรียนรู้การเขียนโปรแกรมและควบคุมระบบหุ่นยนต์ด้วยไมโครคอนโทรลเลอร์ Arduino พร้อมได้รับคำแนะนำจากรุ่นพี่ในมหาวิทยาลัย เกี่ยวกับการเขียนโค้ดและการแก้ไขข้อผิดพลาดระหว่างงาน ผมพบปัญหาหุ่นยนต์เคลื่อนที่ไม่ตรงตามเส้นทางที่กำหนดไว้ในแผนที่และตรวจจับเส้นไม่เจอในบางทีก็หมุนเป็นวงกลม ผมได้เริ่มคิดวิธีการแก้ปัญหาจากการหาต้นเหตุของปัญหา โดยสังเกตว่าหุ่นยนต์ต้องใช้เซนเซอร์วัดค่าแสงในการตรวจจับเส้น ทำให้ผมได้ลองปรับแก้ค่าของแสงและความละเอียดของเซอร์เซอร์ พบว่าหุ่นยนต์สามารถเดินได้ดีขึ้น นอกจากนี้ต้องใช้ความละเอียดค่อนข้อนข้างมาก เนื่องจากต้องวางหุ่นยนต์ให้อยู่ในตำแหน่งเดิมในทุกๆรอบหรือใกล้มากเคียงมากที่สุด ถ้าวางต่างจากเดิมอาจทำการเคลื่อนที่ของหุ่นเปลี่ยนไป และต้องคงแบตเตอรี่ให้เต็มร้อยอยู่ตลอดเพื่อความเสถียรของมอเตอร์ในตัวหุ่น โดยผมแก้ปัญหาโดยการใช้แบตเตอรี่2ก้อนเมื่อใช้ก้อนนึงอีกก้อนนึงจะเอาไปชาร์จเพื่อทำให้พลังงานในแบตอยู่ในปริมาณที่สูงตลอดเวลา งานนี้เป็นงานแรกสำหรับหุ่นเดินตามเส้น ผมได้นำประสบการณ์จากงานนี้นำไปปรับใช้ในงานแข่งต่อๆมาอีกด้วยครับ ',
    descriptionEn: 'I participated in a STEM education and digital literacy workshop where I learned how to program and control robotic systems using an Arduino microcontroller, with guidance from university mentors on coding and troubleshooting along the way. During the session, I ran into issues where the robot drifted off the designated path on the map, occasionally lost track of the line, or spun in circles. I started troubleshooting by looking for the root cause, noticing that the robot relies on light sensors to detect the line. After calibrating the light thresholds and fine-tuning the sensor sensitivity, the robot moved much more reliably. I also realized the setup requires a high level of precision—placing the robot in the exact same starting position every run (or as close to it as possible), since even slight shifts can alter its movement, and keeping the battery fully charged to maintain consistent motor performance. To solve the power issue, I rotated between two batteries—charging one while using the other so the voltage stayed high throughout. This was my first line-following robot project, and the lessons I picked up here carried over into later competitions.',
    images: [
      'images/projects/KM STEM-Digital/1.jpg',
      'images/projects/KM STEM-Digital/2.jpg',
      'images/projects/KM STEM-Digital/3.jpg',
      'images/projects/KM STEM-Digital/4.jpg',
      'images/projects/KM STEM-Digital/5.jpg'
    ]
  },
  {
    slug: 'SIET Ladkrabang',
    title: 'AI x Design KMITL2026',
    category: 'University-wide trainning',
    group: 'mainframe',
    date: 'วันที่ 22 มีนาคม 2569 · ณ ห้องประชุมแก้วเจ้าจอมคุรทหารลาดกระบัง,King Mongkut\'s Institute of Technology Ladkrabang',
    description: 'เข้าร่วมการอบรมสัมมนาเชิงวิชาการ เกี่ยวกับการประยุกต์ใช้Aiและเทคโนโลยี ในความคิดสร้างสรรค์และออกแบบผลิตภัณฑ์อุตสาหกรรม หลังจางกการฟังการอบรมและเรียนรู้วิธีใช้งานจากอาจารย์ ผมได้นำความรู้จากการใช้งานเทคโนโลยีAI มาลงมือปฏิบัติพร้อมออกแบบผลิตภัณฑ์เทคโนโลยี ปัญหาของงานนี้คือการออกแบบที่ผิดพลาดเนื่องจากผมใช้งานAIผิดวิธีจึงลองปรับแก้และรับคำแนะนำจากทางอาจารย์ จนสามารถสร้างผลงานที่โดดเด่นและได้รับรางวัลพิเศษจากทางอาจารย์',
    descriptionEn: 'I attended an academic seminar on applying AI and technology to creative thinking and industrial product design. After listening to the lectures and learning how to use the tools from the instructors, I put those AI techniques into practice to design a tech product. Along the way, I ran into design flaws caused by using the AI tools incorrectly. By adjusting my approach and taking feedback from the instructors, I was able to refine my work into a standout design and earned a special award from them.',
    images: [
      'images/projects/SIET x KMITL/1.png',
      'images/projects/SIET x KMITL/2.jpg',
      'images/projects/SIET x KMITL/3.jpg']
  },
  {
    slug: 'OCB x BSRU x SATIT BSRU',
    title: 'การเรียนรู้และฝึกปฎิบัติเบื้องต้นเกี่ยวกับเทคโนโลยี AR/VR และการประยุกต์ใช้งานผ่านอุปกรณ์เสมือนจริง',
    category: 'University-wide trainning',
    group: 'mainframe',
    date: 'วันที่ 1 กรกฎาคม 2568 · สำนักงานคอมพิวเตอร์ OCB,Satit BRU,Bansomdejchaoprya University',
    description: 'เข้าร่วมการอบรมภาคปฏิบัติการเกี่ยวกับเทคโนโลยีโลกเสมือน ทั้ง Augmented Reality (AR) และ Virtual Reality (VR) โดยได้ทดลองใช้อุปกรณ์จริง และเข้าร่วมกิจกรรมแข่งขันทำภารกิจ ภายใต้คำแนะนำของอาจารย์ ทำให้ผมได้เข้าใจในหลักการทำงานให้เกิดประโยชน์อย่างเหมาะสม พร้อมพัฒนาทักษะการเรียนรู้เดี่ยวกับAR VRและเทคโนโลยีทันสมัยผ่านการลงมือจริง',
    descriptionEn: 'I participated in a hands-on workshop on immersive technologies, covering both Augmented Reality (AR) and Virtual Reality (VR). I got to test real hardware and compete in mission-based challenges under the guidance of the instructors. This experience helped me understand how these systems work and how to apply them effectively, while building practical skills in AR, VR, and modern tech through direct experience',
    images: [
      'images/projects/OCB x SatitBSRU/4B70B5CC-9094-4B60-83C7-691E7103A597.jpg'
    ]
  },
  {
    slug: 'Gown Gear Festival',
    title: 'มหกรรมกาวน์-เกียร์ 2568',
    category: 'University-wide trainning',
    group: 'mainframe',
    date: 'วันที่ 18-19 ตุลาคม 2568 · ศูนย์อบรม มหาวิทยาลัยธรรมศาสตร์ รังสิต จังหวัดปทุมธานี. Thammasat University',
    description: 'เข้าร่วมอบรมเชิงปฏิบัติการ ได้รับความรู้ทั้งภาคทฤษฎีและปฏิบัติจริงผ่านเวิร์กช็อป ได้รับคำแนะนำจากทั้งอาจารย์และรุ่นพี่ในมหาวิทยาลัย ทำให้ผมได้เรียนรู้แนวทางการศึกษาต่อ ทั้งการเขียนโค้ดรวมถึงวิธีทำงานต่างๆของระบบ และทักษะที่เกี่ยวกับสาขานี้ กิจกรรมนี้ได้ทำให้ผมได้เข้าใจในสายงานนี้มากยิ่งขึ้น ได้ค้นหาเป้าหมายของตัวผมเอง และเตรียมพร้อมสำหรับการศึกษาต่อในระดับมหาวิทยาลัยอย่างแน่นอนครับ',
    descriptionEn: 'I participated in a hands-on workshop where I gained both theoretical knowledge and practical experience. With guidance from university instructors and mentors, I learned about pathways for higher education, coding, how different systems work, and key skills for the field. This experience helped me understand the career path much better, clarify my own goals, and feel well-prepared for university.',
    images: [
      'images/projects/Gown Gear TU/1.jpg',
      'images/projects/Gown Gear TU/2.jpg',
      'images/projects/Gown Gear TU/3.jpg',
      'images/projects/Gown Gear TU/4.jpg',
    ]
  },


//========================= Other skills ==========================


  /*
  {
    slug: 'The-Explace68',
    title: 'ตัวจริงเค้ายุ่งอยู่ ยังไม่ว่างมาลงงาน รอแปปนะคร้าบบบบ',
    category: 'music',
    group: 'other-skills',
    date: '',
    description: 'ตัวจริงเค้ายุ่งอยู่ ยังไม่ว่างมาลงงาน รอแปปนะคร้าบบบบ',
    descriptionEn: "The owner's a bit tied up right now and hasn't had time to put this one up. Hang tight!",
    images: [
      'images/projects/The-Explace68/1.jpg'
    ]
  },
  */
  {
    slug: 'Satit academic matter',
    title: 'เข้าร่วมการแสดงดนตรี ในงานสาธิตราชภัฎวิชาการ ปี2567',
    category: 'music',
    group: 'other-skills',
    date: '6-7 กุมภาพันธ์ 2568 · ณ โรงเรียนสาธิตมหาวิทยาลัยราชภัฎกาญจนบุรี',
    description: 'ได้รับคัดเลือกเป็นนักดนตรีตัวแทนโรงเรียน เข้าร่วมเล่นดนตรีในงานสาธิตราชภัฎวิชาการ ในตำแหน่งนักร้องและเครื่องเป่าทรัมเป็ต เพื่อสร้างความบันเทิงและบรรยากาศให้แก่ผู้เข้าร่วมงาน กับทางสาธิตมหาวิทยาลัยราชภัฎกาญจนบุรี',
    descriptionEn: "I was chosen to represent my school as a musician at the Rajabhat Demonstration Academic Fair. Performing both as a lead singer and trumpeter alongside Kanchanaburi Rajabhat University Demonstration School, I helped bring energy to the event and create an engaging atmosphere for all attendees",
    images: [
      'images/projects/Satit academic matter/1.jpg',
      'images/projects/Satit academic matter/2.jpg',
      'images/projects/Satit academic matter/3.jpg',
      'images/projects/Satit academic matter/4.jpg'
    ]
  },
  {
    slug: 'Satit Samphan Games',
    title: 'การแข่งขันบาสเกตบอลสาธิตราชภัฎสัมพันธื ครั้งที่34 "ช่ออรพิมพ์เกมส์ 2567"',
    category: 'Sports',
    group: 'other-skills',
    date: '2-4 ธันวาคม 2567 · ณ โรงเรียนสาธิตมหาวิทยาลัยราชภัฎกาญจนบุรี',
    description: 'ได้รับคัดเลือกเป็นตัวแทนนักกีฬาโรงเรียน เข้าร่วมการแข่งขันบาสเกตบอล โดยผมมีส่วนร่วมในการวางแผนและกำหนดระบบการเล่นของทีม ในตำแหน่งตัวจริง และนำทีมคว้าชัยจนได้รางวัลอันดับที่2',
    descriptionEn: "Selected as a school athlete representative for the basketball tournament, starting in the main lineup and actively contributing to team tactics and game strategies, ultimately leading the team to a runner-up finish (2nd place).",
    images: [
      'images/projects/Satit Samphan Games/1.jpg',
      'images/projects/Satit Samphan Games/2.jpg',
      'images/projects/Satit Samphan Games/3.jpg',
      'images/projects/Satit Samphan Games/4.jpg'
    ]
  },
  {
    slug: 'CHECK BALL PLAY LOUD 3x3 BASKETBALL',
    title: 'การแข่งขันบาสเกตบอล CHECK BALL-PLAYLOUD 3x3 BASKETBALL',
    category: 'Sports',
    group: 'other-skills',
    date: '5 กันยายน 2568 · ณ โรงเรียนสาธิตมหาวิทยาลัยราชภัฎบ้านสมเด็จเจ้าพระยา',
    description: 'ได้รับรางวัลรองชนะเลิศอันดับที่2และ500บาท เข้าร่วมการแข่งขันบาสเกตบอลประเภท3x3(ชาย) รุ่นอายุ17ปี โดยผมได้รับหน้าที่ในการวางแผนทีม ในตำแหน่งตัวจริง',
    descriptionEn: "Won 3rd place (2nd runner-up) and a ฿500 cash prize in the U17 Boys 3x3 Basketball Tournament as a starting player and team strategist.",
    images: [
      'images/projects/BASKETBALL 3x3 PLAYLOUD/1.jpg',
      'images/projects/BASKETBALL 3x3 PLAYLOUD/2.jpg',
      'images/projects/BASKETBALL 3x3 PLAYLOUD/4.jpg'
    ]
  },
  {
    slug: 'School Band Drummer',
    title: 'นักดนตรีของโรงเรียน',
    category: 'music',
    group: 'other-skills',
    date: '2568-2569 · ณ โรงเรียนสาธิตมหาวิทยาลัยราชภัฎบ้านสมเด็จเจ้าพระยา',
    description: 'เป็นนักดนตรีของโรงเรียน ในตำแหน่งหัวหน้าวงดนตรี เล่นกลองชุดและออกแสดงดนตรีในกิจกรรมต่างๆของโรงเรียนทั้งในและนอกสถานที่ จากการฝึกซ้อมตั้งอายุ12-18ปี จากประสบการณ์ดังกล่าวช่วยฝึกฝนให้ผมมีวินัย ความรับผิดชอบ ความอดทนและพร้อมทำงานร่วมกับคนอื่นใต้สภาวะความกดดัน อีกทั้งยังการรับฟังความคิดเห็นของคนอื่น ปรับตัวและแก้ไขปัญหาเฉพาะหน้าเมื่อต้องปฎิบัติงานจริง ผมสามารถนำทะกาะเหล่านี้ไปประยุกต์ใช้ในการศึกษาต่อในระดับมหาวิทยาลัย และมุ่งมั่นพัฒนาต่อเนื่องครับ',
    descriptionEn: "Serving as the band leader and drummer for school performances both on and off campus from age 12 to 18 has deeply shaped who I am today. Years of rigorous practice have instilled in me strong discipline, accountability, resilience, and the ability to collaborate effectively under high-pressure conditions. Furthermore, this role has taught me to actively listen to others, adapt quickly, and solve unexpected problems on the fly. I am eager to apply these core skills to my university studies and remain fully committed to continuous self-improvement.",
    images: [
      'images/projects/School Band Drummer/1.jpg',
      'images/projects/School Band Drummer/2.jpg',
      'images/projects/School Band Drummer/3.jpg',
      'images/projects/School Band Drummer/4.jpg',
      'images/projects/School Band Drummer/5.jpg',
      'images/projects/School Band Drummer/6.jpg',
      'images/projects/School Band Drummer/7.jpg',
      'images/projects/School Band Drummer/8.jpg'
    ]
  }
  /*
  {
    slug: 'sports-1',
    title: 'ตัวจริงเค้ายุ่งอยู่ ยังไม่ว่างมาลงงาน รอแปปนะคร้าบบบบ',
    category: 'Other Skills',
    group: 'other-skills',
    date: '',
    description: 'ตัวจริงเค้ายุ่งอยู่ ยังไม่ว่างมาลงงาน รอแปปนะคร้าบบบบ',
    descriptionEn: "The owner's a bit tied up right now and hasn't had time to put this one up. Hang tight!",
    images: [
      'images/projects/sports-1/1.jpg'
    ]
  },
  */
];
