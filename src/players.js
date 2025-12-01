import messi from './assets/messi.svg';
import mbappe from './assets/mbappe.svg';
import rapinoe from './assets/rapinoe.svg';
import vandijk from './assets/vandijk.svg';

const players = [
  {
    id: 'messi',
    name: 'Lionel Messi',
    team: 'Inter Miami',
    nationality: 'Argentina',
    jerseyNumber: 10,
    age: 37,
    image: messi,
    remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Lionel_Messi_20180626.jpg'
  },
  {
    id: 'mbappe',
    name: 'Kylian Mbappé',
    team: 'Paris Saint-Germain',
    nationality: 'France',
    jerseyNumber: 7,
    age: 26,
    image: mbappe,
    remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/6/66/Kylian_Mbapp%C3%A9_in_March_2019.jpg'
  },
  {
    id: 'rapinoe',
    name: 'Megan Rapinoe',
    team: 'OL Reign',
    nationality: 'United States',
    jerseyNumber: 15,
    age: 40,
    image: rapinoe,
    remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/6/63/Megan_Rapinoe_2019.jpg'
  },
  {
    id: 'vandijk',
    name: 'Virgil van Dijk',
    team: 'Liverpool',
    nationality: 'Netherlands',
    jerseyNumber: 4,
    age: 33,
    image: vandijk,
    remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/9/9c/Virgil_van_Dijk_at_Liverpool%2C_2020.jpg'
  }
];

export default players;
