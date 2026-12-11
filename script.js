const translations = {
    en: {
        navLabel: "Main navigation",
        navGratitude: "My gratitude",
        languageLabel: "Select language",
        pageTitle: "My Internship | Era Digital",
        pageDescription: "My internship experience at Era Digital",
        heroEyebrow: "Internship experience",
        heroTitle: "My time at",
        companyTitle: "Era Digital.",
        heroIntro: "During this internship, I discovered how ideas become real digital solutions. I strengthened my skills, faced new challenges, and learned the value of curiosity, collaboration, and continuous growth.",
        experienceLabel: "Internship highlights",
        experienceNumber: "01 / The experience",
        experienceTitle: "Learning by doing",
        experienceDescription: "Every task was an opportunity to improve. I gained practical experience, grew in confidence, and learned to contribute as part of a professional team.",
        gratitudeEyebrow: "With appreciation",
        gratitudeTitle: "Thank you, team.",
        gratitudeBefore: "I am deeply grateful to the",
        gratitudeTeam: "Era Digital team",
        gratitudeAfter: "for sharing their knowledge, trusting me with meaningful work, and supporting me throughout this experience. You did not only help me build technical skills—you helped me grow professionally and personally.",
        peopleEyebrow: "Special thanks",
        peopleTitle: "The people behind the experience.",
        peopleIntro: "I’m thankful for the kindness, guidance, and knowledge each person shared with me.",
        luisDescription: "Thank you for being a supportive leader, offering valuable guidance, and always helping me find a way forward.",
        skillsTitle: "Skills I admire",
        skillLeadership: "Leadership",
        skillCommunication: "Communication",
        skillProblemSolving: "Problem-solving",
        skillMentorship: "Mentorship",
        janeDescription: "Thank you for your patience and encouragement, especially during challenging projects.",
        emilyDescription: "Thank you for sharing your expertise and inspiring me to think creatively.",
        footerText: "A chapter of learning · Era Digital Internship"
    },
    es: {
        navLabel: "Navegación principal",
        navGratitude: "Agradecer",
        languageLabel: "Seleccionar idioma",
        pageTitle: "Mi pasantía | Era Digital",
        pageDescription: "Mi experiencia de pasantía en Era Digital",
        heroEyebrow: "Experiencia de pasantía",
        heroTitle: "Mi experiencia en",
        companyTitle: "Era Digital.",
        heroIntro: "Durante esta pasantía, descubrí cómo las ideas se convierten en soluciones digitales. Fortalecí mis habilidades, enfrenté nuevos retos y aprendí el valor de la curiosidad, la colaboración y el crecimiento continuo.",
        experienceLabel: "Lo más destacado de la pasantía",
        experienceNumber: "01 / La experiencia",
        experienceTitle: "Aprender haciendo",
        experienceDescription: "Cada tarea fue una oportunidad para mejorar. Adquirí experiencia práctica, gané confianza y aprendí a contribuir como parte de un equipo profesional.",
        gratitudeEyebrow: "Con gratitud",
        gratitudeTitle: "Gracias, equipo.",
        gratitudeBefore: "Estoy profundamente agradecido con el",
        gratitudeTeam: "equipo de Era Digital",
        gratitudeAfter: "por compartir sus conocimientos, confiarme tareas importantes y apoyarme durante toda esta experiencia. No solo me ayudaron a desarrollar habilidades técnicas, sino también a crecer profesional y personalmente.",
        peopleEyebrow: "Un agradecimiento especial",
        peopleTitle: "Las personas que hicieron especial esta experiencia.",
        peopleIntro: "Agradezco la amabilidad, la orientación y los conocimientos que cada persona compartió conmigo.",
        luisDescription: "Gracias por ser un líder que brinda apoyo, ofrecer valiosos consejos y ayudarme siempre a encontrar una solución.",
        skillsTitle: "Habilidades que admiro",
        skillLeadership: "Liderazgo",
        skillCommunication: "Comunicación",
        skillProblemSolving: "Resolución de problemas",
        skillMentorship: "Mentoría",
        janeDescription: "Gracias por tu paciencia y apoyo, especialmente durante los proyectos más desafiantes.",
        emilyDescription: "Gracias por compartir tu experiencia e inspirarme a pensar de manera creativa.",
        footerText: "Un capítulo de aprendizaje · Pasantía en Era Digital"
    }
};

const languageButtons = document.querySelectorAll(".language-option");

function setLanguage(language) {
    const languageTranslations = translations[language];
    if (!languageTranslations) {
        return;
    }

    document.documentElement.lang = language;
    document.title = languageTranslations.pageTitle;
    document.querySelector('meta[name="description"]').content = languageTranslations.pageDescription;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = languageTranslations[element.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        element.setAttribute("aria-label", languageTranslations[element.dataset.i18nAriaLabel]);
    });
    languageButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
}

languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
});
