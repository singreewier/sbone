import React, { useEffect, useState } from 'react';
import { Home, Search, Bell, UserRound, ChevronDown, ChevronRight, Gift, Copy, Gamepad2, BookOpen, Trophy, House, Megaphone, CalendarDays, X, CheckCircle2, Coins, Menu, Settings, LogOut, Send, Sparkles } from 'lucide-react';

const initialTasks = [
  {id:1,icon:'🧑‍🤝‍🧑',title:'จิตอาสาทำเวรประจำวันห้อง 411 lab boy lab girl 2/69',detail:'เหลือ 88 วัน 5 ชม. · ได้ถึง 10 เหรียญ',reward:10,done:false},
  {id:2,icon:'📢',title:'อ่านประกาศ',detail:'เปิดอ่านประกาศใหม่บน SB One ให้ครบทุกประกาศ · ได้ถึง 5 เหรียญ',reward:5,done:false},
  {id:3,icon:'💌',title:'ฝากข้อความถึงเพื่อน',detail:'ไปเยี่ยมเกาะเพื่อนแล้วฝากข้อความ วันละครั้ง · ได้ถึง 5 เหรียญ',reward:5,done:false}
];
const dateText = new Intl.DateTimeFormat('th-TH',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());

export default function App(){
  const [name,setName]=useState(()=>localStorage.getItem('sb_name')||'กิตติภัทร');
  const [coins,setCoins]=useState(()=>Number(localStorage.getItem('sb_coins')||26));
  const [tasks,setTasks]=useState(()=>JSON.parse(localStorage.getItem('sb_tasks')||'null')||initialTasks);
  const [tab,setTab]=useState('หน้าหลัก');
  const [modal,setModal]=useState('');
  const [toast,setToast]=useState('');
  const [noticeOpen,setNoticeOpen]=useState(true);
  const [quizAnswer,setQuizAnswer]=useState('');
  const [profileEdit,setProfileEdit]=useState(name);
  const [announcementRead,setAnnouncementRead]=useState(false);
  useEffect(()=>{localStorage.setItem('sb_name',name);localStorage.setItem('sb_coins',coins);localStorage.setItem('sb_tasks',JSON.stringify(tasks));},[name,coins,tasks]);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),2200);return()=>clearTimeout(t)},[toast]);
  const say=(s)=>setToast(s);
  const completeTask=(id)=>{setTasks(old=>old.map(t=>{if(t.id!==id||t.done)return t;setCoins(c=>c+t.reward);return {...t,done:true}}));say('รับเหรียญภารกิจแล้ว!');};
  const copyLink=async()=>{try{await navigator.clipboard.writeText(location.href);say('คัดลอกลิงก์แล้ว')}catch{say('ไม่สามารถคัดลอกได้ในเบราว์เซอร์นี้')}};
  const navItems=[['หน้าหลัก',Home],['ค้นหา',Search],['แจ้งเตือน',Bell],['โปรไฟล์',UserRound]];
  const openApp=(label)=>{setModal(label)};
  return <div className="page">
    <main className="container">
      <header className="header">
        <div className="hello">
          <div className="brand">SB<span>✦</span>One<small>Your School. Your Space.</small></div>
          <div className="greet">สวัสดีตอนเย็น</div><div className="student">{name}</div>
          <div className="date">{dateText} <span className="time">19:13</span></div>
        </div>
        <div className="head-right"><div className="avatar"></div><div className="coin"><span>🏅</span>{coins} <small>เหรียญ</small></div></div>
      </header>

      <section className="card notification">
        <button className="notice-top" onClick={()=>setNoticeOpen(!noticeOpen)}>
          <div className="sb-mark">SB</div><div className="notice-title"><b>✅ เปิดแจ้งเตือนแล้ว</b><small>เหลือแตะแจ้งเตือน 🎁 รับ 100 เหรียญ แล้วชวนเพื่อนต่อ</small></div><ChevronDown size={18} className={noticeOpen?'':'rotated'}/>
        </button>
        {noticeOpen&&<><p className="notice-copy">ระบบส่งแจ้งเตือน <b>“🎁 แตะเพื่อรับ 100 เหรียญ”</b> ไปที่มือถือแล้ว · ดูในแถบแจ้งเตือนของเครื่อง<br/>แล้วแตะที่แจ้งเตือนนั้น <a onClick={()=>say('ส่งการแจ้งเตือนใหม่แล้ว (ตัวอย่าง)')}>ไม่เห็น? ส่งใหม่</a></p>
        <div className="invite"><b>👫 ชวนเพื่อน ได้คนละ 25 เหรียญ</b><p>เพื่อนต้องกดลิงก์ของคุณก่อน แล้วติดตั้ง + เปิดแจ้งเตือน + แตะรับเหรียญ</p><div className="button-row"><button className="green-btn" onClick={()=>say('ฟังก์ชันส่ง LINE ต้องเชื่อมต่อ LINE ก่อน')}>ส่งชวนทาง LINE</button><button className="soft-btn" onClick={copyLink}><Copy size={14}/> คัดลอกลิงก์</button><button className="soft-btn" onClick={()=>openApp('กติกาการชวนเพื่อน')}>กติกา</button></div></div></>}
      </section>

      <section className="birthday">
        <div className="birthday-art">🎂 ✨ 🎁</div><div className="birthday-title">วันนี้เป็น<br/><span>วันเกิดของ</span></div><div className="birthday-caption">ขอให้มีความสุขมาก ๆ นะ 🎉</div><div className="birthday-people">🧑🏻‍🎓 💗 👧🏻</div>
      </section>

      <section className="hackathon">
        <div className="ribbon">⭐ Hackathon Challenge ⭐</div><div className="medal">🏅</div><h2>ตอบคำถามเพื่อรับเหรียญ</h2><p>ตอบครบแล้ว · แตะดูคำตอบของคุณ</p><button className="gold-btn" onClick={()=>openApp('Hackathon Challenge')}>ตอบคำถาม ›</button>
      </section>

      <h2 className="section-heading">เกาะของฉัน <button className="text-link" onClick={()=>openApp('เกาะของฉัน')}>เข้าเกม <ChevronRight size={15}/></button></h2>
      <section className="island-card"><div className="island-scene"><div className="island-house">🏡</div><div className="island-ground">🌳　🌿　🌼　🌴</div><div className="water">〰️〰️〰️〰️〰️</div></div><div className="island-footer"><div><b>เกาะของฉัน</b><small>เกาะร้าง · ต้องซ่อมก่อน</small></div><button className="gold-btn" onClick={()=>openApp('เกมเกาะ')}>🎮 เข้าเกม ›</button></div></section>

      <h2 className="section-heading">วันนี้ทำอะไรดี</h2>
      <section className="card quick-list">
        <button className="quick-item" onClick={()=>openApp('SB Quiz')}><span className="app-icon quiz">📝</span><span><b>SB Quiz</b><small>แบบฝึกหัด/ข้อสอบออนไลน์</small></span><span className="open">เปิด</span></button>
        <button className="quick-item" onClick={()=>openApp('เกม')}><span className="app-icon games">🏝️</span><span><b>เกม</b><small>7 เกม</small></span><span className="open">เปิด</span></button>
        <div className="hint">แอปอื่น ๆ อยู่ในกล่อง “แอป” ด้านล่าง</div>
      </section>

      <h2 className="section-heading">ภารกิจ <span className="count">3</span></h2>
      <section className="task-panel">{tasks.map(t=><div className={'task '+(t.done?'done':'')} key={t.id}><div className="task-icon">{t.done?'✅':t.icon}</div><div className="task-body"><b>{t.title}</b><small>{t.done?'ทำภารกิจสำเร็จแล้ว':t.detail}</small></div><button className="task-action" onClick={()=>t.done?say('ภารกิจนี้ทำแล้ว'):completeTask(t.id)}>{t.done?'รับแล้ว':'รับเหรียญ'}</button></div>)}</section>

      <section className="card schedule"><button className="close" onClick={e=>e.currentTarget.parentElement.style.display='none'}><X size={16}/></button><div className="schedule-top"><b>ตารางเรียนวันนี้</b><span>อาทิตย์ 6 ธ.ค. · ม.1/12</span></div><small>วันหยุดเสาร์–อาทิตย์</small><h2>พักผ่อนให้เต็มที่</h2><p>เรียนคาบแรก อังคาร 8 ธ.ค. คาบ 1 (08:20 น.) · คณิตศาสตร์</p><a onClick={()=>openApp('ตารางเรียนทั้งสัปดาห์')}>ดูตารางเรียนทั้งสัปดาห์ ›</a></section>

      <h2 className="section-heading">การมาโรงเรียนของฉัน <span className="normal">🟢 ปกติ</span></h2>
      <section className="card attendance"><small>เช็กชื่อโฮมรูม · ภาค 2/2569</small><div className="stats"><div><b>0</b><small>ขาด</small></div><div><b>0</b><small>ลา</small></div><div><b>0</b><small>สาย</small></div></div><p>ถ้าขาดอีก 15 วัน จะถึงเกณฑ์</p></section>

      <section className="announcement"><span>ประกาศสำคัญ</span><h3>Mini Hackathon</h3><button onClick={()=>{setAnnouncementRead(true);openApp('Mini Hackathon')}}>แตะเพื่อเปิดดู ›</button><div className="announcement-art">🏆</div></section>

      <h2 className="section-heading">แอป</h2>
      <section className="card app-grid">
        {[['🏆','กิจกรรมพัฒนาผู้เรียน','เลือกชุมนุม · เวลาเรียน'],['📚','SB Quiz','แบบฝึกหัด/ข้อสอบออนไลน์'],['🏡','ข้อมูลของฉัน','มีอะไรเปลี่ยน อัปเดตได้ทุกเมื่อ'],['🎮','เกม','7 เกม'],['🎨','SB Creator Hub','web และ Application ผลงานนักเรียน'],['📣','ประกาศ','ข่าวสารและประกาศ']].map(([ic,title,desc])=><button className="app-tile" key={title} onClick={()=>openApp(title)}><span>{ic}</span><b>{title}</b><small>{desc}</small></button>)}
      </section>
      <h2 className="section-heading">ทางลัด <span className="muted">Shortcut</span><button className="text-link" onClick={()=>openApp('ทางลัดของฉัน')}>✏️ ทางลัดของฉัน</button></h2>
      <section className="card shortcut"><button onClick={()=>openApp('ประกาศ')}><span>📣</span><b>ประกาศ</b></button></section>
    </main>

    <nav className="bottom-nav">{navItems.map(([label,Icon])=><button key={label} className={tab===label?'selected':''} onClick={()=>{setTab(label);if(label!=='หน้าหลัก')setModal(label)}}><Icon size={22}/><span>{label}</span></button>)}</nav>
    {toast&&<div className="toast">{toast}</div>}
    {modal&&<div className="overlay" onClick={()=>setModal('')}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-x" onClick={()=>setModal('')}><X/></button><div className="modal-icon"><Sparkles/></div><h2>{modal}</h2>
      {modal==='โปรไฟล์'?<><label>ชื่อที่แสดง</label><input value={profileEdit} onChange={e=>setProfileEdit(e.target.value)}/><button className="blue-btn" onClick={()=>{setName(profileEdit.trim()||'นักเรียน');setModal('');say('บันทึกโปรไฟล์แล้ว')}}>บันทึกข้อมูล</button></>:null}
      {modal==='Hackathon Challenge'?<><p>ตัวอย่างคำถามกิจกรรม</p><b>ข้อใดเป็นการใช้เทคโนโลยีอย่างสร้างสรรค์?</b>{['สร้างผลงานเพื่อแก้ปัญหา','คัดลอกผลงานคนอื่น','เผยแพร่ข้อมูลส่วนตัว'].map(a=><button className={'answer '+(quizAnswer===a?'chosen':'')} onClick={()=>setQuizAnswer(a)}>{a}</button>)}<button className="blue-btn" onClick={()=>{if(!quizAnswer){say('เลือกคำตอบก่อน');return}if(quizAnswer==='สร้างผลงานเพื่อแก้ปัญหา'){setCoins(c=>c+2);say('ตอบถูก! ได้รับ 2 เหรียญ')}else say('ลองทบทวนแล้วตอบใหม่');setModal('')}}>ส่งคำตอบ</button></>:null}
      {modal==='SB Quiz'?<p>เลือกแบบฝึกหัดหรือข้อสอบออนไลน์ที่ต้องการทำ (ตัวอย่างหน้าเว็บ)</p>:null}
      {modal==='เกม'||modal==='เกมเกาะ'?<p>โซนเกมของนักเรียน · เกาะส่วนตัว · เกมทั้งหมด 7 เกม</p>:null}
      {modal==='ค้นหา'?<input placeholder="ค้นหาแอป ประกาศ หรือกิจกรรม..." onChange={()=>{}}/>:null}
      {modal==='แจ้งเตือน'?<p>ยังไม่มีการแจ้งเตือนใหม่</p>:null}
      {!['โปรไฟล์','Hackathon Challenge','SB Quiz','เกม','เกมเกาะ','ค้นหา','แจ้งเตือน'].includes(modal)?<p>รายละเอียดส่วนนี้เป็นตัวอย่าง สามารถเชื่อมต่อข้อมูลจริงและระบบโรงเรียนเพิ่มเติมได้</p>:null}
      <button className="blue-btn" onClick={()=>setModal('')}>ปิด</button>
    </div></div>}
  </div>
}