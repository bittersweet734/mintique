const photo = (name) => import.meta.env.BASE_URL + 'destinations/' + name + '.jpg';

export const destinations = [
  { name: 'Palawan', highlight: 'El Nido', airport: 'El Nido (ENI)', image: photo('palawan'), alt: 'Turquoise water between limestone cliffs in El Nido', description: 'Paddle through limestone lagoons and explore Bacuit Bay by boat.' },
  { name: 'Boracay', highlight: 'White Beach', airport: 'Caticlan (MPH)', image: photo('boracay'), alt: 'White Beach in Boracay with palm trees and storm clouds', description: 'Spend the afternoon on White Beach and stay for sunset.' },
  { name: 'Bohol', highlight: 'Chocolate Hills', airport: 'Bohol–Panglao (TAG)', image: photo('bohol'), alt: 'Rounded Chocolate Hills rising above green forest in Bohol', description: 'See the Chocolate Hills in Carmen and make time for Panglao’s beaches.' },
  { name: 'Cebu', highlight: 'Kawasan Falls', airport: 'Mactan–Cebu (CEB)', image: photo('cebu'), alt: 'Turquoise water at Kawasan Falls in Cebu', description: 'Explore Badian’s waterfalls and swim off the coast of Moalboal.' },
  { name: 'Siargao', highlight: 'Coconut Road', airport: 'Sayak (IAO)', image: photo('siargao'), alt: 'A road through coconut palms on Siargao', description: 'Follow palm-lined roads from General Luna to the surf at Cloud 9.' },
  { name: 'Manila', highlight: 'Intramuros', airport: 'Ninoy Aquino (MNL)', image: photo('manila'), alt: 'A street scene in historic Intramuros, Manila', description: 'Walk the streets of Intramuros and stop for a food crawl in Binondo.' },
];
