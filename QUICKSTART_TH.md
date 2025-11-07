# 🚀 เริ่มต้นใช้งานด่วน (Quick Start)

## 📦 ขั้นตอนที่ 1: ติดตั้ง

```bash
# เข้าไปในโฟลเดอร์โปรเจกต์
cd /Users/js/Desktop/portfolio

# ติดตั้ง dependencies
npm install
```

## ▶️ ขั้นตอนที่ 2: รันโปรเจกต์

### วิธีที่ 1: ใช้ npm
```bash
npm start
```

### วิธีที่ 2: ใช้ script (macOS/Linux)
```bash
./start.sh
```

### วิธีที่ 3: ใช้ script (Windows)
```bash
npm start
```

เว็บไซต์จะเปิดที่: **http://localhost:3000**

## 🎨 ขั้นตอนที่ 3: ปรับแต่งข้อมูลของคุณ

### แก้ไขข้อมูลส่วนตัว

เปิดไฟล์: `src/translations/personalInfo/th.js` (สำหรับภาษาไทย)

```javascript
const personalInfo = {
  personalInfo: {
    name: 'ชื่อของคุณ',              // เปลี่ยนชื่อ
    nickname: 'ชื่อเล่น',            // เปลี่ยนชื่อเล่น
    title: 'ตำแหน่งงาน',            // เปลี่ยนตำแหน่ง
    location: 'สถานที่',            // เปลี่ยนที่อยู่
    email: 'email@example.com',     // เปลี่ยนอีเมล
    phone: '0812345678',            // เปลี่ยนเบอร์โทร
    linkedin: 'linkedin.com/in/yourname',
    website: 'www.yourwebsite.com',
    summary: 'เกี่ยวกับคุณ...',     // เปลี่ยนคำอธิบาย
    // ... ข้อมูลอื่นๆ
  }
};
```

### แก้ไขทักษะ

ในไฟล์เดียวกัน:

```javascript
skills: {
  frontend: {
    title: 'การพัฒนาส่วนหน้า',
    items: ['React.js', 'Vue.js', 'Angular'] // เปลี่ยนทักษะ
  },
  backend: {
    title: 'การพัฒนาส่วนหลัง',
    items: ['Node.js', 'Python', 'Java']     // เปลี่ยนทักษะ
  },
  // ... หมวดอื่นๆ
}
```

### แก้ไขประสบการณ์

```javascript
experience: [
  {
    company: 'ชื่อบริษัท',
    position: 'ตำแหน่ง',
    period: 'มกราคม 2023 - ปัจจุบัน',
    location: 'กรุงเทพฯ',
    description: [
      'งานที่ทำ 1',
      'งานที่ทำ 2'
    ],
    achievements: [
      'ผลงาน 1',
      'ผลงาน 2'
    ]
  }
]
```

## 🌈 ขั้นตอนที่ 4: เปลี่ยนสี (ถ้าต้องการ)

เปิดไฟล์: `src/App.css`

หาส่วน `:root` และเปลี่ยนสี:

```css
:root {
  --primary-color: #00ffff;      /* สีฟ้า - เปลี่ยนได้ */
  --secondary-color: #ff00ff;    /* สีชมพู - เปลี่ยนได้ */
  --accent-color: #00ff88;       /* สีเขียว - เปลี่ยนได้ */
}
```

**ตัวอย่างสีที่แนะนำ:**
- สีน้ำเงิน: `#0066ff`
- สีม่วง: `#9933ff`
- สีส้ม: `#ff6600`
- สีแดง: `#ff0055`

## 🤖 ขั้นตอนที่ 5: ตั้งค่า Chat API (ถ้าต้องการ)

เปิดไฟล์: `src/features/chat/ChatBotAPI.js`

หาบรรทัดที่ 77-91 และแก้ไข:

```javascript
// เปลี่ยน API URL และ Token ของคุณ
const apiToken = 'your-api-token-here';
const apiUrl = 'https://your-api-url.com/chat/completions';
```

**หมายเหตุ:** ถ้าไม่เปลี่ยน จะใช้ค่าเริ่มต้นที่มีอยู่

## 🌍 ขั้นตอนที่ 6: แก้ไขภาษาอื่นๆ (ถ้าต้องการ)

แก้ไขไฟล์ในโฟลเดอร์ `src/translations/personalInfo/`:

- `en.js` - ภาษาอังกฤษ
- `zh.js` - ภาษาจีน
- `ar.js` - ภาษาอาหรับ
- `ru.js` - ภาษารัสเซีย

**คัดลอกโครงสร้างจาก `th.js` แล้วแปลเป็นภาษานั้นๆ**

## 🏗️ ขั้นตอนที่ 7: Build สำหรับ Production

เมื่อพร้อมแล้ว:

```bash
npm run build
```

ไฟล์จะถูกสร้างในโฟลเดอร์ `build/`

## 🚀 ขั้นตอนที่ 8: Deploy

### Deploy ไป Netlify (แนะนำ - ฟรี!)

1. สมัคร Netlify: https://www.netlify.com
2. เชื่อมต่อ GitHub repository
3. ตั้งค่า:
   - Build command: `npm run build`
   - Publish directory: `build`
4. กด Deploy!

### Deploy ไป Vercel (ฟรี!)

1. สมัคร Vercel: https://vercel.com
2. Import project จาก GitHub
3. กด Deploy!

### Deploy ไป GitHub Pages (ฟรี!)

```bash
# ติดตั้ง gh-pages
npm install gh-pages --save-dev

# เพิ่มใน package.json
"homepage": "https://yourusername.github.io/portfolio"

# Deploy
npm run deploy
```

## ✅ Checklist ก่อน Deploy

- [ ] แก้ไขข้อมูลส่วนตัวแล้ว
- [ ] เปลี่ยนรูปภาพ (ถ้ามี)
- [ ] ทดสอบทุกฟีเจอร์
- [ ] ทดสอบบนมือถือ
- [ ] ทดสอบทุกภาษา
- [ ] ทดสอบ Chat Bot
- [ ] ลบข้อมูลตัวอย่างออก

## 🎯 ฟีเจอร์ที่ใช้ได้ทันที

✅ **หน้าแรก (Hero)** - แสดงข้อมูลส่วนตัว
✅ **ทักษะ (Skills)** - แสดงทักษะทั้งหมด
✅ **ประสบการณ์ (Experience)** - Timeline ประสบการณ์
✅ **Chat Bot** - แชทบอทอัจฉริยะ
✅ **เปลี่ยนภาษา** - 5 ภาษา
✅ **Responsive** - ใช้งานได้ทุกอุปกรณ์
✅ **Animation** - แอนิเมชันสวยงาม

## 🆘 แก้ปัญหา

### ติดตั้งไม่ได้
```bash
# ลบและติดตั้งใหม่
rm -rf node_modules package-lock.json
npm install
```

### Port ถูกใช้งานแล้ว
```bash
# ใช้ port อื่น
PORT=3001 npm start
```

### แก้ไขแล้วไม่เปลี่ยน
```bash
# รีสตาร์ทเซิร์ฟเวอร์
# กด Ctrl+C แล้ว npm start ใหม่
```

## 📱 ทดสอบบนมือถือ

1. รันโปรเจกต์: `npm start`
2. หา IP ของคอมพิวเตอร์: `ipconfig` (Windows) หรือ `ifconfig` (Mac/Linux)
3. เปิดบนมือถือ: `http://YOUR_IP:3000`

## 💡 Tips

1. **ดูตัวอย่าง**: ดูโค้ดในไฟล์ตัวอย่างก่อนแก้ไข
2. **บันทึกบ่อยๆ**: กด Ctrl+S หรือ Cmd+S บ่อยๆ
3. **ทดสอบบ่อยๆ**: ดูผลลัพธ์ทันทีในเบราว์เซอร์
4. **เปิด Console**: กด F12 เพื่อดู error (ถ้ามี)

## 🎉 เสร็จแล้ว!

ตอนนี้คุณมี Portfolio สวยงามแนวอนาคตแล้ว!

**ขั้นตอนต่อไป:**
1. ปรับแต่งให้เป็นของคุณ
2. เพิ่มโปรเจกต์ของคุณ
3. Deploy ขึ้นเว็บ
4. แชร์ให้เพื่อนดู!

---

**ต้องการความช่วยเหลือ?**
- อ่าน README.md
- อ่าน SETUP.md
- อ่าน FEATURES_TH.md
- ดูโค้ดใน components/

**Happy Coding! 🚀**

