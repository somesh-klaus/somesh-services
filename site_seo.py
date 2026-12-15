"""Static metadata for Somesh Services pages and production crawler files."""
import json
import re
from html import escape
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

PAGE_INFO = {
    'index.html': ('AV Equipment Rentals & Sales', 'Rent AV equipment in Chennai for meetings and events, or buy projectors, screens, microphones, speakers and printers. Contact Somesh Services for availability.'),
    'equipment.html': ('AV Equipment Catalogue', 'Browse projectors, screens, PA speakers, microphones, TVs and printers. Ask about rentals and sales in Chennai.'),
    'offers.html': ('AV Rental Packages for Events', 'Compare presentation, speech, screening and conference packages. Choose a setup and request pricing for your Chennai event.'),
    'events-we-serve.html': ('Wedding & Event AV Rentals', 'Explore sound and display setups for Chennai weddings, meetings, private screenings, college events, exhibitions and workshops.'),
    'corporate.html': ('Corporate AV Rentals', 'Plan projectors, screens, speakers and microphones for your Chennai meeting room, training session or exhibition. Request a corporate AV quote.'),
    'contact.html': ('Request an AV Quote', 'Contact Somesh Services in Chennai by WhatsApp, phone or email to discuss equipment, dates, venue details, availability and pricing.'),
    'about.html': ('About Our AV Services', 'Learn about Somesh Services and its equipment rentals, sales and presentation packages for business meetings and celebrations.'),
    'privacy-policy.html': ('Privacy & Cookie Choices', 'Read how equipment enquiries are prepared, what the site remembers, and how to manage your cookie preferences.'),
}

def public_origin(root):
    config = root / 'site-url.txt'
    value = config.read_text(encoding='utf-8-sig').strip().rstrip('/') if config.exists() else ''
    if value:
        url = urlsplit(value)
        if (url.scheme != 'https' or not url.hostname or url.username or url.password
                or not re.fullmatch(r'https://[A-Za-z0-9.-]+(?:/[A-Za-z0-9_-]+)*', value)):
            raise ValueError('Use an HTTPS site URL with an optional project path.')
    return value

def page_url(origin, file):
    return origin + '/' + ('' if file == 'index.html' else file)

def metadata(file, origin):
    title, description = PAGE_INFO[file]
    if file != 'privacy-policy.html':
        title += ' in Chennai' if file not in ('contact.html', 'about.html') else ' – Chennai'
    title += ' | Somesh Services'
    tags = [f'<title>{escape(title)}</title>',
            f'<meta name="description" content="{escape(description)}">',
            '<meta property="og:type" content="website">',
            '<meta property="og:site_name" content="Somesh Services">',
            f'<meta property="og:title" content="{escape(title)}">',
            f'<meta property="og:description" content="{escape(description)}">']
    company = {'@context': 'https://schema.org', '@type': 'Organization',
               'name': 'Somesh Services', 'telephone': '+919841176652',
               'email': 'someshservices2020@gmail.com'}
    if origin:
        url = escape(page_url(origin, file), quote=True)
        company.update(url=origin+'/', logo=origin+'/images/somesh-logo-web.jpg',
                       areaServed={'@type':'City','name':'Chennai'},
                       description='AV equipment rentals and sales in Chennai, Tamil Nadu, India')
        tags.extend([f'<link rel="canonical" href="{url}">',
                     f'<meta property="og:url" content="{url}">',
                     f'<meta property="og:image" content="{escape(origin)}/images/hero-av-setup.png">'])
    if file == 'index.html':
        if origin == 'https://somesh-klaus.github.io/somesh-services':
            tags.append('<meta name="google-site-verification" content="NviGBRXtS5fPYv84qTcRQnGbEUW79fD-T7pbLkVIpEg">')
        tags.append('<script type="application/ld+json">'+json.dumps(company)+'</script>')
    return '\n'.join(tags)

def write_crawler_files(root, pages, origin):
    robots = 'User-agent: *\nAllow: /\n'
    sitemap = root / 'sitemap.xml'
    if origin:
        tree = ET.Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
        for file in pages:
            ET.SubElement(ET.SubElement(tree, 'url'), 'loc').text = page_url(origin, file)
        ET.ElementTree(tree).write(sitemap, encoding='utf-8', xml_declaration=True)
        robots += '\nSitemap: '+origin+'/sitemap.xml\n'
    elif sitemap.exists():
        sitemap.unlink()
    (root/'robots.txt').write_text(robots, encoding='utf-8')
