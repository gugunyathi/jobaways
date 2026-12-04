import benchImage from "@/assets/jobaways/bench.jpg.asset.json";
import conceptImage from "@/assets/jobaways/concept-board.jpg.asset.json";
import electricVehicleImage from "@/assets/jobaways/electric-vehicle.jpg.asset.json";
import jobMenuImage from "@/assets/jobaways/job-menu.jpg.asset.json";
import kioskImage from "@/assets/jobaways/kiosk.jpg.asset.json";
import solarRoofImage from "@/assets/jobaways/solar-roof.jpg.asset.json";
import stationImage from "@/assets/jobaways/solar-station.jpg.asset.json";
import workersImage from "@/assets/jobaways/workers.jpg.asset.json";

export const JOBAWAYS_TERMS = {
  labourTakeRate: 0.2,
  toiletAccessFeeZar: 5,
  employerPrepaymentRequired: true,
} as const;

export const jobawaysImages = {
  bench: benchImage.url,
  concept: conceptImage.url,
  electricVehicle: electricVehicleImage.url,
  jobMenu: jobMenuImage.url,
  kiosk: kioskImage.url,
  solarRoof: solarRoofImage.url,
  station: stationImage.url,
  workers: workersImage.url,
} as const;

export const jobawaysSlides = [
  {
    id: "proposition",
    label: "The proposition",
    title: "A better place to wait for work.",
    thumbnail: jobawaysImages.concept,
    thumbnailAlt: "Jobaways solar-canopy station concept",
  },
  {
    id: "need",
    label: "The need",
    title: "Day work starts with a wait that has nowhere to go.",
    thumbnail: jobawaysImages.workers,
    thumbnailAlt: "Workers waiting for day jobs",
  },
  {
    id: "station",
    label: "The station",
    title: "A mall-side station, built around the working day.",
    thumbnail: jobawaysImages.station,
    thumbnailAlt: "Solar-roofed charging station concept",
  },
  {
    id: "marketplace",
    label: "The marketplace",
    title: "Find. Prepay. Pick up.",
    thumbnail: jobawaysImages.kiosk,
    thumbnailAlt: "Jobaways worker service kiosk concept",
  },
  {
    id: "model",
    label: "The model",
    title: "A simple take-rate. Daily utility.",
    thumbnail: jobawaysImages.jobMenu,
    thumbnailAlt: "Job categories and sample rates from the concept",
  },
  {
    id: "services",
    label: "Worker services",
    title: "One work journey. More services around it.",
    thumbnail: jobawaysImages.workers,
    thumbnailAlt: "Day workers at a shared waiting station",
  },
  {
    id: "partners",
    label: "Partnerships",
    title: "Turn a parking corner into shared infrastructure.",
    thumbnail: jobawaysImages.electricVehicle,
    thumbnailAlt: "Electric vehicle charging concept",
  },
  {
    id: "impact",
    label: "CSI opportunity",
    title: "Formalising day work starts before the job.",
    thumbnail: jobawaysImages.bench,
    thumbnailAlt: "Bench seating for a day-worker waiting station",
  },
  {
    id: "pilot",
    label: "The pilot",
    title: "Put the first Jobaways corner to work.",
    thumbnail: jobawaysImages.concept,
    thumbnailAlt: "Jobaways station concept in a shopping centre parking lot",
  },
] as const;

export type JobawaysSlideId = (typeof jobawaysSlides)[number]["id"];