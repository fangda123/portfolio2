# 💡 ตัวอย่างการใช้งาน (Examples)

## 📝 ตัวอย่างการแก้ไขข้อมูล

### 1. เปลี่ยนข้อมูลส่วนตัว

**ไฟล์**: `src/translations/personalInfo/th.js`

```javascript
const personalInfo = {
  personalInfo: {
    name: 'สมชาย ใจดี',                    // ← เปลี่ยนชื่อของคุณ
    nickname: 'ชาย',                       // ← เปลี่ยนชื่อเล่น
    title: 'Full Stack Developer',        // ← เปลี่ยนตำแหน่ง
    location: 'กรุงเทพมหานคร, ประเทศไทย',  // ← เปลี่ยนที่อยู่
    email: 'somchai@example.com',          // ← เปลี่ยนอีเมล
    phone: '0812345678',                   // ← เปลี่ยนเบอร์โทร
    linkedin: 'linkedin.com/in/somchai',   // ← เปลี่ยน LinkedIn
    website: 'www.somchai.dev',            // ← เปลี่ยนเว็บไซต์
    
    summary: `สวัสดีครับ ผม "ชาย" เป็น Full Stack Developer 
              ที่มีประสบการณ์ 5 ปี ในการพัฒนาเว็บแอปพลิเคชัน...`,
    
    keyStrengths: [
      'พัฒนา Web Application ด้วย React และ Node.js',
      'ออกแบบ Database และ API',
      'ทำงานเป็นทีมได้ดี มีความรับผิดชอบสูง',
      'เรียนรู้เทคโนโลยีใหม่ๆ ได้เร็ว'
    ],
    
    additionalInfo: [
      'พร้อมเริ่มงานได้ทันที',
      'สนใจเทคโนโลยี AI และ Cloud Computing',
      'ทำงานแบบ Remote หรือ On-site ก็ได้'
    ]
  }
};
```

### 2. เปลี่ยนทักษะ

```javascript
skills: {
  frontend: {
    title: 'การพัฒนาส่วนหน้า',
    items: [
      'React.js',        // ← เพิ่ม/ลด/แก้ไขทักษะ
      'Vue.js',
      'Next.js',
      'TypeScript',
      'Tailwind CSS'
    ]
  },
  backend: {
    title: 'การพัฒนาส่วนหลัง',
    items: [
      'Node.js',
      'Express.js',
      'Python',
      'Django',
      'FastAPI'
    ]
  },
  // เพิ่มหมวดใหม่
  mobile: {
    title: 'Mobile Development',
    items: ['React Native', 'Flutter']
  }
}
```

### 3. เพิ่มประสบการณ์ใหม่

```javascript
experience: [
  {
    company: 'บริษัท ABC จำกัด',
    position: 'Senior Developer',
    period: 'มกราคม 2024 - ปัจจุบัน',
    location: 'กรุงเทพฯ, ประเทศไทย',
    description: [
      'พัฒนาระบบ E-commerce ด้วย React และ Node.js',
      'ออกแบบ Database และ API Architecture',
      'ดูแลทีมพัฒนา 3 คน'
    ],
    achievements: [
      'เพิ่มความเร็วเว็บไซต์ขึ้น 40%',
      'ลดเวลา deployment จาก 2 ชม. เหลือ 15 นาที',
      'สร้างระบบ CI/CD ด้วย GitHub Actions'
    ]
  },
  // เพิ่มประสบการณ์อื่นๆ...
]
```

## 🎨 ตัวอย่างการเปลี่ยนสี

**ไฟล์**: `src/App.css`

### ธีมสีน้ำเงิน (Blue Theme)
```css
:root {
  --primary-color: #0066ff;      /* น้ำเงินสด */
  --secondary-color: #00ccff;    /* ฟ้าสด */
  --accent-color: #0099ff;       /* ฟ้าเข้ม */
}
```

### ธีมสีม่วง (Purple Theme)
```css
:root {
  --primary-color: #9933ff;      /* ม่วงสด */
  --secondary-color: #cc00ff;    /* ชมพูม่วง */
  --accent-color: #6600cc;       /* ม่วงเข้ม */
}
```

### ธีมสีเขียว (Green Theme)
```css
:root {
  --primary-color: #00ff88;      /* เขียวมิ้นท์ */
  --secondary-color: #00ffcc;    /* เขียวฟ้า */
  --accent-color: #00cc66;       /* เขียวเข้ม */
}
```

### ธีมสีส้ม (Orange Theme)
```css
:root {
  --primary-color: #ff6600;      /* ส้มสด */
  --secondary-color: #ff9933;    /* ส้มอ่อน */
  --accent-color: #ff3300;       /* ส้มแดง */
}
```

## 🤖 ตัวอย่างการตั้งค่า Chat API

**ไฟล์**: `src/features/chat/ChatBotAPI.js`

### ใช้ API ของคุณเอง

หาบรรทัดที่ 77-91 และแก้ไข:

```javascript
// แบบที่ 1: Hard-code ใน code
const apiToken = 'sk-your-actual-token-here';
const apiUrl = 'https://your-api-url.com/v1/chat/completions';

// แบบที่ 2: ใช้ environment variables (แนะนำ)
const apiToken = process.env.REACT_APP_CHATBOT_API_TOKEN;
const apiUrl = process.env.REACT_APP_CHATBOT_API_URL;
```

### สร้างไฟล์ `.env.local`

```env
REACT_APP_CHATBOT_API_URL=https://your-api-url.com/v1/chat/completions
REACT_APP_CHATBOT_API_TOKEN=sk-your-actual-token-here
```

### ใช้ OpenAI API

```javascript
const apiUrl = 'https://api.openai.com/v1/chat/completions';
const apiToken = 'sk-your-openai-api-key';

// เปลี่ยน model
const bodyData = {
  model: 'gpt-3.5-turbo',  // หรือ 'gpt-4'
  messages: apiMessages,
  max_tokens: 512,
  temperature: 0.7
};
```

## 🌈 ตัวอย่างการปรับแต่ง Animation

### เปลี่ยนความเร็ว Animation

**ไฟล์**: `src/components/Hero.js`

```javascript
// ช้าลง
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.5 }}  // ← เปลี่ยนจาก 0.8 เป็น 1.5
>

// เร็วขึ้น
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}  // ← เปลี่ยนเป็น 0.3
>
```

### เปลี่ยน Hover Effect

```javascript
<motion.div
  whileHover={{ 
    scale: 1.1,           // ← ขยายเมื่อ hover (1.0 = ขนาดปกติ)
    rotate: 5,            // ← หมุน 5 องศา
    boxShadow: "0 0 30px rgba(0, 255, 255, 0.8)"
  }}
>
```

## 📱 ตัวอย่างการเพิ่มส่วนใหม่

### เพิ่มส่วน Projects

**สร้างไฟล์**: `src/components/Projects.js`

```javascript
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const Projects = () => {
  const { t } = useLanguage();
  
  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'ระบบขายของออนไลน์แบบครบวงจร',
      tech: ['React', 'Node.js', 'MongoDB'],
      image: '/images/project1.jpg',
      link: 'https://project1.com'
    },
    // เพิ่มโปรเจกต์อื่นๆ...
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">03.</span>
          <span className="title-text">Projects</span>
          <div className="title-line"></div>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <img src={project.image} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
```

**เพิ่มใน**: `src/App.js`

```javascript
import Projects from './components/Projects';

// ใน return
<main>
  <Hero />
  <Skills />
  <Experience />
  <Projects />  {/* ← เพิ่มตรงนี้ */}
</main>
```

## 🎯 ตัวอย่างการใช้งานจริง

### 1. รันโปรเจกต์ครั้งแรก

```bash
# Terminal
cd /Users/js/Desktop/portfolio
npm install
npm start
```

### 2. แก้ไขข้อมูลของคุณ

```bash
# เปิดไฟล์ด้วย editor ที่คุณชอบ
code src/translations/personalInfo/th.js
# หรือ
nano src/translations/personalInfo/th.js
```

### 3. ดูผลลัพธ์

- เปิดเบราว์เซอร์: http://localhost:3000
- แก้ไขไฟล์ → บันทึก → เบราว์เซอร์รีเฟรชอัตโนมัติ

### 4. เปลี่ยนภาษา

- คลิกปุ่ม 🌐 ที่มุมบนขวา
- เลือกภาษาที่ต้องการ
- เว็บไซต์เปลี่ยนภาษาทันที

### 5. ทดสอบ Chat Bot

- คลิกปุ่ม 🤖 ที่มุมล่างขวา
- พิมพ์คำถาม เช่น "บอกเกี่ยวกับประสบการณ์"
- รอ AI ตอบ

### 6. Build และ Deploy

```bash
# Build
npm run build

# ไฟล์จะอยู่ใน build/
# นำไปอัปโหลดที่ Netlify หรือ Vercel
```

## 🔧 Troubleshooting Examples

### ปัญหา: Port 3000 ถูกใช้งานแล้ว

```bash
# แก้ไข: ใช้ port อื่น
PORT=3001 npm start
```

### ปัญหา: แก้ไขแล้วไม่เปลี่ยน

```bash
# แก้ไข: รีสตาร์ทเซิร์ฟเวอร์
# กด Ctrl+C
npm start
```

### ปัญหา: Module not found

```bash
# แก้ไข: ติดตั้งใหม่
rm -rf node_modules package-lock.json
npm install
```

### ปัญหา: Chat API ไม่ทำงาน

1. เปิด Console (F12)
2. ดู error message
3. ตรวจสอบ API URL และ Token
4. ตรวจสอบ CORS settings

## 📊 ตัวอย่าง Use Cases

### Use Case 1: Portfolio สำหรับหางาน
- เน้นประสบการณ์และทักษะ
- เพิ่มลิงก์ GitHub, LinkedIn
- ใส่โปรเจกต์ที่ภูมิใจ
- เพิ่มปุ่ม Download CV

### Use Case 2: Freelancer Portfolio
- เน้นบริการที่ให้
- แสดงราคาและแพ็กเกจ
- เพิ่ม Contact Form
- แสดง Testimonials

### Use Case 3: Personal Brand
- เน้นเรื่องราวส่วนตัว
- เพิ่ม Blog Section
- Social Media Integration
- Newsletter Signup

## 💡 Tips & Best Practices

### 1. ข้อมูลส่วนตัว
- ใช้ภาษาที่เข้าใจง่าย
- เน้นจุดเด่นของคุณ
- ใส่ข้อมูลติดต่อที่ถูกต้อง

### 2. ทักษะ
- เรียงตามความสำคัญ
- ใส่เฉพาะที่เชี่ยวชาญจริงๆ
- อัปเดตให้ทันสมัย

### 3. ประสบการณ์
- เขียนแบบ Action-Result
- ใส่ตัวเลขเพื่อแสดงผลงาน
- เน้นสิ่งที่ทำได้จริง

### 4. สี
- เลือกสีที่สื่อถึงตัวตน
- ใช้สีที่ตัดกันชัดเจน
- ทดสอบบนหน้าจอต่างๆ

### 5. Performance
- ใช้รูปขนาดเหมาะสม
- ไม่ใส่ Animation มากเกินไป
- ทดสอบความเร็วด้วย Lighthouse

---

## 🎉 สรุป

ตอนนี้คุณมีตัวอย่างครบถ้วนแล้ว:
- ✅ แก้ไขข้อมูลส่วนตัว
- ✅ เปลี่ยนสี
- ✅ ตั้งค่า Chat API
- ✅ ปรับแต่ง Animation
- ✅ เพิ่มส่วนใหม่
- ✅ แก้ปัญหาต่างๆ

**เริ่มต้นได้เลย!** 🚀

---

**Happy Coding!** 💻✨

