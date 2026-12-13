

import raven1 from '../assets/media/images/projects/raven/raven1.webp';
import raven2 from '../assets/media/images/projects/raven/raven2.webp';
import raven3 from '../assets/media/images/projects/raven/raven3.webp';

import owl1 from '../assets/media/images/projects/owl/owl1.webp';
import owl2 from '../assets/media/images/projects/owl/owl2.webp';
import owl3 from '../assets/media/images/projects/owl/owl3.webp';
import owl4 from '../assets/media/images/projects/owl/owl4.webp';
import owl5 from '../assets/media/images/projects/owl/owl5.webp';
import owl6 from '../assets/media/images/projects/owl/owl6.webp';

import chicken1 from '../assets/media/images/projects/chickens/chickens1.webp';
import chicken2 from '../assets/media/images/projects/chickens/chickens2.webp';
import chicken3 from '../assets/media/images/projects/chickens/chickens3.webp';
import chicken4 from '../assets/media/images/projects/chickens/chickens4.webp';
import chicken5 from '../assets/media/images/projects/chickens/chickens5.webp';
import chicken6 from '../assets/media/images/projects/chickens/chickens6.webp';

import hawk1 from '../assets/media/images/projects/hawk/hawk1.webp';
import hawk2 from '../assets/media/images/projects/hawk/hawk2.webp';

import cow1 from '../assets/media/images/projects/cow/cow1.webp';
import cow2 from '../assets/media/images/projects/cow/cow2.webp';
import cow3 from '../assets/media/images/projects/cow/cow3.webp';
import cow4 from '../assets/media/images/projects/cow/cow4.webp';
import cow6 from '../assets/media/images/projects/cow/cow6.webp';
import cow7 from '../assets/media/images/projects/cow/cow7.webp';

import bamse1 from '../assets/media/images/projects/bamse/bamse1.webp';
import bamse2 from '../assets/media/images/projects/bamse/bamse2.webp';
import bamse2a from '../assets/media/images/projects/bamse/bamse2a.webp';
import bamse3 from '../assets/media/images/projects/bamse/bamse3.webp';

import church1a from '../assets/media/images/projects/church/church1a.webp';
import church2 from '../assets/media/images/projects/church/church2.webp';
import church3 from '../assets/media/images/projects/church/church3.webp';
import church4a from '../assets/media/images/projects/church/church4a.webp';


import lamp1a from '../assets/media/images/projects/lamp/lamp1a.webp';
import lamp2 from '../assets/media/images/projects/lamp/lamp2.webp';
import lamp3a from '../assets/media/images/projects/lamp/lamp3a.webp';

import rakel1 from '../assets/media/images/projects/rakel/web_rakel1a.webp';
import rakel2 from '../assets/media/images/projects/rakel/web_rakel2a.webp';
import rakel3 from '../assets/media/images/projects/rakel/web_rakel3a.webp';
import rakel4 from '../assets/media/images/projects/rakel/web_rakel4a.webp';

import fairytale1 from '../assets/media/images/projects/fairytale/fairytale1.png';
import fairytale2 from '../assets/media/images/projects/fairytale/fairytale2.png';
import fairytale3 from '../assets/media/images/projects/fairytale/fairytale3.png';
import fairytale4 from '../assets/media/images/projects/fairytale/fairytale4.png';

import popupCrow1 from '../assets/media/images/projects/popupCrow/popupCrow1.png';
import popupCrow2 from '../assets/media/images/projects/popupCrow/popupCrow2.png';
import popupCrow3 from '../assets/media/images/projects/popupCrow/popupCrow3.png';
import popupCrow4 from '../assets/media/images/projects/popupCrow/popupCrow4.png';
import popupCrow5 from '../assets/media/images/projects/popupCrow/popupCrow5.png';
import popupCrow6 from '../assets/media/images/projects/popupCrow/popupCrow6.png';
import popupCrow7 from '../assets/media/images/projects/popupCrow/popupCrow7.png';
import popupCrow8 from '../assets/media/images/projects/popupCrow/popupCrow8.png';

import speechBubble1 from '../assets/media/images/projects/speechBubble/speechBubble1.png';
import speechBubble2 from '../assets/media/images/projects/speechBubble/speechBubble2.png';
import speechBubble3 from '../assets/media/images/projects/speechBubble/speechBubble3.png';

const sculptureData = [
  {
    id: 10,
    img: popupCrow1,
    images: [
      { src: popupCrow1, focal: "center" },
      { src: popupCrow2, focal: "center" },
      { src: popupCrow3, focal: "top" },
      { src: popupCrow4, focal: "center" },
      { src: popupCrow5, focal: "center" },
      { src: popupCrow6, focal: "center" },
      { src: popupCrow7, focal: "top" },
      { src: popupCrow8, focal: "top" }
    ],
    title: 'Pop-up kråkan',
    description: 'En interaktiv skulptur som kan pop-up i olika miljöer.',
    year: '2026',
    location: 'Vindeln, Sweden',
    dimensions: '4m x 2m',
    material: 'Furu',
  },
  {
    id: 11,
    img: fairytale1,
    images: [
      { src: fairytale1, focal: "center" },
      { src: fairytale2, focal: "center" },
      { src: fairytale3, focal: "center" },
      { src: fairytale4, focal: "center" }
    ],
    title: 'Sagogläntan',
    description: 'En serie skulpturer inspirerade av sagor och myter.',
    year: 2026,
    location: 'Vindeln, Sweden',
    dimensions: 'Olika storlekar',
    material: 'Furu',
  },
  {
    id: 12,
    img: speechBubble1,
    images: [
      { src: speechBubble1, focal: "center" },
      { src: speechBubble2, focal: "center" },
      { src: speechBubble3, focal: "center" }
    ],
    title: 'Förskolan Pratbubblan',
    description: 'Vindelns förskola Pratbubblan har fått en ny skulptur som pryder deras gård.',
    year: '2026',
    location: 'Vindeln',
    dimensions: 'Olika storlekar',
    material: 'Furu',
  },
  {
    id: 1,
    img: raven3,
      images: [
    { src: raven3, focal: "top" },
    { src: raven2, focal: "bottom" },
    { src: raven1, focal: "top" }
  ],
    title: 'Hugin och Munin',
    description: 'En rolig beställning från LApland Guesthouse i Kangos',

    year: 2016,
    location: 'Kangos, Sweden',
    dimensions: 'Skala 1:1',
    material: 'Furu',
  },
  {
    id: 2,
    img: owl2,
    images: [
    { src: owl5, focal: "top" },
    { src: owl2, focal: "center" },
    { src: owl4, focal: "center" },
    { src: owl3, focal: "center" },
    { src: owl1, focal: "center" },
    { src: owl6, focal: "center" }
  ],
    title: 'Lappugglan',
    description: 'En beställning från Lapland guesthouse i Kangos',

    year: 2016,
    location: 'KAngos, Sweden',
    dimensions: 'Skala 1:1',
    material: 'Furu',
  },
  {
    id: 3,
    img: chicken1,
    images: { chicken1, chicken2, chicken3, chicken4, chicken5, chicken6 },
    title: 'Bjurholmshönor',
    description: 'Örnskoldsviks museum beställde ett gäng hönor som var med på utsällningen Titta en fågel! ',
    year: 2022,
    location: 'Örnsköldsvik, Sweden',
    dimensions: 'Skala 1:1',
    material: 'Pine Wood',
  },
  {
    id: 4,
    img: hawk1,
    images: { hawk1, hawk2 },
    title: 'Ormvråk',
    description: 'En av våra första skulpturer till en privatperson som ville föreviga ett minne av ett möte med en ormvråk',
    year: 2015,
    location: 'Skivsjö, Sweden',
    dimensions: 'Skala 1:1',
    material: 'Furu',
  },
  {
    id: 5,
    img: cow6,
    images: [
      { src: cow1, focal: "center" },
      { src: cow2, focal: "center" },
      { src: cow3, focal: "center" },
      { src: cow4, focal: "top" },
      { src: cow6, focal: "center" },
      { src: cow7, focal: "top" }
    ],
    title: 'Gullblom',
    description: 'Vindelns hembygdsförening utvecklar sin verksamhet med att skapa miljöer som tar besökaren tillbaka i tiden. Vi skulpterade en ko i naturlig storlek som nu står i deras ladugård.',
    year: 2023,
    location: 'Vindeln, Sweden',
    dimensions: 'Skala 1:1',
    material: 'Furu',
  },
  {
    id: 6,
    img: bamse2a,
    images: [
      { src: bamse2a, focal: "top" },
      { src: bamse1, focal: "top" },
      { src: bamse3, focal: "center" }
    ],
    title: 'Bamse, Världens starkaste björn',
    description: 'Privat beställning till en privatperson',
    year: 2017,
    focal: 'top',
    location: 'Vindeln, Sweden',
    dimensions: 'Skala 1:1',
    material: 'Furu',
  },
  {
    id: 7,
    img: church3,
    images: [
      { src: church4a, focal: "center" },
      { src: church1a, focal: "center" },
      { src: church2, focal: "center" },
      { src: church3, focal: "center" }
    ],
    title: 'Kyrkspiran',
    description: 'Ett spännande och lärorikt projekt för Vindelns församling. Vi restaurerade en kyrkspira som nu pryder Vindelns kyrka.',
    year: 2018,
    location: 'Vindeln, Sweden',
    dimensions: '3.8m x 2.4m',
    material: 'Furu',
  },
  {
    id: 8,
    img: lamp1a,
    images: { lamp1a, lamp2, lamp3a},
    title: 'Lampor',
    description: 'Vi har alltid varit nyfikna på hur belysning kan förändra en miljö. Därför har vi skapat en serie lampor som vi säljer.',
    year: 2018,
    location: 'Vindeln, Sweden',
    dimensions: 'Olika storlekar',
    material: 'Björk',
  },
  {
    id: 9,
    img: rakel1,
    images: { rakel1, rakel2, rakel3, rakel4 },
    title: 'Tavlor av Rakel',
    description: 'Rakel målade en serie tavlor med olika skatmotiv som vi ställde ut på en utställning på Sjungaregården i Granö.',
    year: 2018,
    location: 'Vindeln, Sweden',
    dimensions: '2.4m x 2.4m',
    material: 'Akryl på Canvas',
  }
];

export default sculptureData;
