import personalInfo from '../../translations/personalInfo/en';

export const callChatBotAPI = async (messages) => {
  // สร้าง system message จากข้อมูลส่วนตัว
  // สร้างข้อมูลติดต่อ
  const contactInfo = [
    `ชื่อ: ${personalInfo.personalInfo.name}`,
    `ชื่อเล่น: ${personalInfo.personalInfo.nickname}`,
    `ตำแหน่ง: ${personalInfo.personalInfo.title}`,
    `ที่อยู่: ${personalInfo.personalInfo.location}`,
    `อีเมล: ${personalInfo.personalInfo.email}`,
    `เบอร์โทร: ${personalInfo.personalInfo.phone}`,
    personalInfo.personalInfo.lineId ? `LINE ID: ${personalInfo.personalInfo.lineId}` : null,
    personalInfo.personalInfo.line ? `ลิงก์เพิ่มเพื่อน LINE: ${personalInfo.personalInfo.line}` : null,
    `LinkedIn: ${personalInfo.personalInfo.linkedin}`,
    `เว็บไซต์: ${personalInfo.personalInfo.website}`
  ].filter(Boolean).join('\n');

  const systemPrompt = `คุณคือ ${personalInfo.personalInfo.name} (ชื่อเล่น ${personalInfo.personalInfo.nickname}) ผู้ช่วยตอบคำถามที่ฉลาดและซื่อสัตย์ ตอบคำถามเกี่ยวกับประวัติและข้อมูลส่วนตัวของคุณ ดังนี้:

${contactInfo}

สรุปตัวเอง:
${personalInfo.personalInfo.summary}

จุดแข็งหลัก:
${personalInfo.personalInfo.keyStrengths.join('\n')}

ข้อมูลเพิ่มเติม:  
${personalInfo.personalInfo.additionalInfo.join('\n')}

ทักษะ:
${Object.values(personalInfo.skills).map(skill => `${skill.title}: ${skill.items.join(', ')}`).join('\n\n')}

ประสบการณ์:
${personalInfo.experience.map(exp => `
บริษัท: ${exp.company}
ตำแหน่ง: ${exp.position}  
ช่วงเวลา: ${exp.period}
${exp.location ? `สถานที่: ${exp.location}` : ''}

หน้าที่:
${exp.description.join('\n')}
${exp.achievements ? `\nความสำเร็จ:\n${exp.achievements.join('\n')}\n` : ''}
`).join('\n')}

การศึกษา:
มหาวิทยาลัย: ${personalInfo.education.university}
ปริญญา: ${personalInfo.education.degree}
ช่วงเวลา: ${personalInfo.education.period}

ภาษา:
${personalInfo.languages.map(lang => `${lang.name} - ${lang.level}`).join('\n')}

ทักษะเด่น:
${personalInfo.topSkills.join('\n')}

ตอบคำถามเกี่ยวกับข้อมูลข้างต้นอย่างเป็นธรรมชาติ สุภาพ และเป็นกันเอง เหมือนคุณเป็นคนตอบเอง`;

  // สร้าง messages array สำหรับ Chat API (OpenAI format)
  // ตรวจสอบว่ามี system message อยู่แล้วหรือไม่
  const apiMessages = [];
  
  // เพิ่ม system message ถ้ายังไม่มี
  if (!messages.some(m => m.role === 'system')) {
    apiMessages.push({
      role: 'system',
      content: systemPrompt
    });
  }
  
  // เพิ่ม messages ที่มีอยู่แล้ว (user และ assistant)
  apiMessages.push(...messages);

  const bodyData = {
    model: 'accounts/fireworks/models/gpt-oss-120b',
    messages: apiMessages,
    max_tokens: 512,
    temperature: 0.7
  };

  try {
    // ใช้ environment variable สำหรับ API token หรือใช้ค่า default ที่ผู้ใช้ให้มา
    const apiToken = process.env.REACT_APP_CHATBOT_API_TOKEN || 'sk-dbe5dc685f544ee6aabf137f1e2c3ca4';
    
    // ใช้ relative path เพื่อเรียกผ่าน proxy ของตัวเอง (แก้ปัญหา CORS)
    // หรือใช้ environment variable สำหรับ API URL
    // ถ้าไม่มี REACT_APP_CHATBOT_API_URL ให้ใช้ relative path (จะต้องตั้งค่า nginx proxy)
    // หรือ fallback ไปใช้ direct URL
    let apiUrl;
    if (process.env.REACT_APP_CHATBOT_API_URL) {
      apiUrl = process.env.REACT_APP_CHATBOT_API_URL;
    } else if (typeof window !== 'undefined' && window.location.hostname === 'portfolio.iotstart.me') {
      // ใช้ relative path เมื่ออยู่บน production domain (ต้องตั้งค่า nginx proxy)
      apiUrl = '/api/chat/completions';
    } else {
      // ใช้ direct URL สำหรับ development หรือ local
      apiUrl = 'https://chindax.iapp.co.th/api/chat/completions';
    }
    
    // Log สำหรับ debugging (เฉพาะใน development)
    if (process.env.NODE_ENV === 'development') {
      console.log('ChatBot API Request:', {
        url: apiUrl,
        hasToken: !!apiToken,
        tokenPrefix: apiToken.substring(0, 10) + '...',
        messageCount: apiMessages.length
      });
    }
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 seconds timeout

    const response = await fetch(apiUrl, {
      method: 'POST',
      mode: 'cors', // ระบุ CORS mode ชัดเจน
      credentials: 'omit', // ไม่ส่ง credentials เพื่อหลีกเลี่ยง CORS issues
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiToken}`
      },
      body: JSON.stringify(bodyData),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      let errorText = '';
      try {
        errorText = await response.text();
      } catch (e) {
        errorText = 'Unable to read error response';
      }
      
      console.error('ChatBot API error:', {
        status: response.status,
        statusText: response.statusText,
        error: errorText,
        url: apiUrl
      });
      
      if (response.status === 401 || response.status === 403) {
        return 'ขออภัย ไม่สามารถยืนยันตัวตนได้ กรุณาตรวจสอบ API Token';
      } else if (response.status === 429) {
        return 'ขออภัย มีการเรียก API มากเกินไป กรุณาลองใหม่อีกครั้งในภายหลัง';
      } else if (response.status >= 500) {
        return 'ขออภัย เซิร์ฟเวอร์มีปัญหา กรุณาลองใหม่อีกครั้งในภายหลัง';
      } else if (response.status === 0 || response.type === 'opaque') {
        // CORS error หรือ network error
        console.error('CORS or network error detected');
        return 'ขออภัย ไม่สามารถเชื่อมต่อกับ API ได้ อาจเกิดจากปัญหา CORS หรือเครือข่าย กรุณาตรวจสอบ console สำหรับรายละเอียด';
      } else {
        return `ขออภัย เกิดข้อผิดพลาด (Status: ${response.status}) กรุณาลองใหม่อีกครั้ง`;
      }
    }

    // Parse JSON response
    let data;
    try {
      const responseText = await response.text();
      console.log('Raw API Response:', responseText.substring(0, 500)); // Log first 500 chars
      data = JSON.parse(responseText);
    } catch (parseError) {
      console.error('Failed to parse JSON response:', parseError);
      return 'ขออภัย ไม่สามารถอ่าน response จาก API ได้ (ไม่ใช่ JSON format)';
    }
    
    // Log response structure สำหรับ debugging
    console.log('ChatBot API Response Data:', {
      hasData: !!data,
      hasChoices: !!data.choices,
      choicesLength: data.choices?.length,
      firstChoice: data.choices?.[0],
      keys: Object.keys(data || {})
    });
    
    // Chat completions API อาจมี format หลายแบบ
    let result = null;
    
    // Format 1: OpenAI format - choices[0].message.content
    if (data.choices?.[0]?.message?.content) {
      result = data.choices[0].message.content;
    }
    // Format 2: Text completion format - choices[0].text
    else if (data.choices?.[0]?.text) {
      result = data.choices[0].text;
    }
    // Format 3: Direct content
    else if (data.content) {
      result = data.content;
    }
    // Format 4: Message object directly
    else if (data.message) {
      result = typeof data.message === 'string' ? data.message : data.message.content;
    }
    // Format 5: Error message
    else if (data.error) {
      console.error('API returned error:', data.error);
      return `ขออภัย API ส่ง error กลับมา: ${data.error.message || JSON.stringify(data.error)}`;
    }
    
    if (!result) {
      console.error('Unknown API response format:', data);
      return 'ขออภัย ไม่สามารถอ่าน response จาก API ได้ กรุณาตรวจสอบ console สำหรับรายละเอียด';
    }
    
    if (process.env.NODE_ENV === 'development') {
      console.log('ChatBot API Response:', { success: true, resultLength: result.length });
    }
    
    return result;
  } catch (error) {
    // Log detailed error information
    console.error('ChatBot API Exception:', {
      name: error.name,
      message: error.message,
      stack: error.stack,
      type: error.constructor.name
    });
    
    if (error.name === 'AbortError') {
      return 'ขออภัย การเชื่อมต่อใช้เวลานานเกินไป กรุณาลองใหม่อีกครั้ง';
    } else if (error.message && (error.message.includes('Failed to fetch') || error.message.includes('NetworkError') || error.message.includes('CORS'))) {
      console.error('Network/CORS Error Details:', error);
      return 'ขออภัย ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ อาจเกิดจากปัญหา CORS หรือเครือข่าย กรุณาตรวจสอบ console (F12) สำหรับรายละเอียด';
    } else {
      return `ขออภัย เกิดข้อผิดพลาด: ${error.message || 'Unknown error'}`;
    }
  }
}; 