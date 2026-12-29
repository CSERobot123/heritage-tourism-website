import deekshabhoomiImage from "../assets/places/deekshabhoomi.jpg";
import lonarImage from "../assets/places/lonar.jpg";
import tadobaImage from "../assets/places/tadoba.jpg";
import gawilgarhImage from "../assets/places/gawilgarh.jpg";
import ramtekImage from "../assets/places/ramtek.jpg";
import sevagramImage from "../assets/places/sevagram.jpg";
import markandaImage from "../assets/places/markanda.jpg";
import penchImage from "../assets/places/pench.jpg";


export const places = [
  {
    id: 1,
    name: "Deekshabhoomi",
    district: "Nagpur",
    category: "Culture",
    rating: 4.8,
    image:deekshabhoomiImage,
    shortDescription:
      "A significant cultural and historical landmark of Nagpur known for its peaceful atmosphere and architectural importance.",
    description:
      "Deekshabhoomi is one of the most important cultural landmarks of Nagpur. The monument is associated with the Buddhist movement and attracts visitors interested in history, culture and architecture.",
    highlights: [
      "Important cultural landmark",
      "Peaceful environment",
      "Distinctive architecture",
      "Major attraction in Nagpur"
    ],
    coordinates: {
      lat: 21.1328,
      lng: 79.0827
    }
  },

  {
    id: 2,
    name: "Lonar Crater Lake",
    district: "Buldhana",
    category: "Nature",
    rating: 4.7,
    image:lonarImage,
    shortDescription:
      "A remarkable crater lake surrounded by forest, temples and geological landscapes.",
    description:
      "Lonar is one of the most fascinating natural attractions in the Vidarbha region. The crater landscape, lake ecosystem and surrounding heritage make it an excellent destination for nature and history enthusiasts.",
    highlights: [
      "Unique crater landscape",
      "Forest surroundings",
      "Ancient temples nearby",
      "Geological importance"
    ],
    coordinates: {
      lat: 19.9762,
      lng: 76.507
    }
  },

  {
    id: 3,
    name: "Tadoba-Andhari Tiger Reserve",
    district: "Chandrapur",
    category: "Wildlife",
    rating: 4.9,
    image:tadobaImage,
    shortDescription:
      "A renowned wildlife destination offering forests, biodiversity and memorable safari experiences.",
    description:
      "Tadoba-Andhari Tiger Reserve is one of the most well-known wildlife destinations in Maharashtra. Its forests support a diverse range of wildlife and make the region an important destination for nature lovers.",
    highlights: [
      "Wildlife safaris",
      "Tiger habitat",
      "Rich biodiversity",
      "Forest landscapes"
    ],
    coordinates: {
      lat: 20.25,
      lng: 79.35
    }
  },

  {
    id: 4,
    name: "Gawilgarh Fort",
    district: "Amravati",
    category: "Forts",
    rating: 4.6,
    image: gawilgarhImage,
    shortDescription:
      "A historic hill fort surrounded by the scenic landscapes of the Satpura region.",
    description:
      "Gawilgarh Fort is a historic fort located in the Satpura landscape. The fort combines historical significance with scenic surroundings and is an interesting destination for heritage explorers.",
    highlights: [
      "Historic fortification",
      "Hilltop location",
      "Scenic landscapes",
      "Rich regional history"
    ],
    coordinates: {
      lat: 21.408,
      lng: 77.257
    }
  },

  {
    id: 5,
    name: "Ramtek Fort",
    district: "Nagpur",
    category: "Forts",
    rating: 4.7,
    image: ramtekImage,
    shortDescription:
      "A historic hill destination combining fort architecture, temples and panoramic views.",
    description:
      "Ramtek is known for its historic and religious importance. The hilltop setting provides visitors with a combination of heritage architecture, temples and scenic views.",
    highlights: [
      "Hilltop heritage",
      "Temple architecture",
      "Panoramic views",
      "Historical significance"
    ],
    coordinates: {
      lat: 21.3956,
      lng: 79.327
    }
  },

  {
    id: 6,
    name: "Sevagram",
    district: "Wardha",
    category: "Culture",
    rating: 4.6,
    image: sevagramImage,
    shortDescription:
      "A culturally significant destination connected with India's modern history and rural heritage.",
    description:
      "Sevagram offers visitors an opportunity to explore an important chapter of India's modern history while experiencing a peaceful rural environment.",
    highlights: [
      "Historical significance",
      "Cultural experience",
      "Peaceful surroundings",
      "Educational destination"
    ],
    coordinates: {
      lat: 20.733,
      lng: 78.661
    }
  },

  {
    id: 7,
    name: "Markanda Temple",
    district: "Gadchiroli",
    category: "Temples",
    rating: 4.5,
    image: markandaImage,
    shortDescription:
      "An architectural heritage site known for its historic temple structures.",
    description:
      "Markanda is known for its temple architecture and cultural heritage. It is a fascinating destination for visitors interested in traditional architecture and history.",
    highlights: [
      "Temple architecture",
      "Cultural heritage",
      "Historic surroundings",
      "Photography opportunity"
    ],
    coordinates: {
      lat: 20.105,
      lng: 79.995
    }
  },

  {
    id: 8,
    name: "Pench Landscape",
    district: "Nagpur",
    category: "Wildlife",
    rating: 4.7,
    image: penchImage,
    shortDescription:
      "Forests, wildlife and natural landscapes make this region attractive for nature lovers.",
    description:
      "The Pench landscape offers visitors an opportunity to experience forests, wildlife and natural beauty close to the Vidarbha region.",
    highlights: [
      "Dense forests",
      "Wildlife",
      "Nature trails",
      "Scenic landscapes"
    ],
    coordinates: {
      lat: 21.65,
      lng: 79.25
    }
  }
];

export const districtsList = [
  "Amravati",
  "Akola",
  "Buldhana",
  "Chandrapur",
  "Gadchiroli",
  "Gondia",
  "Nagpur",
  "Wardha",
  "Washim",
  "Yavatmal",
  "Bhandara"
];

export const categories = [
  "Forts",
  "Temples",
  "Nature",
  "Wildlife",
  "Culture"
];