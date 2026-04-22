import { notFound } from 'next/navigation';
import ContactForm from '@/components/ContactForm';
import CareersSection from '@/components/CareersSection';

const INFO_PAGES = {
  contact: {
    title: 'Contact Us',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80',
    lede: 'We are here to assist you Monday through Friday, 9am–6pm EST.',
    sections: [
      { heading: 'Client Services', rows: [
        { key: 'Phone', value: '+1 212 555 0100' },
        { key: 'Email', value: 'clientservices@aristaattire.com' },
        { key: 'Hours', value: 'Monday–Friday, 9am–6pm EST' },
      ]},
      { heading: 'Visit us', rows: [
        { key: 'New York', value: '840 Madison Avenue, New York, NY 10065' },
        { key: 'London', value: '43 Sloane Street, London SW1X 9LP' },
        { key: 'Milan', value: 'Via della Spiga 26, 20121 Milan' },
      ]},
    ],
  },
  shipping: {
    title: 'Shipping',
    image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1600&q=80',
    lede: 'Complimentary standard shipping on all orders over $300.',
    sections: [
      { heading: 'Delivery options', rows: [
        { key: 'Standard (5–7 days)', value: 'Complimentary on orders over $300; $25 below' },
        { key: 'Express (1–2 days)', value: '$40' },
        { key: 'Same-day (NYC only)', value: '$60, order by 12pm' },
      ]},
      { heading: 'International', rows: [
        { key: 'Europe', value: 'Free standard on orders over $500; $35 below' },
        { key: 'Rest of world', value: 'From $50. Duties may apply.' },
      ]},
    ],
  },
  returns: {
    title: 'Returns',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&q=80',
    lede: 'Free returns on all full-price items within 30 days of delivery.',
    sections: [
      { heading: 'How to return', rows: [
        { key: 'Step 1', value: 'Request a return via your account or email us.' },
        { key: 'Step 2', value: 'We email a prepaid shipping label within 24 hours.' },
        { key: 'Step 3', value: 'Drop off at any carrier location.' },
        { key: 'Step 4', value: 'Refund processed within 5 business days of receipt.' },
      ]},
    ],
  },
  'size-guide': {
    title: 'Size Guide',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80',
    lede: 'Our garments are cut to a contemporary European fit. When in doubt, size up.',
    sections: [],
  },
  care: {
    title: 'Care Guide',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80',
    lede: 'Proper care extends the life of your garments considerably.',
    sections: [
      { heading: 'General care', rows: [
        { key: 'Wool & cashmere', value: 'Hand wash cold or dry clean. Lay flat to dry. Store folded, not hung.' },
        { key: 'Silk', value: 'Dry clean only. Store away from direct light.' },
        { key: 'Cotton', value: 'Machine wash cold on gentle. Iron on medium.' },
        { key: 'Leather', value: 'Spot clean only. Condition periodically. Store stuffed in a dust bag.' },
      ]},
    ],
  },
  sustainability: {
    title: 'Sustainability',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600&q=80',
    lede: 'We make fewer, better things. That is our sustainability strategy.',
    sections: [
      { heading: 'Our commitments', rows: [
        { key: 'Sourcing', value: 'All natural fibres. No synthetic blends in main line.' },
        { key: 'Production', value: 'Minimum order commitments fund artisanal production runs.' },
        { key: 'Packaging', value: '100% recycled and recyclable packaging by 2025.' },
        { key: 'Carbon', value: 'Offset all shipping emissions via verified forest projects.' },
      ]},
    ],
  },
  careers: {
    title: 'Careers',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1600&q=80',
    lede: 'We are a small team that takes its work seriously.',
    sections: [],
  },
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = INFO_PAGES[slug];
  if (!page) return {};
  return { title: `${page.title} — Arista Attire` };
}

export function generateStaticParams() {
  return Object.keys(INFO_PAGES).map(slug => ({ slug }));
}

export default async function InfoPage({ params }) {
  const { slug } = await params;
  const page = INFO_PAGES[slug];
  if (!page) notFound();

  return (
    <div className="info-page">
      <div className="info-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={page.image} alt="" />
        <div className="info-hero-text">
          <div className="eyebrow light">Client Services</div>
          <h1>{page.title}</h1>
        </div>
      </div>
      <div className="info-body">
        <p className="lede">{page.lede}</p>

        {page.sections.map((sec, i) => (
          <div key={i} className="info-sec">
            <h2>{sec.heading}</h2>
            <div className="info-list">
              {sec.rows.map((row, j) => (
                <div key={j} className="info-row">
                  <div className="info-k">{row.key}</div>
                  <div className="info-v">{row.value}</div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {slug === 'contact' && (
          <div className="info-sec">
            <h2>Send a message</h2>
            <ContactForm />
          </div>
        )}

        {slug === 'size-guide' && <SizeGuide />}
        {slug === 'careers' && <CareersSection />}
      </div>
    </div>
  );
}

function SizeGuide() {
  return (
    <div className="size-guide-body">
      <div className="info-sec">
        <h2>Women</h2>
        <div className="sg-note">All measurements in centimetres unless otherwise stated.</div>
        <div className="sg-table-wrap">
          <table className="sg-table">
            <thead>
              <tr>
                <th>Size</th><th>UK</th><th>IT</th><th>FR</th><th>US</th>
                <th>Bust</th><th>Waist</th><th>Hips</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>XS</td><td>6</td><td>38</td><td>36</td><td>2</td><td>82–84</td><td>62–64</td><td>88–90</td></tr>
              <tr><td>S</td><td>8</td><td>40</td><td>38</td><td>4</td><td>86–88</td><td>66–68</td><td>92–94</td></tr>
              <tr><td>M</td><td>10</td><td>42</td><td>40</td><td>6</td><td>90–92</td><td>70–72</td><td>96–98</td></tr>
              <tr><td>L</td><td>12</td><td>44</td><td>42</td><td>8</td><td>94–96</td><td>74–76</td><td>100–102</td></tr>
              <tr><td>XL</td><td>14</td><td>46</td><td>44</td><td>10</td><td>98–102</td><td>78–82</td><td>104–108</td></tr>
            </tbody>
          </table>
        </div>
        <div className="sg-table-wrap" style={{ marginTop: 24 }}>
          <table className="sg-table">
            <thead>
              <tr><th>Trouser size</th><th>Waist (cm)</th><th>Inseam (cm)</th></tr>
            </thead>
            <tbody>
              <tr><td>24</td><td>60–62</td><td>76</td></tr>
              <tr><td>25</td><td>63–65</td><td>76</td></tr>
              <tr><td>26</td><td>66–68</td><td>78</td></tr>
              <tr><td>27</td><td>69–71</td><td>78</td></tr>
              <tr><td>28</td><td>72–74</td><td>79</td></tr>
              <tr><td>29</td><td>75–77</td><td>79</td></tr>
              <tr><td>30</td><td>78–80</td><td>80</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="info-sec">
        <h2>Men</h2>
        <div className="sg-note">All measurements in centimetres unless otherwise stated.</div>
        <div className="sg-table-wrap">
          <table className="sg-table">
            <thead>
              <tr>
                <th>Size</th><th>UK/US</th><th>IT</th><th>Chest</th><th>Waist</th><th>Hips</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>S</td><td>36</td><td>46</td><td>92–96</td><td>78–82</td><td>92–96</td></tr>
              <tr><td>M</td><td>38</td><td>48</td><td>98–102</td><td>84–88</td><td>98–102</td></tr>
              <tr><td>L</td><td>40</td><td>50</td><td>104–108</td><td>90–94</td><td>104–108</td></tr>
              <tr><td>XL</td><td>42</td><td>52</td><td>110–114</td><td>96–100</td><td>110–114</td></tr>
              <tr><td>XXL</td><td>44</td><td>54</td><td>116–120</td><td>102–106</td><td>116–120</td></tr>
            </tbody>
          </table>
        </div>
        <div className="sg-table-wrap" style={{ marginTop: 24 }}>
          <table className="sg-table">
            <thead>
              <tr><th>Trouser size</th><th>Waist (cm)</th><th>Inseam (cm)</th></tr>
            </thead>
            <tbody>
              <tr><td>30</td><td>76–78</td><td>80</td></tr>
              <tr><td>32</td><td>81–83</td><td>81</td></tr>
              <tr><td>34</td><td>86–88</td><td>81</td></tr>
              <tr><td>36</td><td>91–93</td><td>82</td></tr>
              <tr><td>38</td><td>96–98</td><td>82</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="info-sec">
        <h2>Children</h2>
        <div className="sg-note">Sizes by approximate age and height. Children vary — measure for best fit.</div>
        <div className="sg-table-wrap">
          <table className="sg-table">
            <thead>
              <tr>
                <th>Size</th><th>Age (approx.)</th><th>Height (cm)</th><th>Chest (cm)</th><th>Waist (cm)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>2Y</td><td>18–24 months</td><td>86–92</td><td>52</td><td>50</td></tr>
              <tr><td>4Y</td><td>3–4 years</td><td>98–104</td><td>56</td><td>52</td></tr>
              <tr><td>6Y</td><td>5–6 years</td><td>110–116</td><td>60</td><td>54</td></tr>
              <tr><td>8Y</td><td>7–8 years</td><td>122–128</td><td>64</td><td>57</td></tr>
              <tr><td>10Y</td><td>9–10 years</td><td>134–140</td><td>68</td><td>60</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="info-sec">
        <h2>How to measure</h2>
        <div className="info-list">
          <div className="info-row"><div className="info-k">Bust / Chest</div><div className="info-v">Measure around the fullest part of your chest, keeping the tape parallel to the floor.</div></div>
          <div className="info-row"><div className="info-k">Waist</div><div className="info-v">Measure around the narrowest part of your natural waist, approximately 2.5 cm above the navel.</div></div>
          <div className="info-row"><div className="info-k">Hips</div><div className="info-v">Measure around the fullest part of your hips, approximately 20 cm below the waist.</div></div>
          <div className="info-row"><div className="info-k">Inseam</div><div className="info-v">Measure from the crotch seam to the bottom of the ankle bone.</div></div>
        </div>
      </div>
    </div>
  );
}
