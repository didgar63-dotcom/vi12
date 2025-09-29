'use client';
import { useState } from 'react';

export default function ContactForm({ onClose }:{onClose?:()=>void}){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [message,setMessage]=useState('');
  const [status,setStatus]=useState<'idle'|'sending'|'ok'|'error'>('idle');
  async function handleSubmit(e: any){
    e.preventDefault();
    setStatus('sending');
    try{
      const res = await fetch('/api/contact', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ name, email, message, createdAt: new Date().toISOString() })
      });
      if(res.ok){ setStatus('ok'); setName(''); setEmail(''); setMessage(''); if(onClose) setTimeout(onClose,1200); }
      else { setStatus('error'); }
    }catch(err){ setStatus('error'); }
  }
  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <label>نام
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="اسم شما" required />
      </label>
      <label>ایمیل
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required />
      </label>
      <label>پیام
        <textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="متن پیام..." required />
      </label>
      <div style={{display:'flex', gap:8, marginTop:12}}>
        <button type="submit" disabled={status==='sending'}>{status==='sending' ? 'در حال ارسال...' : 'ارسال پیام'}</button>
        <button type="button" onClick={onClose}>انصراف</button>
      </div>
      {status==='ok' && <p className="notice ok">پیام با موفقیت ارسال شد.</p>}
      {status==='error' && <p className="notice error">خطا در ارسال پیام — دوباره تلاش کنید.</p>}
    </form>
  );
}
