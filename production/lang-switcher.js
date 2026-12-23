(function () {
    'use strict';

    var STORAGE_KEY = 'kat-team-lang';
    var SITE_URL = 'https://katteamevents.com/';
    var SITE_IMAGE = SITE_URL + 'images/Logo.png';
    var SOCIAL_SHARE_IMAGE = SITE_URL + 'images/opt/social-share-1200x630.webp';

    var SCHEMA_PHONE = '+447590299765';
    var SCHEMA_PHONE_DISPLAY = '+44 7590 299765';
    var SCHEMA_MAP_URL = 'https://maps.google.com/?q=Kat+Team+Events+London';
    var SCHEMA_SAME_AS = [
        'https://www.facebook.com/kat.team.events/',
        'https://www.instagram.com/Kat_team_events/'
    ];
    var SCHEMA_AREAS = [
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'Country', name: 'Romania' }
    ];
    var SCHEMA_RO_CITIES = [
        'Bucharest', 'Bacău', 'Galați', 'Iași', 'Suceava',
        'Piatra Neamț', 'Botoșani', 'Constanța'
    ];
    var SCHEMA_RO_REGIONS = ['Bucovina', 'Moldova', 'Dobrogea'];
    var SCHEMA_UK_REGIONS = ['England'];
    var SCHEMA_UK_CITIES = ['London'];

    function buildAreaServed() {
        var areas = SCHEMA_AREAS.slice();
        SCHEMA_RO_CITIES.forEach(function (name) {
            areas.push({
                '@type': 'City',
                name: name,
                containedInPlace: { '@type': 'Country', name: 'Romania' }
            });
        });
        SCHEMA_RO_REGIONS.forEach(function (name) {
            areas.push({
                '@type': 'AdministrativeArea',
                name: name,
                containedInPlace: { '@type': 'Country', name: 'Romania' }
            });
        });
        SCHEMA_UK_REGIONS.forEach(function (name) {
            areas.push({
                '@type': 'AdministrativeArea',
                name: name,
                containedInPlace: { '@type': 'Country', name: 'United Kingdom' }
            });
        });
        SCHEMA_UK_CITIES.forEach(function (name) {
            areas.push({
                '@type': 'City',
                name: name,
                containedInPlace: { '@type': 'Country', name: 'United Kingdom' }
            });
        });
        return areas;
    }
    var SCHEMA_ADDRESS = {
        '@type': 'PostalAddress',
        streetAddress: '25 Colindeep Lane',
        addressLocality: 'London',
        postalCode: 'NW4 4SG',
        addressCountry: 'GB'
    };
    var FAQ_COUNT = 11;

    var SERVICE_HREFS = {
        dj: { ro: '/dj-roman-londra/', en: '/romanian-dj-london/' },
        singer: { ro: '/solista-romana-londra/', en: '/romanian-singer-london/' },
        wedding: { ro: '/nunta-romaneasca-londra/', en: '/romanian-wedding-london/' },
        christening: { ro: '/botez-romanesc-uk/', en: '/romanian-christening-uk/' },
        mc: { ro: '/mc-roman-londra/', en: '/romanian-mc-london/' }
    };

    var T = {
        ro: {
            skip: 'Sari la conținutul principal',
            nav_home: 'Acasă',
            nav_artists: 'Artiști',
            nav_gallery: 'Galerie',
            nav_schedule: 'Rezervă',
            nav_offer: 'Ce oferim',
            nav_contact: 'Contact',
            logo_aria: 'Kat Team Events – Acasă',
            nav_aria: 'Navigare principală',
            sound_hint: 'Sunet pornit/oprit',
            sound_activate: 'Activează sunetul',
            sound_activate_aria: 'Activează muzica de fundal',
            reviews_fab_aria: 'Recomandări și recenzii',
            reviews_fab_label: 'Recenzii',
            mobile_cta: 'Rezervă',
            mobile_call: 'Sună',
            mobile_call_aria: 'Sună pe WhatsApp',
            wa_fab_aria: 'Contactează-ne pe WhatsApp',
            hero_h1: 'Bine ați venit în lumea Kat Team Events!',
            hero_meta: 'DJ · Solistă · MC · Nuntă & Botez · România & Anglia',
            hero_tagline: 'Transformăm fiecare eveniment într-o experiență memorabilă.',
            hero_services: 'DJ · SOLISTĂ LIVE · MAESTRU DE CEREMONII · SONORIZARE PROFESIONALĂ · LUMINI ȘI EFECTE SPECIALE',
            hero_cta_availability: 'VERIFICĂ DISPONIBILITATEA',
            hero_cta_watch: 'VEZI SHOW-UL',
            hero_scroll_aria: 'Descoperă mai mult',
            hero_scroll_label: 'Scroll',
            trust_strip_aria: 'Recenzii și recomandări',
            trust_strip_label: 'Recomandări de la clienți',
            trust_strip_google: 'Recenzie Google',
            trust_strip_facebook: 'Recenzii Facebook',
            trust_strip_reviews: 'Citește recomandările',
            why_eyebrow: 'DE CE KAT?',
            why_title_1: 'Mai mult decât muzică.',
            why_title_2: 'O experiență.',
            why_lead: 'Suntem o echipă profesionistă, pasionată de muzică și entertainment, specializată în organizarea programului artistic pentru nunți, botezuri și evenimente private în România și Anglia.',
            why_lead_2: 'DJ, solistă live, maestru de ceremonii, sonorizare profesională, lumini și efecte speciale – toate într-o singură echipă.',
            meet_eyebrow: 'CUNOAȘTE ECHIPA',
            meet_title: 'Oamenii din spatele energiei',
            meet_lead: 'DJ Kat, Diana Onofrei și Iulian Arama — muzică, vocale live și maestru de ceremonii într-o echipă coordonată pentru nunți, botezuri și evenimente private.',
            tags_title: 'Servicii & zone',
            tags_services_label: 'Servicii',
            chips_aria: 'Servicii Kat Team Events',
            chip_dj: 'DJ',
            chip_singer: 'Solistă',
            chip_mc: 'MC',
            chip_wedding: 'Nuntă',
            chip_baptism: 'Botez',
            chip_party: 'Petrecere',
            chip_ro: 'România',
            chip_uk: 'UK',
            chip_london: 'Anglia',
            region_chips_heading: 'Zone în România',
            region_chips_lead: 'DJ, solistă și MC pentru nuntă și botez — ne deplasăm la locația voastră în orașele și regiunile de mai jos.',
            region_uk_heading: 'UK / Anglia',
            welcomeLine: 'Bine ați venit în lumea noastră',
            enjoyLine: 'Bucurați-vă',
            intro1: 'Pentru disponibilitate și rezervări, ',
            intro_link: 'scrieți echipei pe WhatsApp',
            intro2: '.',
            hub_nav_aria: 'Pagini despre servicii în Londra',
            hub_link_wedding: 'Muzică pentru nuntă românească în Londra',
            hub_link_dj: 'DJ român în Londra — DJ Kat',
            hub_link_singer: 'Solistă română în Londra — Diana Onofrei',
            footer_link_wedding_london: 'Nuntă Londra',
            video_aria: 'Promo Kat Team Events',
            artist_back_to_gallery: '← Înapoi la artiști',
            artist_open_profile: 'Vezi profilul',
            artist_watch: 'VEZI PERFORMANȚA',
            jump_aria: 'Sari la artist',
            artist_singer_btn: 'Solista',
            artist_role_dj: 'DJ',
            artist_role_singer: 'Solistă',
            artist_role_mc: 'Maestru de ceremonii',
            dj_alt: 'DJ Kat la console',
            dj_text: 'Cu peste 25 de ani de experiență în industria muzicală, DJ Kat îmbină pasiunea pentru muzică, profesionalismul și capacitatea de a adapta fiecare moment la public. De la momentele pline de emoție până la petrecerile pline de energie, creează atmosfera potrivită pentru fiecare eveniment.',
            diana_alt: 'Diana Onofrei cântând',
            diana_text: 'Cu o voce expresivă și un repertoriu variat, Diana aduce eleganță, emoție și energie fiecărui eveniment. Interpretarea sa live contribuie la crearea unor momente speciale, adaptate atmosferei și publicului.',
            iulian_alt: 'Iulian Arama, maestru de ceremonii',
            iulian_text: 'Carismatic și spontan, Iulian coordonează momentele importante ale evenimentului, întreține atmosfera și implică invitații cu naturalețe și umor. Prin prezența scenică și interacțiunea cu publicul, contribuie la desfășurarea armonioasă a întregului eveniment.',
            gallery_title: 'Evenimente reale. Energie reală.',
            gallery_eyebrow: 'MOMENTE CARE CONTEAZĂ',
            gallery_lead_new: 'O privire asupra atmosferei, oamenilor și momentelor de neuitat create de Kat Team Events.',
            gallery_lead_emphasis: 'Momente de la nunți reale',
            gallery_lead: ' — imagini din evenimente reale, cu miri și oaspeții lor în prim-plan.',
            gallery_alt1: 'Kat Team Events la o petrecere',
            gallery_alt2: 'Atmosferă de eveniment',
            gallery_alt3: 'Kat Team împreună',
            gallery_alt4: 'Moment de sărbătoare',
            gallery_video1: 'Video nuntă Diana',
            gallery_video2: 'Slideshow Gabi',
            reviews_title: 'Recomandări',
            reviews_lead: 'Ați fost la un eveniment cu noi? O recenzie scurtă ne ajută — și pe viitorii miri să ne găsească mai ușor.',
            reviews_featured_title: 'Ce spun clienții noștri',
            reviews_featured_sub: 'Ultimele recomandări de pe Facebook',
            reviews_featured_view_all: 'Vezi toate recomandările pe Facebook',
            reviews_invite: 'Spuneți cum a fost muzica, solista, MC-ul și atmosfera serii. Câteva propoziții sunt de ajuns — vă mulțumim din suflet!',
            reviews_fb_label: 'Lasă o recenzie pe Facebook',
            reviews_fb_hint: 'Recomandări de la miri și oaspeți',
            reviews_google_prompt: 'Experiența ta contează pentru noi. Dacă ai fost alături de echipa KAT, ne-ar ajuta mult să ne lași o recenzie.',
            reviews_google_label: 'Lasă o recenzie pe Google',
            reviews_google_hint: 'Recenzie oficială pe Google Business Profile',
            reviews_fab_google_aria: 'Lasă o recenzie pe Google',
            artist_video_play: 'Redă videoclipul',
            reviews_note_before: 'Nu puteți lăsa recenzie acum? Trimiteți-ne un mesaj pe ',
            reviews_note_after: ' — cu plăcere publicăm recomandarea voastră (cu acordul dumneavoastră).',
            schedule_eyebrow: 'GATA DE SĂRBĂTOARE?',
            schedule_title: 'Verifică disponibilitatea',
            schedule_lead: 'Vrei să afli dacă suntem disponibili pentru evenimentul tău? Contactează-ne prin metoda care îți este cea mai comodă.',
            schedule_booking_notice: 'Trimiterea online a cererilor de rezervare nu este disponibilă momentan. Pentru disponibilitate, folosiți WhatsApp (+44 7590 299765) — răspundem cât de curând posibil.',
            schedule_wa_cta: 'WhatsApp',
            schedule_wa_cta_aria: 'Contactează-ne pe WhatsApp',
            schedule_fb_cta: 'Facebook',
            schedule_fb_cta_aria: 'Contactează-ne pe Facebook',
            schedule_email_cta: 'E-mail',
            schedule_email_cta_aria: 'Trimite-ne un e-mail la info@katteamevents.com',
            schedule_phone_cta: 'Telefon',
            schedule_phone_cta_aria: 'Sună-ne la +44 7590 299765',
            offer_title: 'Tot ce are nevoie evenimentul tău',
            offer_eyebrow: 'CE FACEM',
            offer_lead: 'O echipă. Muzică, divertisment și producție — perfect coordonate. Pentru nunți, DJ sau solistă în Londra, folosiți linkurile de mai jos.',
            offer_view_equipment: 'VEZI ECHIPAMENTUL TEHNIC',
            offer_hide_equipment: 'ASCUNDE ECHIPAMENTUL TEHNIC',
            offer_tab_event: 'Evenimentul tău',
            offer_tab_equipment: 'Închiriere echipament',
            offer_s1_title: 'DJ & Muzică',
            offer_s1_desc: 'Muzică adaptată evenimentului tău, de la prima melodie până la ultimul dans.',
            offer_s2_title: 'Vocale live',
            offer_s2_desc: 'Performance live care aduce emoție și energie în momentele cele mai importante.',
            offer_s3_title: 'MC & Prezentare',
            offer_s3_desc: 'Prezentare profesională care menține evenimentul fluid și oaspeții implicați.',
            offer_s4_title: 'Sunet profesional',
            offer_s4_desc: 'Sunet puternic, clar și de încredere, adaptat locației și dimensiunii evenimentului.',
            offer_s5_title: 'Lumină & efecte',
            offer_s5_desc: 'Lumină și efecte care transformă atmosfera și ridică nivelul experienței.',
            offer_s6_title: 'Divertisment extra',
            offer_s6_desc: 'Opțiuni suplimentare de divertisment — inclusiv instrumentiști live — pentru un eveniment cu adevărat personal.',
            offer_equipment_lead: 'Sisteme audio D&b Y10P, VG subs, M4 monitoare, E9, mixere Dynacord și SQ5, microfoane Shure UR4D cu capsule Beta 58, monitoare in-ear Shure PSM300, schele lumini, cortine LED, mașini de fum vertical și hazere.',
            offer_equipment_s1_title: 'Sistem audio profesional',
            offer_equipment_s1_desc: 'Boxe D&b, VG subs, monitoare M4 și E9, plus mixere Dynacord și SQ5, configurate în funcție de dimensiunea și acustica locației.',
            offer_equipment_s2_title: 'Lumini & efecte',
            offer_equipment_s2_desc: 'Schele lumini, cortine LED, proiectoare și efecte speciale cu mașini de fum vertical și hazere pentru un show complet.',
            offer_equipment_s3_title: 'Microfoane & monitorizare',
            offer_equipment_s3_desc: 'Microfoane wireless Shure UR4D cu capsule Beta 58 și monitoare in-ear Shure PSM300 pentru artiști, prezentatori și momente live.',
            where_eyebrow: 'UNDE PERFORMĂM',
            where_title: 'România & Regatul Unit',
            where_lead: 'Aducem muzică, divertisment live și experiențe de eveniment de neuitat clienților din România și din UK.',
            where_ro_title: 'România',
            where_ro_desc: 'Ne deplasăm la locația voastră pentru nuntă, botez și petrecere — cu echipa completă.',
            where_ro_avail: 'Disponibilitate în toată România',
            where_uk_title: 'Regatul Unit',
            where_uk_desc: 'Nunți românești, botezuri și evenimente în Greater London și în restul Angliei — baza noastră este în nordul Londrei.',
            where_uk_avail: 'Disponibilitate în UK',
            where_uk_place_england: 'Anglia',
            where_uk_place_london: 'Londra',
            where_type_weddings: 'Nunți',
            where_type_baptisms: 'Botezuri',
            where_type_private: 'Evenimente private',
            where_type_celebrations: 'Petreceri',
            where_type_romanian: 'Evenimente românești',
            where_cta: 'VERIFICĂ DISPONIBILITATEA',
            contact_eyebrow: 'CONTACT',
            contact_title: 'Hai să vorbim despre evenimentul tău',
            contact_intro: 'Ai o dată în minte? Ne-ar face plăcere să auzim de la tine.',
            contact_cta_wa: 'WHATSAPP',
            contact_cta_call: 'SUNĂ-NE',
            contact_locations: 'Londra · Regatul Unit · România',
            contact_social_ig_aria: 'Instagram Kat Team Events',
            contact_social_fb_aria: 'Facebook Kat Team Events',
            contact_reach: 'Contactați-ne',
            contact_phone_note: 'Telefon și WhatsApp (+44) — disponibil din România și UK.',
            contact_ro_title: 'România',
            contact_ro_text: 'Nuntă, botez și petrecere în România — ne deplasăm la locația voastră, cu muzică live, DJ, MC, sunet și lumină pentru săli mari sau evenimente private.',
            contact_uk_title: 'UK / Anglia',
            contact_uk_text: 'Nunți și evenimente în Anglia. Baza noastră este în Londra — harta de mai jos.',
            map_title: 'Hartă: 25 Colindeep Lane, London',
            faq_eyebrow: 'FAQ',
            faq_title: 'Întrebări frecvente',
            faq_lead: 'Tot ce trebuie să știți înainte de a rezerva Kat Team Events.',
            faq_q1: 'Unde găsesc un DJ român în Londra?',
            faq_a1_before: 'Pentru DJ român în Londra, detaliile despre DJ Kat sunt pe pagina dedicată: ',
            faq_a1_link: 'DJ român în Londra — DJ Kat',
            faq_a1_after: '. KAT Team Events este echipa completă (DJ, solistă, MC) cu baza în Londra. Scrieți pe WhatsApp la +44 7590 299765 pentru disponibilitate.',
            faq_a1: 'Pentru DJ român în Londra, consultați pagina dedicată DJ Kat (katteamevents.com/dj-roman-londra/). KAT Team Events este echipa completă (DJ, solistă, MC) cu baza în Londra. WhatsApp: +44 7590 299765.',
            faq_q2: 'Pot angaja o solistă română pentru nunta mea în Londra?',
            faq_a2_before: 'Da. Diana Onofrei este solista live a echipei — pop, blues și repertoriu tradițional. Mai multe pe pagina ',
            faq_a2_link: 'Solistă română în Londra',
            faq_a2_after: '.',
            faq_a2: 'Da. Diana Onofrei este solista live — pop, blues și repertoriu tradițional. Detalii: katteamevents.com/solista-romana-londra/.',
            faq_q3: 'Pot avea DJ și solistă la același eveniment?',
            faq_a3_before: 'Da. KAT Team Events este o echipă integrată: DJ Kat, Diana Onofrei și MC-ul Iulian Arama. Pachetul pentru nuntă este descris pe ',
            faq_a3_link: 'muzică pentru nuntă românească în Londra',
            faq_a3_after: '.',
            faq_a3: 'Da. Echipă integrată DJ Kat, Diana Onofrei și Iulian Arama. Pachet pentru nuntă: katteamevents.com/nunta-romaneasca-londra/.',
            faq_q4: 'Oferiți MC român pentru nunți și botezuri?',
            faq_a4_before: 'Da. Iulian Arama este maestrul de ceremonii al echipei. Detalii pe pagina ',
            faq_a4_link: 'MC român în Londra',
            faq_a4_after: ' — coordonează momentele importante, implică invitații și menține fluxul evenimentului.',
            faq_a4: 'Da. Iulian Arama este maestrul de ceremonii al echipei. Detalii: MC român în Londra.',
            faq_q5: 'Ce servicii muzicale sunt disponibile pentru botezuri românești în UK?',
            faq_a5_before: 'Pentru botezuri românești în UK oferim DJ, vocale live, MC și, unde este nevoie, sunet și lumină. Vezi ',
            faq_a5_link: 'botez românesc în Londra și UK',
            faq_a5_after: '; detaliile se stabilesc pe WhatsApp, în funcție de locație și program.',
            faq_a5: 'Pentru botezuri românești în UK: DJ, vocale live, MC, sunet și lumină. Pagină dedicată botez românesc UK.',
            faq_q6: 'KAT Team Events oferă o formație live?',
            faq_a6: 'Nu suntem o orchestră sau o formație tradițională. Suntem o echipă de entertainment: DJ, solistă live și MC. Instrumentiști (saxofon, pian, vioară) pot fi adăugați opțional, la cerere.',
            faq_q7: 'Cum rezervăm pentru data nunții sau a botezului?',
            faq_a7: 'Scrieți-ne pe WhatsApp sau sunați la +44 7590 299765. Confirmăm disponibilitatea și detaliile prin mesaj.',
            faq_q8: 'Lucrați și în România?',
            faq_a8: 'Da. Pe lângă Londra și Anglia, ne deplasăm și la evenimente în România — nuntă, botez și petrecere — cu aceeași echipă și echipament.',
            faq_q9: 'Ce include pachetul Kat Team Events?',
            faq_a9: 'DJ și muzică pentru întreaga seară, solistă live, MC, sunet profesional, lumină și efecte — plus instrumentiști opțional, la cerere.',
            faq_q10: 'Cum vă contactez din România fără număr local?',
            faq_a10: 'Ne puteți suna sau scrie pe WhatsApp la +44 7590 299765 — funcționează pentru apeluri și mesaje internaționale din România sau UK.',
            faq_q11: 'Ce echipament aduceți la locație?',
            faq_a11: 'Sunet profesional (sisteme d&b, mixere Dynacord și SQ5), lumină și efecte, microfoane wireless Shure — plus opțiune de închiriere echipament pentru săli mari.',
            guide_title: 'Despre Kat Team Events',
            guide_lead: 'Informații clare despre cine suntem, ce oferim și cum ne rezervați — pentru nunți românești în Londra, botezuri în UK și evenimente în România.',
            guide_def_heading: 'Ce este Kat Team Events?',
            guide_def_text: 'KAT Team Events este o echipă de entertainment dedicată nunților, botezurilor și evenimentelor private din România și Marea Britanie. DJ Kat, solista Diana Onofrei și maestrul de ceremonii Iulian Arama lucrează împreună, cu sonorizare profesională, lumini și efecte speciale — o singură echipă coordonată.',
            guide_table_caption: 'Servicii Kat Team Events — rezumat',
            guide_th_service: 'Serviciu',
            guide_th_includes: 'Ce include',
            guide_th_areas: 'Zone',
            guide_r1_s: 'DJ',
            guide_r1_i: 'Show pe toată durata evenimentului.',
            guide_r1_a: 'România, Anglia și Uniunea Europeană. Ne deplasăm și în alte țări, la cerere.',
            guide_r2_s: 'Solistă',
            guide_r2_i: 'Momente live cu muzică românească și folclor.',
            guide_r2_a: 'România, Anglia și Uniunea Europeană. Ne deplasăm și în alte țări, la cerere.',
            guide_r3_s: 'Maestru de ceremonii',
            guide_r3_i: 'Interacțiune cu invitații pe toată durata show-ului.',
            guide_r3_a: 'România, Anglia și Uniunea Europeană. Ne deplasăm și în alte țări, la cerere.',
            guide_r4_s: 'Sunet, lumină, efecte',
            guide_r4_i: 'PA profesional d&b audiotechnik\nSchelă de lumini profesională\nHazer\nMașini de fum verticale',
            guide_r4_a: 'România, Anglia și Uniunea Europeană. Ne deplasăm și în alte țări, la cerere.',
            guide_book_heading: 'Cum rezervați Kat Team Events',
            guide_book_1_title: 'Contactați-ne',
            guide_book_1_before: 'Ne puteți scrie pe ',
            guide_book_1_link: 'WhatsApp',
            guide_book_1_mid_fb: ' sau ',
            guide_book_1_fb: 'Facebook',
            guide_book_1_mid_email: ', ne puteți trimite un e-mail la ',
            guide_book_1_email: 'info@katteamevents.com',
            guide_book_1_mid_phone: ' sau ne puteți suna la ',
            guide_book_1_phone: '+44 7590 299765',
            guide_book_1_end: '.',
            guide_book_2: 'Trimiteți data, locația și tipul evenimentului (nuntă, botez, petrecere).',
            guide_book_3: 'Confirmăm disponibilitatea și detaliile prin WhatsApp.',
            site_updated: 'Ultima actualizare: iunie 2026',
            footer_tagline: 'DJ • LIVE VOCALS • MC',
            footer_places: 'Londra · Regatul Unit · România',
            footer_nav_heading: 'Linkuri rapide',
            footer_contact_heading: 'Contact',
            footer_link_home: 'Acasă',
            footer_link_team: 'Echipa',
            footer_link_gallery: 'Galerie',
            footer_link_services: 'Servicii',
            footer_link_faq: 'FAQ',
            footer_link_booking: 'Verifică disponibilitatea',
            footer_link_wedding_london: 'Nuntă Londra',
            footer_link_dj_london: 'DJ Londra',
            footer_link_singer_london: 'Solistă',
            footer_link_christening_uk: 'Botez UK',
            footer_link_mc_london: 'MC',
            footer_link_privacy: 'Confidențialitate',
            footer_link_cookies: 'Cookie-uri',
            footer_category: 'Servicii pentru nunți',
            footer_areas: 'Zone: Suceava, România · Londra, Anglia · Regatul Unit',
            footer_text: 'Kat Team Events – Facem din sărbătoarea ta un moment de neuitat.',
            title: 'KAT Team Events | Echipă entertainment românesc Londra și UK | DJ, solistă, MC',
            description: 'Echipă de entertainment pentru românii din Londra și UK: DJ Kat, solistă Diana Onofrei, MC Iulian Arama, sunet și lumină. Nunți, botezuri și evenimente. WhatsApp.',
            keywords: 'echipă entertainment Londra, entertainment românesc UK, DJ român Londra, solistă română Londra, MC român Londra, nuntă românească Londra, KAT Team Events',
            schemaBusinessDescription: 'Echipă de entertainment pentru românii din Londra și UK: DJ Kat, solistă Diana Onofrei, MC Iulian Arama, sunet și lumină. Nunți, botezuri și evenimente, cu acoperire și în România.',
            schemaWebsiteDescription: 'Echipă de entertainment pentru românii din Londra și UK — DJ, solistă live și MC pentru nunți și evenimente.',
            ogImageAlt: 'Kat Team Events — moment de dans la un eveniment'
        },
        en: {
            skip: 'Skip to main content',
            nav_home: 'Home',
            nav_artists: 'Artists',
            nav_gallery: 'Gallery',
            nav_schedule: 'Book',
            nav_offer: 'What We Offer',
            nav_contact: 'Contact',
            logo_aria: 'Kat Team Events – Home',
            nav_aria: 'Main navigation',
            sound_hint: 'Sound on/off',
            sound_activate: 'Tap to enable sound',
            sound_activate_aria: 'Enable background music',
            reviews_fab_aria: 'Reviews and recommendations',
            reviews_fab_label: 'Reviews',
            mobile_cta: 'Book now',
            mobile_call: 'Call',
            mobile_call_aria: 'Call on WhatsApp',
            wa_fab_aria: 'Contact KAT Team on WhatsApp',
            hero_h1: 'Entertainment team for Romanian weddings and events in London',
            hero_meta: 'DJ · Singer · MC · Wedding & Baptism · Romania & England',
            hero_tagline: 'We are a dedicated entertainment team for weddings, christenings and private events in Romania and the United Kingdom. We combine music, live artistry and professionalism to create special moments tailored to each celebration.',
            hero_services: 'DJ · Live singer · Master of Ceremonies · Professional sound · Lighting and special effects — all in one team.',
            hero_cta_availability: 'CHECK AVAILABILITY',
            hero_cta_watch: 'WATCH THE SHOW',
            hero_scroll_aria: 'Discover more',
            hero_scroll_label: 'Scroll',
            trust_strip_aria: 'Reviews and recommendations',
            trust_strip_label: 'Client recommendations',
            trust_strip_google: 'Google review',
            trust_strip_facebook: 'Facebook reviews',
            trust_strip_reviews: 'Read recommendations',
            why_eyebrow: 'WHY KAT?',
            why_title_1: 'More than music.',
            why_title_2: 'An experience.',
            why_lead: 'From the most emotional moments to the last dance, we deliver a complete experience — music, live vocals, professional hosting and production, coordinated for your event in Romania or the United Kingdom.',
            why_lead_2: '',
            meet_eyebrow: 'MEET THE TEAM',
            meet_title: 'The People Behind the Energy',
            meet_lead: 'DJ Kat, Diana Onofrei and Iulian Arama — music, live vocals and Master of Ceremonies in one coordinated team for weddings, christenings and private events.',
            tags_title: 'Services & areas',
            tags_services_label: 'Services',
            chips_aria: 'Kat Team Events services',
            chip_dj: 'DJ',
            chip_singer: 'Singer',
            chip_mc: 'MC',
            chip_wedding: 'Wedding',
            chip_baptism: 'Baptism',
            chip_party: 'Party',
            chip_ro: 'Romania',
            chip_uk: 'UK',
            chip_london: 'England',
            region_chips_heading: 'Areas in Romania',
            region_chips_lead: 'DJ, singer and MC for weddings and baptisms — we travel to your venue in the cities and regions below.',
            region_uk_heading: 'UK / England',
            welcomeLine: 'Welcome to our world',
            enjoyLine: 'Enjoy',
            intro1: 'For availability and bookings, ',
            intro_link: 'message the team on WhatsApp',
            intro2: '.',
            hub_nav_aria: 'London service pages',
            hub_link_wedding: 'Romanian wedding music in London',
            hub_link_dj: 'Romanian DJ in London — DJ Kat',
            hub_link_singer: 'Romanian singer in London — Diana Onofrei',
            footer_link_wedding_london: 'London wedding',
            video_aria: 'Kat Team Events promo',
            artist_back_to_gallery: '← Back to Artists',
            artist_open_profile: 'View profile',
            artist_watch: 'WATCH PERFORMANCE',
            jump_aria: 'Jump to artist',
            artist_singer_btn: 'Singer',
            artist_role_dj: 'DJ',
            artist_role_singer: 'Live Singer',
            artist_role_mc: 'Master of Ceremonies',
            dj_alt: 'DJ Kat at the decks',
            dj_text: 'With more than 25 years in the music industry, DJ Kat combines passion for music, professionalism and an instinct for reading the room. From heartfelt moments to high-energy party sets, he creates the right atmosphere for every event.',
            diana_alt: 'Diana Onofrei singing',
            diana_text: 'With an expressive voice and a varied repertoire, Diana brings elegance, emotion and energy to every event. Her live performances help create special moments that suit the mood and your guests.',
            iulian_alt: 'Iulian Arama, Master of Ceremonies',
            iulian_text: 'Charismatic and spontaneous, Iulian steers the key moments of your event, keeps the atmosphere alive and involves guests with natural humour. Through his stage presence and interaction with the audience, he helps the whole celebration run smoothly.',
            gallery_title: 'Real Events. Real Energy.',
            gallery_eyebrow: 'MOMENTS THAT MATTER',
            gallery_lead_new: 'A glimpse into the atmosphere, people and unforgettable moments created at KAT Team Events.',
            gallery_lead_emphasis: 'Real wedding moments',
            gallery_lead: " — candid scenes from celebrations we've brought to life with couples and guests.",
            gallery_alt1: 'Kat Team Events at a party',
            gallery_alt2: 'Event atmosphere',
            gallery_alt3: 'Kat Team together',
            gallery_alt4: 'Celebration moment',
            gallery_video1: 'Diana wedding video',
            gallery_video2: 'Slide show Gabi',
            reviews_title: 'Recommendations',
            reviews_lead: 'Were you at an event with us? A short review helps future couples find us — and means the world to our team.',
            reviews_featured_title: 'What our clients say',
            reviews_featured_sub: 'Latest recommendations on Facebook',
            reviews_featured_view_all: 'View all recommendations on Facebook',
            reviews_invite: 'Tell us how the music, live singer, MC and atmosphere felt on the night. A few sentences is enough — thank you!',
            reviews_fb_label: 'Leave a review on Facebook',
            reviews_fb_hint: 'Recommendations from couples and guests',
            reviews_google_prompt: 'Your feedback means a lot to us. If you\'ve experienced a KAT event, we\'d appreciate your Google review.',
            reviews_google_label: 'Leave us a Google Review',
            reviews_google_hint: 'Official review on Google Business Profile',
            reviews_fab_google_aria: 'Leave us a Google Review',
            artist_video_play: 'Play video',
            reviews_note_before: "Can't leave a review right now? Message us on ",
            reviews_note_after: " — we're happy to share your recommendation (with your permission).",
            schedule_eyebrow: 'READY TO CELEBRATE?',
            schedule_title: 'Check Availability',
            schedule_lead: 'Planning an event? Get in touch with our team directly on WhatsApp to check availability and discuss your requirements.',
            schedule_booking_notice: 'Online booking requests are temporarily unavailable. For availability, please use WhatsApp (+44 7590 299765) — we will reply as soon as we can.',
            schedule_wa_cta: 'Chat on WhatsApp',
            schedule_wa_cta_aria: 'Chat on WhatsApp',
            schedule_fb_cta: 'Facebook',
            schedule_fb_cta_aria: 'Contact us on Facebook',
            schedule_email_cta: 'Email',
            schedule_email_cta_aria: 'Email us at info@katteamevents.com',
            schedule_phone_cta: 'Phone',
            schedule_phone_cta_aria: 'Call us on +44 7590 299765',
            offer_title: 'Everything Your Event Needs',
            offer_eyebrow: 'WHAT WE DO',
            offer_lead: 'One team. Music, entertainment and production — perfectly coordinated. Use the links below for wedding, DJ or singer pages in London.',
            offer_view_equipment: 'VIEW TECHNICAL EQUIPMENT',
            offer_hide_equipment: 'HIDE TECHNICAL EQUIPMENT',
            offer_tab_event: 'Your Event',
            offer_tab_equipment: 'Equipment Rental',
            offer_s1_title: 'DJ & Music',
            offer_s1_desc: 'Music tailored to your event, from the first song to the final dance.',
            offer_s2_title: 'Live Vocals',
            offer_s2_desc: 'Live performance that brings emotion and energy to the biggest moments.',
            offer_s3_title: 'MC & Hosting',
            offer_s3_desc: 'Professional hosting that keeps the event flowing and your guests engaged.',
            offer_s4_title: 'Professional Sound',
            offer_s4_desc: 'Powerful, clear and reliable sound designed for your venue and event size.',
            offer_s5_title: 'Lighting & Effects',
            offer_s5_desc: 'Lighting and effects that transform the atmosphere and elevate the experience.',
            offer_s6_title: 'Extra Entertainment',
            offer_s6_desc: 'Additional entertainment options — including live instrumentalists — to make your event truly personal.',
            offer_equipment_lead: 'Audio systems D&b Y10P, VG subs, M4 monitors, E9, Dynacord and SQ5 mixers, Shure UR4D microphones with Beta 58 capsules, Shure PSM300 in-ear monitors, lighting truss, LED curtains, vertical smoke machines and hazers.',
            offer_equipment_s1_title: 'Professional sound system',
            offer_equipment_s1_desc: 'D&b speakers, VG subs, M4 and E9 monitors, plus Dynacord and SQ5 mixers, configured according to the size and acoustics of your venue.',
            offer_equipment_s2_title: 'Lights & effects',
            offer_equipment_s2_desc: 'Lighting truss, LED curtains, projectors and special effects with vertical smoke machines and hazers for a complete show.',
            offer_equipment_s3_title: 'Microphones & monitoring',
            offer_equipment_s3_desc: 'Wireless Shure UR4D microphones with Beta 58 capsules and Shure PSM300 in-ear monitors for artists, presenters and live moments.',
            where_eyebrow: 'WHERE WE PERFORM',
            where_title: 'Romania & United Kingdom',
            where_lead: 'Bringing music, live entertainment and unforgettable event experiences to clients across Romania and the UK.',
            where_ro_title: 'Romania',
            where_ro_desc: 'We travel to your venue for weddings, baptisms and parties — with the full team.',
            where_ro_avail: 'Romania-wide availability',
            where_uk_title: 'United Kingdom',
            where_uk_desc: 'Romanian weddings, baptisms and events in London and across England — based in London.',
            where_uk_avail: 'UK availability',
            where_uk_place_england: 'England',
            where_uk_place_london: 'London',
            where_type_weddings: 'Weddings',
            where_type_baptisms: 'Baptisms',
            where_type_private: 'Private Events',
            where_type_celebrations: 'Celebrations',
            where_type_romanian: 'Romanian Events',
            where_cta: 'CHECK AVAILABILITY',
            contact_eyebrow: 'CONTACT',
            contact_title: "Let's Talk About Your Event",
            contact_intro: "Have a date in mind? We'd love to hear from you.",
            contact_cta_wa: 'WHATSAPP',
            contact_cta_call: 'CALL US',
            contact_locations: 'London · United Kingdom · Romania',
            contact_social_ig_aria: 'Kat Team Events on Instagram',
            contact_social_fb_aria: 'Kat Team Events on Facebook',
            contact_reach: 'Reach us',
            contact_phone_note: 'Phone and WhatsApp (+44) — available from Romania and the UK.',
            contact_ro_title: 'Romania',
            contact_ro_text: 'Weddings, baptisms and parties across Romania — we travel to your venue with live music, DJ, MC, sound and lighting for halls or private events.',
            contact_uk_title: 'UK / England',
            contact_uk_text: 'Weddings and events across England. Our base is in London — see the map below.',
            map_title: 'Map: 25 Colindeep Lane, London',
            faq_eyebrow: 'FAQ',
            faq_title: 'Frequently Asked Questions',
            faq_lead: 'Everything you need to know before booking KAT Team Events.',
            faq_q1: 'Where can I find a Romanian DJ in London?',
            faq_a1_before: 'For a Romanian DJ in London, DJ Kat\'s dedicated page has full details: ',
            faq_a1_link: 'Romanian DJ in London — DJ Kat',
            faq_a1_after: '. KAT Team Events is the full team (DJ, singer, MC) based in London. WhatsApp +44 7590 299765 for availability.',
            faq_a1: 'For a Romanian DJ in London, see the dedicated DJ Kat page (katteamevents.com/dj-roman-londra/). KAT Team Events is the full team (DJ, singer, MC) in London. WhatsApp: +44 7590 299765.',
            faq_q2: 'Can I hire a Romanian singer for my London wedding?',
            faq_a2_before: 'Yes. Diana Onofrei is the team\'s live vocalist — pop, blues and traditional. More on ',
            faq_a2_link: 'Romanian singer in London',
            faq_a2_after: '.',
            faq_a2: 'Yes. Diana Onofrei is the live vocalist — pop, blues and traditional. Details: katteamevents.com/solista-romana-londra/.',
            faq_q3: 'Can I have a DJ and a live singer at the same event?',
            faq_a3_before: 'Yes. KAT Team Events is one integrated team: DJ Kat, Diana Onofrei and MC Iulian Arama. The wedding package is on ',
            faq_a3_link: 'Romanian wedding music in London',
            faq_a3_after: '.',
            faq_a3: 'Yes. Integrated team DJ Kat, Diana Onofrei and Iulian Arama. Wedding package: katteamevents.com/nunta-romaneasca-londra/.',
            faq_q4: 'Do you offer a Romanian MC for weddings and baptisms?',
            faq_a4_before: 'Yes. Iulian Arama is the team\'s Master of Ceremonies. See ',
            faq_a4_link: 'Romanian MC in London',
            faq_a4_after: ' for how he works within the coordinated KAT Team Events package.',
            faq_a4: 'Yes. Iulian Arama is the team MC. Details on the Romanian MC in London page.',
            faq_q5: 'What music services are available for Romanian baptisms in the UK?',
            faq_a5_before: 'For Romanian baptisms in the UK we provide DJ, live vocals, MC and professional sound and lighting where needed. See ',
            faq_a5_link: 'Romanian christening entertainment in the UK',
            faq_a5_after: '; details are agreed on WhatsApp based on venue and programme.',
            faq_a5: 'Romanian baptisms in the UK: DJ, live vocals, MC, sound and lighting. Dedicated christening page on the site.',
            faq_q6: 'Does KAT Team Events offer a live band?',
            faq_a6: 'We are not a traditional orchestra or live band. We are an entertainment team: DJ, live vocalist and MC. Instrumentalists (saxophone, piano, violin) can be added on request.',
            faq_q7: 'How do we book Kat Team Events for our wedding or baptism date?',
            faq_a7: 'Message us on WhatsApp or call +44 7590 299765. We confirm availability and details by message.',
            faq_q8: 'Do you also work in Romania?',
            faq_a8: 'Yes. Alongside London and England, we travel to events in Romania — weddings, baptisms and parties — with the same team and equipment.',
            faq_q9: 'What does the Kat Team Events package include?',
            faq_a9: 'DJ and music for the whole event, live singer, MC, professional sound, lighting and effects — plus optional instrumentalists on request.',
            faq_q10: 'How do I contact you from Romania without a local number?',
            faq_a10: 'Call or message us on WhatsApp at +44 7590 299765 — it works for international calls and messages from Romania or the UK.',
            faq_q11: 'What equipment do you bring to the venue?',
            faq_a11: 'Professional sound (d&b systems, Dynacord and SQ5 mixers), lighting and effects, Shure wireless microphones — plus optional equipment hire for large halls.',
            guide_title: 'About Kat Team Events',
            guide_lead: 'Clear facts about who we are, what we offer and how to book — for Romanian weddings in London, baptisms in the UK and events in Romania.',
            guide_def_heading: 'What is Kat Team Events?',
            guide_def_text: 'KAT Team Events is a dedicated entertainment team for weddings, christenings and private events in Romania and the United Kingdom. DJ Kat, live singer Diana Onofrei and Master of Ceremonies Iulian Arama work together with professional sound, lighting and special effects — one coordinated team.',
            guide_table_caption: 'Kat Team Events services — summary',
            guide_th_service: 'Service',
            guide_th_includes: 'What\'s included',
            guide_th_areas: 'Areas',
            guide_r1_s: 'DJ & music',
            guide_r1_i: 'Full-evening music from emotional moments to the dance floor',
            guide_r1_a: 'Romania, England',
            guide_r2_s: 'Live singer',
            guide_r2_i: 'Diana Onofrei — pop, blues, traditional',
            guide_r2_a: 'Romania, England',
            guide_r3_s: 'Master of Ceremonies',
            guide_r3_i: 'Iulian Arama — announcements, flow, guest engagement',
            guide_r3_a: 'Romania, England',
            guide_r4_s: 'Sound, lights, effects',
            guide_r4_i: 'Professional PA, room lighting, smoke and CO2',
            guide_r4_a: 'Romania, England',
            guide_book_heading: 'How to book Kat Team Events',
            guide_book_1_title: 'Contact us',
            guide_book_1_before: 'Message us on ',
            guide_book_1_link: 'WhatsApp',
            guide_book_1_mid_fb: ' or ',
            guide_book_1_fb: 'Facebook',
            guide_book_1_mid_email: ', email us at ',
            guide_book_1_email: 'info@katteamevents.com',
            guide_book_1_mid_phone: ' or call ',
            guide_book_1_phone: '+44 7590 299765',
            guide_book_1_end: ', to check availability.',
            guide_book_2: 'Send your date, venue and event type (wedding, baptism, party).',
            guide_book_3: 'We confirm availability and details on WhatsApp.',
            site_updated: 'Last updated: June 2026',
            footer_tagline: 'DJ • LIVE VOCALS • MC',
            footer_places: 'London · United Kingdom · Romania',
            footer_nav_heading: 'Quick links',
            footer_contact_heading: 'Contact',
            footer_link_home: 'Home',
            footer_link_team: 'Team',
            footer_link_gallery: 'Gallery',
            footer_link_services: 'Services',
            footer_link_faq: 'FAQ',
            footer_link_booking: 'Check availability',
            footer_link_wedding_london: 'London wedding',
            footer_link_dj_london: 'DJ London',
            footer_link_singer_london: 'Singer',
            footer_link_christening_uk: 'Christening UK',
            footer_link_mc_london: 'MC',
            footer_link_privacy: 'Privacy',
            footer_link_cookies: 'Cookies',
            footer_category: 'Wedding service',
            footer_areas: 'Areas: Suceava, Romania · London, England · United Kingdom',
            footer_text: 'Kat Team Events – Making your celebration unforgettable.',
            title: 'KAT Team Events | Romanian entertainment team London & UK | DJ, singer, MC',
            description: 'Entertainment team for Romanians in London and the UK: DJ Kat, live singer Diana Onofrei, MC Iulian Arama, sound and lighting. Weddings, baptisms and events. WhatsApp.',
            keywords: 'Romanian entertainment team London, Romanian events UK, Romanian DJ London, Romanian singer London, Romanian MC London, Romanian wedding London, KAT Team Events',
            schemaBusinessDescription: 'Entertainment team for Romanians in London and the UK: DJ Kat, live singer Diana Onofrei, MC Iulian Arama, sound and lighting. Weddings, baptisms and events, with coverage in Romania too.',
            schemaWebsiteDescription: 'Entertainment team for Romanians in London and the UK — DJ, live vocals and MC for weddings and events.',
            ogImageAlt: 'Kat Team Events — dance floor moment at an event'
        }
    };

    function setMetaTag(name, content) {
        if (!content) {
            var existing = document.querySelector('meta[name="' + name + '"]');
            if (existing) existing.parentNode.removeChild(existing);
            return;
        }
        var meta = document.querySelector('meta[name="' + name + '"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('name', name);
            document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
    }

    function setOgMeta(property, content) {
        if (!content) return;
        var meta = document.querySelector('meta[property="' + property + '"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('property', property);
            document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
    }

    function setOpenGraph(lang) {
        var t = T[lang];
        if (!t) return;
        setOgMeta('og:url', SITE_URL);
        setOgMeta('og:title', t.title);
        setOgMeta('og:description', t.description);
        setOgMeta('og:image', SOCIAL_SHARE_IMAGE);
        setOgMeta('og:image:width', '1200');
        setOgMeta('og:image:height', '630');
        setOgMeta('og:image:alt', t.ogImageAlt || 'Kat Team Events');
        setOgMeta('og:locale', lang === 'ro' ? 'ro_RO' : 'en_GB');
        var canonical = document.getElementById('canonicalLink');
        if (canonical) canonical.setAttribute('href', SITE_URL);
    }

    function setTwitterMeta(lang) {
        var t = T[lang];
        if (!t) return;
        setMetaTag('twitter:title', t.title);
        setMetaTag('twitter:description', t.description);
        setMetaTag('twitter:image', SOCIAL_SHARE_IMAGE);
    }

    function setSchema(lang) {
        var t = T[lang];
        var el = document.getElementById('seoSchema');
        if (!el || !t) return;
        var schema = {
            '@context': 'https://schema.org',
            '@type': 'EntertainmentBusiness',
            '@id': SITE_URL + '#business',
            name: 'Kat Team Events',
            url: SITE_URL,
            image: SITE_IMAGE,
            description: t.schemaBusinessDescription || t.description,
            telephone: SCHEMA_PHONE,
            address: SCHEMA_ADDRESS,
            sameAs: SCHEMA_SAME_AS,
            areaServed: buildAreaServed(),
            additionalType: [
                'https://schema.org/LocalBusiness',
                'https://schema.org/WeddingService'
            ],
            employee: [
                { '@id': SITE_URL + '#dj-kat' },
                { '@id': SITE_URL + '#diana-onofrei' },
                { '@id': SITE_URL + '#iulian-arama' }
            ],
            contactPoint: [{
                '@type': 'ContactPoint',
                telephone: SCHEMA_PHONE,
                contactType: 'customer service',
                areaServed: ['GB', 'RO'],
                availableLanguage: ['Romanian', 'English']
            }],
            hasMap: SCHEMA_MAP_URL,
            knowsAbout: lang === 'ro'
                ? ['echipă entertainment Londra', 'entertainment românesc UK', 'nuntă românească Londra', 'solistă română Londra', 'DJ român Londra', 'MC român Londra']
                : ['Romanian entertainment team London', 'Romanian events UK', 'Romanian wedding London', 'Romanian singer London', 'Romanian DJ London', 'Romanian MC London'],
            serviceType: lang === 'ro'
                ? ['DJ', 'Solistă live', 'MC', 'Sunet și lumină evenimente']
                : ['DJ', 'Live vocals', 'MC', 'Event sound and lighting']
        };
        el.textContent = JSON.stringify(schema);
    }

    function setWebsiteSchema(lang) {
        var t = T[lang];
        var el = document.getElementById('websiteSchema');
        if (!el || !t) return;
        el.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Kat Team Events',
            url: SITE_URL,
            inLanguage: lang === 'ro' ? ['ro-RO', 'en-GB'] : ['en-GB', 'ro-RO'],
            description: t.schemaWebsiteDescription || t.description
        });
    }

    function getFaqSchemaAnswer(t, index) {
        var before = t['faq_a' + index + '_before'];
        var link = t['faq_a' + index + '_link'];
        var after = t['faq_a' + index + '_after'];
        if (before != null && link != null && after != null) {
            return before + link + after;
        }
        return t['faq_a' + index];
    }

    function setFaqSchema(lang) {
        var t = T[lang];
        var el = document.getElementById('faqSchema');
        if (!el || !t) return;
        var mainEntity = [];
        for (var i = 1; i <= FAQ_COUNT; i++) {
            var q = t['faq_q' + i];
            var a = getFaqSchemaAnswer(t, i);
            if (!q || !a) continue;
            mainEntity.push({
                '@type': 'Question',
                name: q,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: a
                }
            });
        }
        el.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: mainEntity
        });
    }

    function setMeta(lang) {
        var t = T[lang];
        if (t && t.title) document.title = t.title;
        setMetaTag('description', t && t.description);
        setMetaTag('keywords', t && t.keywords);
        setMetaTag('geo.region', 'GB');
        setMetaTag('geo.placename', 'London');
        setOpenGraph(lang);
        setTwitterMeta(lang);
    }

    function applyServiceHrefs(lang) {
        document.querySelectorAll('[data-i18n-href]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-href');
            var map = SERVICE_HREFS[key];
            if (map && map[lang]) {
                el.setAttribute('href', map[lang]);
            }
        });
    }

    function applyLanguage(lang) {
        if (!T[lang]) lang = 'ro';
        var t = T[lang];
        document.documentElement.lang = lang === 'en' ? 'en-GB' : 'ro';
        setMeta(lang);

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (t[key] == null) return;
            var target = el;
            try {
                if (el.querySelector && el.querySelector('.nav-link-text') && el.closest && el.closest('.site-nav')) {
                    target = el.querySelector('.nav-link-text');
                }
            } catch (err) {}
            target.textContent = t[key];
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-aria');
            if (t[key] != null) el.setAttribute('aria-label', t[key]);
        });

        document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-title');
            if (t[key] != null) el.setAttribute('title', t[key]);
        });

        document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-alt');
            if (t[key] != null) el.setAttribute('alt', t[key]);
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-placeholder');
            if (t[key] != null) el.setAttribute('placeholder', t[key]);
        });

        var mapIframe = document.querySelector('.contact-map iframe');
        if (mapIframe && t.map_title) mapIframe.setAttribute('title', t.map_title);

        document.querySelectorAll('[data-lang]').forEach(function (btn) {
            btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
        });

        applyServiceHrefs(lang);

        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
        try { document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: lang } })); } catch (e) {}
    }

    function init() {
        var lang = 'ro';
        try { lang = localStorage.getItem(STORAGE_KEY) || 'ro'; } catch (e) {}
        if (lang !== 'ro' && lang !== 'en') lang = 'ro';
        applyLanguage(lang);

        var roBtn = document.querySelector('.lang-switcher [data-lang="ro"]');
        var enBtn = document.querySelector('.lang-switcher [data-lang="en"]');
        if (roBtn) roBtn.addEventListener('click', function () { applyLanguage('ro'); });
        if (enBtn) enBtn.addEventListener('click', function () { applyLanguage('en'); });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.KatTeamI18n = T;
})();
