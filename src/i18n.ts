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
            location: {
                swipe: "Swipe left or right to browse",
                openAlt: "Open location",
                close: "Close",
                open: "Open",
                openNow: "Open",
                closedNow: "Closed",
                until: "until",
                starAlt: "Review star icon",
                noRatings: "No ratings",
                avg: "Avg.",
                details: "Establishment details",
                directions: "Get directions",
                imageAlt: "Location image",
                title: "Locations",
                sortBy: "Sort by",
                sort: {
                    lowToHigh: "price (low to high)",
                    highToLow: "price (high to low)",
                    rating: "rating (high to low)",
                },
                noLocations: "No locations available.",
                openComments: "Open comments",
                openCommentsIcon: "Open comments icon",
                openCommentsIconWhite: "Open comments icon white",
                descriptionTitle: "Description",
                noDescription: "No description for this establishment",
                leaveStarReview: "Leave star review:",
                getDirections: "Get directions",
                airportMessage: "Airport page now available! View all flights",
                noImage: "No image available",
                arrowLeft: "Arrow left",
                arrowRight: "Arrow right",
                navigationIcon: "Navigation icon",
            },
            auth: {
                login: "Login",
                register: "Register"
            },
            comment: {
                edit: "Edit",
                delete: "Delete",
                editYourComment: "Edit your comment",
                send: "Send",
                cancel: "Cancel",
                sending: "Sending...",
                placeholder: "Share your thoughts",
                noComments: "No comments on this post!",
                loginPrompt: "Want to leave a comment?",
                logIn: "Log in"
            },
            review: {
                loginPrompt: "Want to leave a review?",
                logIn: "Log in"
            },
            profile: {
                editProfilePicture: "Edit profile picture",
                editUsername: "Edit username",
                enableLocation: "Enable location",
                language: "Language",
                signOut: "Sign out",
                deleteAccount: "Delete account",
                chooseFile: "Choose File",
                noFileChosen: "No file chosen",
                firstName: "First Name",
                lastName: "Last Name",
                enterFirstName: "Enter your first name",
                enterLastName: "Enter your last name",
                saveChanges: "Save Changes",
                cancel: "Cancel",
                firstNameRequired: "First name is required"
            },
            login: {
                alreadyLogged: "You are already logged in.",
                welcomeBack: "Welcome back!",
                subtitle: "Welcome to Visit Tuzla - Let’s log you in",
                fillFields: "Please fill in both fields.",
                invalidCredentials: "Invalid credentials, please verify them and try again.",
                button: "Login",
                emailLabel: "E-mail",
                passwordLabel: "Password",
                forgotPassword: "Forgot password?",
                noAccount: "Don't have an account?",
                register: "Register"

            },
            register: {
                getStarted: "Get Started",
                subtitle: "Welcome to Visit Tuzla - Let’s create your account",
                username: "Username",
                email: "E-mail",
                password: "Password",
                confirmPassword: "Re-enter password",
                errors: {
                    username: "Username is required",
                    email: "Email is required",
                    password: "Password is required",
                    confirmPassword: "Passwords do not match",
                    allFieldsMissing: "Please fill in all required fields"
                },
                button: "Register",
                alreadyHaveAccount: "Already have an account?",
                login: "Login"

            },
            navigation: {
                map: "Map"
            },
            phrases: {
                // Getting directions
                "Where is supermarket?": "Where is the supermarket?",
                "Can you help me?": "Can you help me?",
                "Is there a good restaurant around here?": "Is there a good restaurant around here?",
                "Cross the bridge": "Cross the bridge",
                "Simply get out at the last stop": "Simply get out at the last stop",
                "Where is the museum?": "Where is the museum?",
                "Where is the old city?": "Where is the old city?",

                // Basic interaction
                "Hello": "Hello",
                "Can one reserve room here?": "Can one reserve a room here?",
                "Excuse me": "Excuse me",
                "Good afternoon": "Good afternoon",
                "Good morning": "Good morning",
                "Thank you very much": "Thank you very much",
                "Please": "Please",
                "Goodbye": "Goodbye",

                // Food and drinks
                "Is there a good restaurant around here? (food)": "Is there a good restaurant around here?",
                "Where is supermarket? (food)": "Where is the supermarket?",
            },
            currencyConverter: {
                title: "Currency Converter",
                to: "To",
                convertButton: "Convert",
                invalidAmount: "Please enter a valid amount and select a currency."
            },
            emergencyNumbers: {
                title: "Emergency Numbers",
                police: "Police station",
                fire: "Fire department",
                ambulance: "Ambulance",
                towing: "Towing service",
                phoneAlt: "Phone Icon"
            },
            cards: {
                gettingDirections: {
                    title: "Getting directions",
                    description: "Learn how to navigate Tuzla with ease using public transport, walking routes, and local tips for finding your way around the city."
                },
                basicInteraction: {
                    title: "Basic interaction",
                    description: "Master essential Bosnian phrases and cultural etiquette to communicate effectively with locals during your visit."
                },
                foodAndDrinks: {
                    title: "Food and drinks",
                    description: "Discover traditional Bosnian cuisine, popular local dishes, and must-visit spots to enjoy authentic flavors in Tuzla."
                }
            },  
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
            location: {
                swipe: "Nach links oder rechts wischen, um zu blättern",
                openAlt: "Ort öffnen",
                close: "Schließen",
                open: "Öffnen",
                openNow: "Geöffnet",
                closedNow: "Geschlossen",
                until: "bis",
                starAlt: "Bewertung Sternsymbol",
                noRatings: "Keine Bewertungen",
                avg: "Dur.",
                details: "Details zum Standort",
                directions: "Route berechnen",
                imageAlt: "Ortsbild",
                title: "Standorte",
                sortBy: "Sortieren nach",
                sort: {
                    lowToHigh: "Preis (aufsteigend)",
                    highToLow: "Preis (absteigend)",
                    rating: "Bewertung (hoch zu niedrig)",
                },
                noLocations: "Keine Standorte verfügbar.",
                openComments: "Kommentare öffnen",
                openCommentsIcon: "Symbol Kommentare öffnen",
                openCommentsIconWhite: "Symbol Kommentare öffnen weiß",
                descriptionTitle: "Beschreibung",
                noDescription: "Keine Beschreibung für diesen Standort",
                leaveStarReview: "Sternebewertung hinterlassen:",
                getDirections: "Route berechnen",
                airportMessage: "Flughafenseite jetzt verfügbar! Alle Flüge ansehen",
                noImage: "Kein Bild verfügbar",
                arrowLeft: "Pfeil nach links",
                arrowRight: "Pfeil nach rechts",
                navigationIcon: "Navigationssymbol",
            },
            auth: {
                login: "Anmelden",
                register: "Registrieren"
            },
            comment: {
                edit: "Bearbeiten",
                delete: "Löschen",
                editYourComment: "Kommentar bearbeiten",
                send: "Senden",
                cancel: "Abbrechen",
                sending: "Wird gesendet...",
                placeholder: "Teilen Sie Ihre Gedanken",
                noComments: "Keine Kommentare zu diesem Beitrag!",
                loginPrompt: "Möchten Sie einen Kommentar hinterlassen?",
                logIn: "Anmelden"
            },
            review: {
                loginPrompt: "Möchten Sie eine Bewertung hinterlassen?",
                logIn: "Anmelden"
            },
            profile: {
                editProfilePicture: "Profilbild bearbeiten",
                editUsername: "Benutzernamen bearbeiten",
                enableLocation: "Standort aktivieren",
                language: "Sprache",
                signOut: "Abmelden",
                deleteAccount: "Konto löschen",
                chooseFile: "Datei auswählen",
                noFileChosen: "Keine Datei ausgewählt",
                firstName: "Vorname",
                lastName: "Nachname",
                enterFirstName: "Geben Sie Ihren Vornamen ein",
                enterLastName: "Geben Sie Ihren Nachnamen ein",
                saveChanges: "Änderungen speichern",
                cancel: "Abbrechen",
                firstNameRequired: "Vorname ist erforderlich"
            },
            login: {
                alreadyLogged: "Sie sind bereits angemeldet.",
                fillFields: "Bitte füllen Sie beide Felder aus.",
                welcomeBack: "Willkommen zurück!",
                subtitle: "Willkommen bei Visit Tuzla – Melden Sie sich an",
                invalidCredentials: "Ungültige Anmeldedaten, bitte überprüfen Sie diese und versuchen Sie es erneut.",
                button: "Anmelden",
                emailLabel: "E-Mail",
                passwordLabel: "Passwort",
                forgotPassword: "Passwort vergessen?",
                noAccount: "Sie haben kein Konto?",
                register: "Registrieren"

            },
            register: {
                getStarted: "Los geht’s",
                subtitle: "Willkommen bei Visit Tuzla – Erstellen Sie Ihr Konto",
                username: "Benutzername",
                email: "E-Mail",
                password: "Passwort",
                confirmPassword: "Passwort erneut eingeben",
                errors: {
                    username: "Benutzername ist erforderlich",
                    email: "E-Mail ist erforderlich",
                    password: "Passwort ist erforderlich",
                    confirmPassword: "Passwörter stimmen nicht überein",
                    allFieldsMissing: "Bitte füllen Sie alle Pflichtfelder aus"
                },
                button: "Registrieren",
                alreadyHaveAccount: "Hast du bereits ein Konto?",
                login: "Anmelden"

            },
            navigation: {
                map: "Karte"
            },
            phrases: {
                // Getting directions
                "Where is supermarket?": "Wo ist der Supermarkt?",
                "Can you help me?": "Können Sie mir helfen?",
                "Is there a good restaurant around here?": "Gibt es hier in der Nähe ein gutes Restaurant?",
                "Cross the bridge": "Überqueren Sie die Brücke",
                "Simply get out at the last stop": "Steigen Sie einfach an der letzten Haltestelle aus",
                "Where is the museum?": "Wo ist das Museum?",
                "Where is the old city?": "Wo ist die Altstadt?",

                // Basic interaction
                "Hello": "Hallo",
                "Can one reserve room here?": "Kann man hier ein Zimmer reservieren?",
                "Excuse me": "Entschuldigung",
                "Good afternoon": "Guten Tag",
                "Good morning": "Guten Morgen",
                "Thank you very much": "Vielen Dank",
                "Please": "Bitte",
                "Goodbye": "Auf Wiedersehen",

                // Food and drinks
                "Is there a good restaurant around here? (food)": "Gibt es hier in der Nähe ein gutes Restaurant?",
                "Where is supermarket? (food)": "Wo ist der Supermarkt?",
            },
            currencyConverter: {
                title: "Währungsrechner",
                to: "Zu",
                convertButton: "Konvertieren",
                invalidAmount: "Bitte geben Sie einen gültigen Betrag ein und wählen Sie eine Währung."
            },
            emergencyNumbers: {
                title: "Notrufnummern",
                police: "Polizeistation",
                fire: "Feuerwehr",
                ambulance: "Krankenwagen",
                towing: "Abschleppdienst",
                phoneAlt: "Telefon Symbol"
            },  
            cards: {
                gettingDirections: {
                    title: "Wegbeschreibung",
                    description: "Erfahren Sie, wie Sie sich in Tuzla mit öffentlichen Verkehrsmitteln, Fußwegen und lokalen Tipps leicht zurechtfinden."
                },
                basicInteraction: {
                    title: "Grundlegende Interaktion",
                    description: "Beherrschen Sie wichtige bosnische Redewendungen und kulturelle Etikette, um effektiv mit Einheimischen während Ihres Besuchs zu kommunizieren."
                },
                foodAndDrinks: {
                    title: "Essen und Trinken",
                    description: "Entdecken Sie die traditionelle bosnische Küche, beliebte lokale Gerichte und Orte, um authentische Aromen in Tuzla zu genießen."
                }
            }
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
