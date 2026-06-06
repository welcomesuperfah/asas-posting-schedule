import { useState } from 'react';

const schedule = [
  {
    day: 'วันอาทิตย์',
    icon: '🌱',
    color: '#C8956C',
    bg: '#FDF0E6',
    note: 'วันพักผ่อน คนมีเวลาดูโซเชียลมากกว่าปกติ',
    items: [
      {
        type: '📘 Facebook Post',
        time: '09:00 – 10:00',
        reason:
          'ช่วงเช้าวันหยุด คนตื่นแล้วนอนเล่นโทรศัพท์ก่อนออกไปไหน engagement สูง',
        tip: 'โพสต์ก่อน 9 โมงครึ่ง เพื่อให้ algorithm ดัน feed ทันช่วง peak',
      },
      {
        type: '👤 Caption ส่วนตัว',
        time: '10:30 – 11:30',
        reason:
          'หลัง Facebook Page โพสต์ไปแล้ว 1-2 ชม. แชร์ไป profile ส่วนตัวเพื่อดึง reach จากเพื่อน',
        tip: 'แชร์ตามหลัง Page เสมอ ไม่โพสต์พร้อมกัน',
      },
      {
        type: '📖 Story Facebook Page',
        time: '08:30 – 09:00',
        reason:
          'โพสต์ Story ก่อน Feed Post เพื่อ warm up audience ก่อนเห็นโพสต์หลัก',
        tip: 'Story อายุ 24 ชม. โพสต์เช้าได้ทั้งวัน',
      },
      {
        type: '✨ Story Facebook Profile',
        time: '09:00 – 09:30',
        reason:
          'โพสต์พร้อมกับ Feed Post หรือหลังเล็กน้อย เพื่อให้เพื่อนเห็นทั้งสองทาง',
        tip: 'Content Story ส่วนตัวควร casual กว่า Page',
      },
      {
        type: '🎵 TikTok',
        time: '19:00 – 21:00',
        reason:
          'วันอาทิตย์คืน คนผ่อนคลายที่บ้าน เล่น TikTok ก่อนนอน engagement สูงมาก',
        tip: 'Content วันอาทิตย์ควรเป็น storytelling หรือ inspiring',
      },
      {
        type: '💬 CTA',
        time: 'โพสต์ใน comment',
        reason:
          'ใส่ CTA ใน comment ของ Facebook Post ช่วง 12:00-13:00 เพื่อดึง engagement เพิ่ม',
        tip: 'CTA ใน comment ช่วยกระตุ้น reach รอบสอง',
      },
    ],
  },
  {
    day: 'วันจันทร์',
    icon: '💡',
    color: '#6B9E8A',
    bg: '#EBF5F1',
    note: 'เริ่มต้นสัปดาห์ คนเช็กข้อมูลและวางแผน',
    items: [
      {
        type: '📘 Facebook Post',
        time: '07:30 – 08:30',
        reason: 'ช่วงเดินทางไปทำงาน หรือก่อนเริ่มงาน คนเช็ก feed บนรถไฟ/รถยนต์',
        tip: 'วันจันทร์เช้า content ที่ให้ประโยชน์ชัดเจนทำผลได้ดีที่สุด',
      },
      {
        type: '👤 Caption ส่วนตัว',
        time: '12:00 – 13:00',
        reason: 'พักเที่ยง คนมีเวลาอ่านและ interact มากกว่าเช้า',
        tip: 'แชร์พร้อม caption ส่วนตัวที่ดูเป็นธรรมชาติ ไม่ใช่แค่กด share',
      },
      {
        type: '📖 Story Facebook Page',
        time: '07:00 – 07:30',
        reason:
          'โพสต์ก่อน Feed Post เพื่อให้คนเห็น Story ก่อน แล้วค่อยเจอโพสต์ใน feed',
        tip: 'Story วันจันทร์ควรสั้นและมี energy สูง',
      },
      {
        type: '✨ Story Facebook Profile',
        time: '08:00 – 09:00',
        reason: 'หลัง Feed Post ขึ้นแล้ว โพสต์ Story profile เพื่อขยาย reach',
        tip: 'เพิ่ม sticker poll หรือ question เพื่อให้คนตอบ',
      },
      {
        type: '🎵 TikTok',
        time: '12:00 – 13:00',
        reason:
          'พักเที่ยงเป็นช่วง TikTok peak วันจันทร์ คนดู short-form video แทนการอ่านข่าว',
        tip: 'Content วันจันทร์ควร punchy และให้ประโยชน์ใน 15 วิแรก',
      },
      {
        type: '💬 CTA',
        time: 'โพสต์ใน comment',
        reason: 'ใส่ CTA comment ช่วง 17:00-18:00 ตอนเลิกงาน คนมีเวลาตอบกลับ',
        tip: 'CTA วันจันทร์ควรเป็นคำถามให้คนตอบ สร้าง engagement',
      },
    ],
  },
  {
    day: 'วันอังคาร',
    icon: '🔑',
    color: '#8B7EC8',
    bg: '#F0EEF8',
    note: 'วัน engagement สูงสุดของสัปดาห์ตาม global data',
    items: [
      {
        type: '📘 Facebook Post',
        time: '08:00 – 09:00',
        reason:
          'วันอังคารเป็นวันที่ Sprout Social และ Hootsuite ระบุว่า engagement สูงสุด ช่วงเช้าดีมาก',
        tip: 'โพสต์สำคัญที่สุดของสัปดาห์ควรลงวันอังคาร',
      },
      {
        type: '👤 Caption ส่วนตัว',
        time: '12:00 – 13:00',
        reason: 'พักเที่ยงวันอังคาร คน engage สูง แชร์ตอนนี้ได้ reach ดี',
        tip: 'วันอังคารเที่ยงเป็น golden window สำหรับ personal share',
      },
      {
        type: '📖 Story Facebook Page',
        time: '07:30 – 08:00',
        reason:
          'เตรียม audience ก่อน Feed Post ขึ้น ช่วยให้โพสต์หลักได้ traction เร็วขึ้น',
        tip: 'Story วันอังคารทำได้สนุก มี interaction เช่น poll',
      },
      {
        type: '✨ Story Facebook Profile',
        time: '09:00 – 10:00',
        reason: 'หลัง Feed Post ขึ้น 1 ชม. เสริม reach ผ่าน profile',
        tip: 'Story profile วันอังคารดึง engagement ได้ดีที่สุดในรอบสัปดาห์',
      },
      {
        type: '🎵 TikTok',
        time: '19:00 – 21:00',
        reason:
          'วันอังคารคืน คนกลับบ้านแล้ว ผ่อนคลาย TikTok engagement ช่วงนี้ดีมาก',
        tip: 'วันอังคารเป็นหนึ่งในวัน TikTok top performance ตาม 2026 data',
      },
      {
        type: '💬 CTA',
        time: 'โพสต์ใน comment',
        reason: 'วางใน comment ช่วง 14:00-15:00 หลังพักเที่ยง คนยังออนไลน์อยู่',
        tip: 'CTA วันอังคารตอบรับได้ดี เพราะ audience active สูง',
      },
    ],
  },
  {
    day: 'วันพุธ',
    icon: '🏠',
    color: '#D4875C',
    bg: '#FBF0E8',
    note: 'กลางสัปดาห์ คนเริ่มคิดเรื่องส่วนตัวและวางแผน',
    items: [
      {
        type: '📘 Facebook Post',
        time: '12:00 – 14:00',
        reason:
          'วันพุธ Sprout Social ระบุว่าช่วง 12-8 PM ดีที่สุด โดยเฉพาะช่วงพักเที่ยง',
        tip: 'Content วันพุธที่ให้ความรู้ทำผลได้ดีกว่า entertainment',
      },
      {
        type: '👤 Caption ส่วนตัว',
        time: '13:00 – 14:00',
        reason: 'หลังโพสต์ Page ไปแล้ว 1 ชม. แชร์ต่อขณะคนยังอยู่ใน lunch break',
        tip: 'Caption ส่วนตัววันพุธควรมี context ส่วนตัวเพิ่มเติม',
      },
      {
        type: '📖 Story Facebook Page',
        time: '11:30 – 12:00',
        reason: 'โพสต์ก่อน Feed Post เพื่อ warm up ก่อนช่วงพักเที่ยง',
        tip: 'Story ช่วงก่อนเที่ยงดักคนที่กำลังจะหยุดพัก',
      },
      {
        type: '✨ Story Facebook Profile',
        time: '12:30 – 13:00',
        reason:
          'ช่วง lunch peak แชร์ Story ส่วนตัวดึง reach จาก network ส่วนตัว',
        tip: 'วันพุธ Story profile ทำได้ casual มากขึ้น',
      },
      {
        type: '🎵 TikTok',
        time: '13:00 – 15:00',
        reason:
          'วันพุธช่วงบ่าย Sprout Social ระบุว่าเป็น window ที่กว้างที่สุดของสัปดาห์',
        tip: 'Post บนเนื้อหา educational ช่วงบ่ายวันพุธทำผลดีมาก',
      },
      {
        type: '💬 CTA',
        time: 'โพสต์ใน comment',
        reason:
          'วาง CTA ช่วง 16:00-17:00 ก่อนเลิกงาน คนเริ่มผ่อนคลายและตอบสนองได้',
        tip: 'CTA วันพุธตอบบ่ายได้ผลดี คนมีเวลาคิดมากขึ้น',
      },
    ],
  },
  {
    day: 'วันพฤหัสบดี',
    icon: '📊',
    color: '#5C8FD4',
    bg: '#EAF1FB',
    note: 'ใกล้สุดสัปดาห์ คนเริ่มวางแผนวันหยุด',
    items: [
      {
        type: '📘 Facebook Post',
        time: '08:00 – 09:00',
        reason:
          'Hootsuite ระบุ 7 AM Thursday เป็น high engagement Mondays/Thursdays afternoon ก็ดี',
        tip: 'วันพฤหัสเช้าดีกว่าบ่าย เพราะคนยังมีสมาธิอยู่',
      },
      {
        type: '👤 Caption ส่วนตัว',
        time: '12:00 – 13:00',
        reason: 'พักเที่ยงยังคง peak อยู่ทุกวันในสัปดาห์',
        tip: 'Caption วันพฤหัสลองใส่ personal insight หรือ behind the scene',
      },
      {
        type: '📖 Story Facebook Page',
        time: '07:30 – 08:00',
        reason:
          'Story ก่อน Feed Post เช้าวันพฤหัส เพื่อดึงความสนใจก่อนคนเริ่มงาน',
        tip: 'Story วันพฤหัสทำ teaser สำหรับ content weekend ได้ดี',
      },
      {
        type: '✨ Story Facebook Profile',
        time: '08:30 – 09:30',
        reason: 'เสริม reach จาก profile หลัง Page post ขึ้นแล้ว',
        tip: 'เพิ่ม link หรือ swipe up ถ้าต้องการ drive traffic',
      },
      {
        type: '🎵 TikTok',
        time: '13:00 – 17:00',
        reason:
          'Sprout Social ระบุ Thursday 1-5 PM เป็น peak สำหรับ TikTok คนเริ่ม relax ก่อนหยุด',
        tip: 'วันพฤหัสบ่าย content ที่ entertaining ได้ผลดีกว่า purely educational',
      },
      {
        type: '💬 CTA',
        time: 'โพสต์ใน comment',
        reason: 'วาง CTA ช่วง 17:00-19:00 คนเลิกงานและมีเวลาติดต่อกลับ',
        tip: 'วันพฤหัสเย็นคนเริ่ม plan วันหยุด response rate ดี',
      },
    ],
  },
  {
    day: 'วันศุกร์',
    icon: '🌿',
    color: '#A8C86E',
    bg: '#F2F8E8',
    note: 'ก่อนหยุด คนมีอารมณ์ดี มักตัดสินใจได้ง่ายกว่า',
    items: [
      {
        type: '📘 Facebook Post',
        time: '15:00 – 17:00',
        reason:
          'วันศุกร์บ่าย Sprout Social ระบุ 3-5 PM เป็น peak คนเริ่ม wind down ก่อนหยุด',
        tip: 'Content วันศุกร์ควร uplifting หรือ inspiring เพื่อสอดรับอารมณ์ดีของคน',
      },
      {
        type: '👤 Caption ส่วนตัว',
        time: '17:00 – 18:00',
        reason:
          'เวลาเลิกงาน คนเช็ก social ก่อนกลับบ้าน engagement ดีมากวันศุกร์',
        tip: 'Caption ส่วนตัววันศุกร์ลองเพิ่ม TGIF energy เข้าไปได้',
      },
      {
        type: '📖 Story Facebook Page',
        time: '14:30 – 15:00',
        reason:
          'Warm up audience ก่อน Feed Post บ่าย คนเริ่มผ่อนคลายและเล่นโซเชียลมากขึ้น',
        tip: 'Story วันศุกร์บ่ายได้ impression สูงกว่าเช้า',
      },
      {
        type: '✨ Story Facebook Profile',
        time: '16:00 – 17:00',
        reason: 'ก่อนเลิกงาน เป็นช่วงที่ audience active สูงสุดของวันศุกร์',
        tip: 'Story profile วันศุกร์ทำแบบ personal มากได้ เพื่อน engage ดี',
      },
      {
        type: '🎵 TikTok',
        time: '15:00 – 17:00',
        reason:
          'Sprout Social ระบุ Friday 3-5 PM เป็น final peak ก่อนคนเข้าสู่โหมดวันหยุด',
        tip: 'TikTok วันศุกร์บ่ายทำ content สนุกหรือ relatable ได้ดีมาก',
      },
      {
        type: '💬 CTA',
        time: 'โพสต์ใน comment',
        reason:
          'วาง CTA ช่วง 18:00-20:00 คนกลับบ้านแล้ว มีเวลาพิจารณาและติดต่อ',
        tip: 'วันศุกร์คืนเป็นช่วงที่คนตัดสินใจทักหา agent บ่อยมาก',
      },
    ],
  },
  {
    day: 'วันเสาร์',
    icon: '🏡',
    color: '#E8A87C',
    bg: '#FDF3EB',
    note: 'วันหยุด real estate content ได้ผลดีที่สุด',
    items: [
      {
        type: '📘 Facebook Post',
        time: '10:00 – 12:00',
        reason:
          'วันเสาร์เช้า-สาย คนตื่นช้า มีเวลาอ่านโพสต์ยาวๆ Real estate content วันเสาร์ได้ผลดีมาก',
        tip: 'โพสต์ services หรือ listing วันเสาร์ เพราะคนมีเวลาคิดและตัดสินใจ',
      },
      {
        type: '👤 Caption ส่วนตัว',
        time: '11:00 – 12:00',
        reason:
          'วันเสาร์สาย คนกำลัง brunch หรือพักผ่อน engage กับ personal post ได้ดี',
        tip: 'Caption วันเสาร์ทำได้ casual และ warm มากที่สุด',
      },
      {
        type: '📖 Story Facebook Page',
        time: '09:30 – 10:00',
        reason: 'Story ก่อน Feed วันเสาร์เช้า ดักคนที่ตื่นมาเช็กโทรศัพท์',
        tip: 'Story วันเสาร์เช้าแข่งขันน้อยกว่าวันธรรมดา ได้ impression ดี',
      },
      {
        type: '✨ Story Facebook Profile',
        time: '10:30 – 11:30',
        reason: 'วันเสาร์สาย เพื่อนออนไลน์เยอะ Story profile ได้ view สูง',
        tip: 'ใส่ behind the scene วันหยุดลงใน Story profile ได้เลย ดูเป็นธรรมชาติ',
      },
      {
        type: '🎵 TikTok',
        time: '10:00 – 12:00',
        reason:
          'Real estate TikTok วันเสาร์เช้า-สาย คนมีเวลา browse หาบ้าน/คอนโด engagement สูงมาก',
        tip: 'Social Champ ระบุ Saturday 10 AM-12 PM ดีที่สุดสำหรับ real estate TikTok',
      },
      {
        type: '💬 CTA',
        time: 'โพสต์ใน comment',
        reason:
          'วาง CTA ช่วง 13:00-15:00 หลังพักกลางวัน คนมีเวลาทักกลับและปรึกษา',
        tip: 'วันเสาร์บ่ายเป็นช่วงที่ conversion สูงที่สุดสำหรับ real estate',
      },
    ],
  },
];

export default function App() {
  const [view, setView] = useState('daily');
  const [activeDay, setActiveDay] = useState(0);

  const current = schedule[activeDay];

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(160deg, #1A2A1A 0%, #2D3D2A 40%, #1E2E1E 100%)',
        fontFamily: "'Georgia', serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '28px 20px 24px',
          textAlign: 'center',
          borderBottom: '1px solid rgba(168,200,110,0.2)',
        }}
      >
        <div
          style={{
            fontSize: '10px',
            letterSpacing: '4px',
            color: '#A8C86E',
            marginBottom: '8px',
          }}
        >
          ASAS HOME SOLUTIONS
        </div>
        <div
          style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#F5F0E8',
            marginBottom: '6px',
          }}
        >
          ⏰ Best Time to Post
        </div>
        <div
          style={{ fontSize: '12px', color: '#8BAA70', letterSpacing: '1px' }}
        >
          ตารางเวลาโพสต์ที่เหมาะสม • ปรับแต่งสำหรับกลุ่มเป้าหมายอสังหาไทย
        </div>
        <div
          style={{
            marginTop: '12px',
            fontSize: '10px',
            color: '#6A8A55',
            fontStyle: 'italic',
          }}
        >
          อ้างอิงจาก Sprout Social, Hootsuite, Buffer 2026 + พฤติกรรมผู้ใช้ในไทย
        </div>
      </div>

      {/* View Toggle */}
      <div
        style={{
          padding: '16px 20px 0',
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
        }}
      >
        {[
          ['daily', 'รายวัน'],
          ['weekly', 'สรุปรายสัปดาห์'],
        ].map(([v, label]) => (
          <button
            key={v}
            onClick={() => setView(v)}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: '1.5px solid',
              borderColor: view === v ? '#A8C86E' : 'rgba(168,200,110,0.3)',
              background: view === v ? '#A8C86E' : 'transparent',
              color: view === v ? '#1A2A1A' : '#A8C86E',
              fontSize: '12px',
              fontWeight: view === v ? '700' : '400',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {view === 'daily' && (
        <>
          {/* Day Tabs */}
          <div style={{ padding: '16px 16px 0', overflowX: 'auto' }}>
            <div
              style={{ display: 'flex', gap: '8px', minWidth: 'max-content' }}
            >
              {schedule.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setActiveDay(i)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '12px',
                    border: '1.5px solid',
                    borderColor:
                      activeDay === i ? d.color : 'rgba(255,255,255,0.1)',
                    background:
                      activeDay === i
                        ? d.color + '25'
                        : 'rgba(255,255,255,0.04)',
                    color: activeDay === i ? d.color : '#8BAA70',
                    fontSize: '11px',
                    fontWeight: activeDay === i ? '700' : '400',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    minWidth: '76px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '16px', marginBottom: '2px' }}>
                    {d.icon}
                  </div>
                  <div>{d.day.replace('วัน', '')}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Day Content */}
          <div style={{ padding: '16px' }}>
            <div
              style={{
                background: `${current.color}18`,
                borderRadius: '14px',
                padding: '14px 16px',
                border: `1px solid ${current.color}35`,
                marginBottom: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <span style={{ fontSize: '24px' }}>{current.icon}</span>
              <div>
                <div
                  style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    color: '#F5F0E8',
                  }}
                >
                  {current.day}
                </div>
                <div
                  style={{
                    fontSize: '11px',
                    color: current.color,
                    marginTop: '2px',
                  }}
                >
                  {current.note}
                </div>
              </div>
            </div>

            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              {current.items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    borderRadius: '14px',
                    padding: '16px',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '8px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#F5F0E8',
                      }}
                    >
                      {item.type}
                    </div>
                    <div
                      style={{
                        fontSize: '12px',
                        fontWeight: '700',
                        color: current.color,
                        background: `${current.color}20`,
                        padding: '3px 10px',
                        borderRadius: '20px',
                        whiteSpace: 'nowrap',
                        marginLeft: '8px',
                      }}
                    >
                      🕐 {item.time}
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: '#A8B898',
                      lineHeight: '1.6',
                      marginBottom: '6px',
                    }}
                  >
                    {item.reason}
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      color: '#A8C86E',
                      background: 'rgba(168,200,110,0.08)',
                      padding: '6px 10px',
                      borderRadius: '8px',
                      borderLeft: '2px solid #A8C86E',
                    }}
                  >
                    💡 {item.tip}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {view === 'weekly' && (
        <div style={{ padding: '16px' }}>
          {/* Summary Table */}
          <div
            style={{
              background: 'rgba(255,255,255,0.04)',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.08)',
              marginBottom: '16px',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '90px 1fr 1fr',
                background: 'rgba(168,200,110,0.15)',
                padding: '10px 14px',
                gap: '8px',
              }}
            >
              <div
                style={{
                  fontSize: '10px',
                  color: '#A8C86E',
                  letterSpacing: '1px',
                }}
              >
                วัน
              </div>
              <div
                style={{
                  fontSize: '10px',
                  color: '#A8C86E',
                  letterSpacing: '1px',
                }}
              >
                FB Post + Stories
              </div>
              <div
                style={{
                  fontSize: '10px',
                  color: '#A8C86E',
                  letterSpacing: '1px',
                }}
              >
                TikTok
              </div>
            </div>
            {schedule.map((d, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '90px 1fr 1fr',
                  padding: '12px 14px',
                  gap: '8px',
                  borderTop: '1px solid rgba(255,255,255,0.05)',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <span>{d.icon}</span>
                  <span
                    style={{
                      fontSize: '11px',
                      color: d.color,
                      fontWeight: '600',
                    }}
                  >
                    {d.day.replace('วัน', '')}
                  </span>
                </div>
                <div style={{ fontSize: '11px', color: '#C8D8B8' }}>
                  {d.items.find((x) => x.type.includes('Facebook Post'))?.time}
                </div>
                <div style={{ fontSize: '11px', color: '#C8D8B8' }}>
                  {d.items.find((x) => x.type.includes('TikTok'))?.time}
                </div>
              </div>
            ))}
          </div>

          {/* Key Insights */}
          <div
            style={{
              fontSize: '11px',
              letterSpacing: '2px',
              color: '#6A8A55',
              marginBottom: '12px',
              textTransform: 'uppercase',
            }}
          >
            Key Insights
          </div>
          {[
            {
              icon: '🏆',
              title: 'วันที่ดีที่สุด',
              body: 'อังคาร–พฤหัส engagement สูงสุดทั้ง Facebook และ TikTok',
            },
            {
              icon: '⏰',
              title: 'เวลา Golden Hour',
              body: '07:30–09:00 (เช้า) และ 12:00–13:00 (เที่ยง) สำหรับ Facebook',
            },
            {
              icon: '🏘️',
              title: 'Real Estate Special',
              body: 'วันเสาร์ 10:00–12:00 เป็น peak สูงสุดสำหรับ property content โดยเฉพาะ',
            },
            {
              icon: '🎵',
              title: 'TikTok Peak',
              body: 'บ่ายถึงค่ำ (13:00–21:00) ทำผลได้ดีกว่าเช้า โดยเฉพาะวันอังคาร–พฤหัส',
            },
            {
              icon: '📖',
              title: 'Story ก่อนเสมอ',
              body: 'โพสต์ Story ก่อน Feed Post 30–60 นาที เพื่อ warm up audience',
            },
            {
              icon: '💬',
              title: 'CTA ใน Comment',
              body: 'วาง CTA ใน comment หลังโพสต์ขึ้น 2–4 ชม. ช่วย re-engage algorithm',
            },
          ].map((ins, i) => (
            <div
              key={i}
              style={{
                background: 'rgba(255,255,255,0.04)',
                borderRadius: '12px',
                padding: '14px',
                border: '1px solid rgba(255,255,255,0.07)',
                marginBottom: '8px',
                display: 'flex',
                gap: '10px',
                alignItems: 'flex-start',
              }}
            >
              <span style={{ fontSize: '20px' }}>{ins.icon}</span>
              <div>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: '700',
                    color: '#F5F0E8',
                    marginBottom: '4px',
                  }}
                >
                  {ins.title}
                </div>
                <div
                  style={{
                    fontSize: '12px',
                    color: '#8BAA70',
                    lineHeight: '1.6',
                  }}
                >
                  {ins.body}
                </div>
              </div>
            </div>
          ))}

          {/* Reminder */}
          <div
            style={{
              background: 'rgba(168,200,110,0.08)',
              borderRadius: '12px',
              padding: '14px',
              border: '1px solid rgba(168,200,110,0.2)',
              marginTop: '4px',
            }}
          >
            <div
              style={{
                fontSize: '12px',
                color: '#A8C86E',
                fontWeight: '600',
                marginBottom: '6px',
              }}
            >
              ⚠️ สำคัญ: เวลาเป็นแค่จุดเริ่มต้น
            </div>
            <div
              style={{ fontSize: '11px', color: '#7A9A60', lineHeight: '1.7' }}
            >
              เวลาที่ดีที่สุดจริงๆ ขึ้นอยู่กับ audience ของคุณเอง แนะนำให้ใช้
              Facebook Page Insights ดู "When your fans are online" หลังโพสต์ไป
              3–4 สัปดาห์ แล้วปรับตามข้อมูลจริงค่ะ
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
