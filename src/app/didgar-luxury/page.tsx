'use client';
import { useState } from 'react';
import Modal from '@/components/Modal';
import Carousel from '@/components/Carousel';
import ContactForm from '@/components/ContactForm';

export default function LuxuryPage() {
  const [open,setOpen] = useState(false);
  return (
    <main className="container">
      <section className="hero">
        <div>
          <h1>🌍 Didgar Luxury Global Platform</h1>
          <p className="lead">Welcome to the luxury edition of Didgar — the world-class platform.</p>
          <div className="hero-cta">
            <button onClick={()=>setOpen(true)} className="btn-primary">کار با ما / Contact</button>
            <a className="btn-ghost" href="#services">خدمات ما</a>
          </div>
        </div>
        <div className="hero-media"><Carousel /></div>
      </section>

      <section id="about" className="split">
        <div>
          <h2>About Us</h2>
          <p>Didgar Luxury is a curated platform for premium brands, exclusive experiences, and high-end services. We connect discerning clients with unparalleled quality and craftsmanship.</p>
          <ul>
            <li>Curated luxury products</li>
            <li>Bespoke services</li>
            <li>Global network</li>
          </ul>
        </div>
        <div className="media-placeholder">Hero image placeholder</div>
      </section>

      <section id="services" style={{marginTop:36}}>
        <h2>Our Services</h2>
        <div className="cards">
          <article><h3>Concierge</h3><p>Personalized concierge for experiences and purchases.</p></article>
          <article><h3>Curations</h3><p>Handpicked collections from top luxury houses.</p></article>
          <article><h3>Events</h3><p>Exclusive events and private viewings worldwide.</p></article>
        </div>
      </section>

      <section id="contact" style={{marginTop:36}}>
        <h2>Contact</h2>
        <p>Interested in collaborating? Click the button above or send an email to <a href="mailto:info@didgar.example">info@didgar.example</a></p>
      </section>

      <Modal open={open} onClose={()=>setOpen(false)}>
        <h3>Contact Didgar Luxury</h3>
        <ContactForm onClose={()=>setOpen(false)} />
      </Modal>
    </main>
  );
}
