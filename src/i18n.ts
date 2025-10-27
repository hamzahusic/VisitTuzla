import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
    english: {
        translation: {
            welcome: "Welcome",
            headline: "The best place to learn and find out about",
            description:
                "Explore the heart of Tuzla, a city rich in history, culture, and natural beauty. Visit Tuzla is here to make your visit unforgettable by guiding you to the best attractions and helping you navigate with ease using interactive maps.",
            getStarted: "Get Started",
            signIn: "Sign In",
            getAround: "Get Around",
            exploreMap: "Explore Interactive Map",
            searchPlaceholder: "Search best coffee...",
            noResults: 'No establishments found for "{{query}}"',
            bakery: "Bakery",
            cafe: "Cafe",
            restaurant: "Restaurant",
            souvenirs: "Souvenirs",
            hotel: "Hotel",
            airport: "Airport",
            mall: "Mall",
            hospital: "Hospital",
            close: "Close",
            exploreTuzla: "Want to explore Tuzla?",
            filters: "Filters",
            averagePrice: "Average Price",
            enterPrice: "Enter price",
            maxDistance: "Maximum Distance",
            applyFilters: "Apply Filters",
            clearFilters: "Clear Filters",  
            establishments: "Establishments",

        },
    },

    german: {
        translation: {
            welcome: "Willkommen",
            headline: "Der beste Ort, um zu lernen über Tuzla und mehr",
            description:
                "Entdecken Sie das Herz von Tuzla, eine Stadt reich an Geschichte, Kultur und natürlicher Schönheit. Visit Tuzla hilft Ihnen, Ihren Besuch unvergesslich zu machen, indem es Sie zu den besten Sehenswürdigkeiten führt und Ihnen die Navigation mit interaktiven Karten erleichtert.",
            getStarted: "Loslegen",
            signIn: "Anmelden",
            getAround: "Los Gehen",
            exploreMap: "Interaktive Karte Erkunden",
            searchPlaceholder: "Suche nach dem besten Kaffee...",
            noResults: 'Keine Einrichtungen gefunden für "{{query}}"',
            bakery: "Bäckerei",
            cafe: "Café",
            restaurant: "Restaurant",
            souvenirs: "Souvenirs",
            hotel: "Hotel",
            airport: "Flughafen",
            mall: "Einkaufszentrum",
            hospital: "Krankenhaus",
            close: "Schließen",
            exploreTuzla: "Möchten Sie Tuzla erkunden?",
            filters: "Filter",
            averagePrice: "Durchschnittspreis",
            enterPrice: "Preis eingeben",
            maxDistance: "Maximale Entfernung",
            applyFilters: "Filter anwenden",
            clearFilters: "Filter löschen",
            establishments: "Einrichtungen",

        },
    },
};

void i18n.use(initReactI18next).init({
  resources,
  lng: "english", 
  fallbackLng: "english",
  interpolation: { escapeValue: false },
});

export default i18n;
