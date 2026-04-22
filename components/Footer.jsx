'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Globe, Instagram } from './Icons';

export default function Footer() {
  const [email, setEmail] = useState('');
  return (
    <footer className="footer">
      <div className="foot-top">
        <div className="foot-news">
          <div className="foot-h">The Arista Letter</div>
          <p>Private previews, atelier notes, and styling stories. Twice monthly.</p>
          <form className="foot-form" onSubmit={e => { e.preventDefault(); setEmail(''); alert('Thank you for subscribing.'); }}>
            <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
        <div className="foot-cols">
          <div>
            <div className="foot-h">Shop</div>
            <ul>
              <li><Link href="/women">Women</Link></li>
              <li><Link href="/men">Men</Link></li>
              <li><Link href="/children">Children</Link></li>
              <li><Link href="/accessories">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <div className="foot-h">Client Services</div>
            <ul>
              <li><Link href="/info/contact">Contact</Link></li>
              <li><Link href="/info/shipping">Shipping</Link></li>
              <li><Link href="/info/returns">Returns</Link></li>
              <li><Link href="/info/size-guide">Size Guide</Link></li>
              <li><Link href="/info/care">Care Guide</Link></li>
            </ul>
          </div>
          <div>
            <div className="foot-h">The House</div>
            <ul>
              <li><Link href="/heritage">Our Heritage</Link></li>
              <li><Link href="/journal">The Journal</Link></li>
              <li><Link href="/stores">Stores</Link></li>
              <li><Link href="/info/sustainability">Sustainability</Link></li>
              <li><Link href="/info/careers">Careers</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="foot-bot">
        <div>© {new Date().getFullYear()} Arista Attire. All rights reserved.</div>
        <div className="foot-meta">
          <button><Globe size={14} /> United States / USD</button>
          <a href="#" aria-label="Instagram"><Instagram size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
