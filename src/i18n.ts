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
            admin: {
                "create_title": "Create New Establishment",
                "update_title": "Update Establishment",
                "create_description": "Add a new establishment with all required details and optional image.",
                "update_description": "Update the establishment details and image.",
                
                "name": "Name",
                "type": "Type",
                "address": "Address",
                "opening_time": "Opening Time",
                "closing_time": "Closing Time",
                "average_price": "Average Price",
                "description": "Description",
                "latitude": "Latitude",
                "longitude": "Longitude",
                
                "image": "Establishment Image",
                "click_to_upload": "Click to upload",
                "or_drag": "or drag and drop",
                "file_types": "PNG, JPG or JPEG (MAX. 10MB)",
                
                "reset_form": "Reset Form",
                "cancel": "Cancel",
                
                "creating_establishment": "Creating Establishment...",
                "updating_establishment": "Updating Establishment...",
                "create_establishment": "Create Establishment",
                "update_establishment": "Update Establishment",
                "placeholder_name": "Enter establishment name",
                "placeholder_type": "e.g., Restaurant, Cafe, Bar",
                "placeholder_address": "Enter full address",
                "placeholder_price": "0.00",
                "placeholder_description": "Describe the establishment...",
                "placeholder_latitude": "e.g., 40.7128",
                "placeholder_longitude": "e.g., -74.0060",
                "establishments": "Establishments",
                "discover_places": "Discover amazing places in your area",
                "search_placeholder": "Search establishments by name...",
                "showing_results": "Showing {{current}} of {{total}} establishments{{term}}",
                "for_term": " for \"{{term}}\"",
                "no_results": "No establishments found.",
                "delete_establishment": "Delete Establishment",
                "delete_confirmation": "Are you sure you want to delete \"{{name}}\"? This action cannot be undone.",
                "delete": "Delete",
                "previous": "Previous",
                "next": "Next"
            },
            "access_denied": "Access Denied",
            "go_back_home": "Go Back to Home",
            "dashboard": "Dashboard" ,
            "platform_options": "Platform options",
            "add_establishment": "Add Establishment",
            "log_out": "Log out",
            "forgot_password": "Forgot your password?",
            "forgot_password_description": "Enter your email address and we’ll send you a link to reset your password.",
            "email_label": "E-mail",
            "send_to_email": "Send to email",
            "password_reset_sent": "Password reset link was sent to {{email}}!",
            "back_to_login": "Back to login page",
            "new_password_label": "New password*",
            "repeat_password_label": "Enter new password again*",
            "new_password_placeholder": "Please enter new password",
            "update_password_button": "Update password",
            "password_updated": "Password is updated successfully!",
            "go_to_map": "Go to map",
            "password_invalid": "Please enter correct password, password needs to be eight characters long or more",
            "something_wrong": "Something went wrong, please try again!",
            "loading": "Loading...",
            "update_password": "Update password"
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
            },
            admin: {
                "create_title": "Neue Einrichtung erstellen",
                "update_title": "Einrichtung aktualisieren",
                "create_description": "Fügen Sie eine neue Einrichtung mit allen erforderlichen Details und einem optionalen Bild hinzu.",
                "update_description": "Aktualisieren Sie die Details und das Bild der Einrichtung.",
                
                "name": "Name",
                "type": "Typ",
                "address": "Adresse",
                "opening_time": "Öffnungszeit",
                "closing_time": "Schließzeit",
                "average_price": "Durchschnittspreis",
                "description": "Beschreibung",
                "latitude": "Breitengrad",
                "longitude": "Längengrad",
                
                "image": "Einrichtungsbild",
                "click_to_upload": "Zum Hochladen klicken",
                "or_drag": "oder hierher ziehen",
                "file_types": "PNG, JPG oder JPEG (MAX. 10MB)",
                
                "reset_form": "Formular zurücksetzen",
                "cancel": "Abbrechen",
                
                "creating_establishment": "Einrichtung wird erstellt...",
                "updating_establishment": "Einrichtung wird aktualisiert...",
                "create_establishment": "Einrichtung erstellen",
                "update_establishment": "Einrichtung aktualisieren",
                "placeholder_name": "Name des Etablissements eingeben",
                "placeholder_type": "z. B. Restaurant, Café, Bar",
                "placeholder_address": "Vollständige Adresse eingeben",
                "placeholder_price": "0.00",
                "placeholder_description": "Beschreiben Sie das Etablissement...",
                "placeholder_latitude": "z. B. 40.7128",
                "placeholder_longitude": "z. B. -74.0060",
                "establishments": "Einrichtungen",
                "discover_places": "Entdecken Sie großartige Orte in Ihrer Nähe",
                "search_placeholder": "Suche nach Einrichtungen nach Name...",
                "showing_results": "Zeige {{current}} von {{total}} Einrichtungen{{term}}",
                "for_term": " für \"{{term}}\"",
                "no_results": "Keine Einrichtungen gefunden.",
                "delete_establishment": "Einrichtung löschen",
                "delete_confirmation": "Sind Sie sicher, dass Sie \"{{name}}\" löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden.",
                "delete": "Löschen",
                "previous": "Zurück",
                "next": "Weiter"
            },
            "access_denied": "Zugriff verweigert",
            "go_back_home": "Zurück zur Startseite",
            "dashboard": "Dashboard",
            "platform_options": "Plattform-Optionen",
            "add_establishment": "Einrichtung hinzufügen",
            "log_out": "Abmelden",
            "forgot_password": "Passwort vergessen?",
            "forgot_password_description": "Geben Sie Ihre E-Mail-Adresse ein und wir senden Ihnen einen Link zum Zurücksetzen Ihres Passworts.",
            "email_label": "E-Mail",
            "send_to_email": "An E-Mail senden",
            "password_reset_sent": "Der Link zum Zurücksetzen des Passworts wurde an {{email}} gesendet!",
            "back_to_login": "Zurück zur Login-Seite",
             "new_password_label": "Neues Passwort*",
            "repeat_password_label": "Neues Passwort erneut eingeben*",
            "new_password_placeholder": "Bitte neues Passwort eingeben",
            "update_password_button": "Passwort aktualisieren",
            "password_updated": "Passwort wurde erfolgreich aktualisiert!",
            "go_to_map": "Zur Karte gehen",
            "password_invalid": "Bitte geben Sie ein korrektes Passwort ein. Das Passwort muss mindestens acht Zeichen lang sein.",
            "something_wrong": "Etwas ist schiefgelaufen, bitte versuchen Sie es erneut!",
            "loading": "Lädt...",
            "update_password": "Passwort aktualisieren"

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
