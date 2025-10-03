const cron = require("node-cron");
const SchoolYear = require("./models/year");

// === Fonction pour calculer l'année scolaire ===
function getCurrentSchoolYear(timeZone = "Africa/Nairobi") {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());

  let year, month0Based;
  for (const p of parts) {
    if (p.type === "year") year = Number(p.value);
    if (p.type === "month") month0Based = Number(p.value) - 1;
  }

  let startYear, endYear;
  if (month0Based >= 7) {
    startYear = year;
    endYear = year + 1;
  } else {
    startYear = year - 1;
    endYear = year;
  }

  return `${startYear}-${endYear}`;
}

// === Vérifie et crée l'année scolaire courante (avec verrouillage en base) ===
async function ensureCurrentSchoolYear() {
  try {
    const schoolYear = getCurrentSchoolYear("Africa/Nairobi");

    // Vérification + création atomique : si existe déjà, ne crée pas
    const existing = await SchoolYear.findOneAndUpdate(
      { schoolYear: schoolYear },       // condition
      { $setOnInsert: { name: schoolYear } }, // si n'existe pas → insert
      { new: true, upsert: true } // upsert = insert si absent
    );

    if (existing.wasNew) {
      console.log(`✅ Année scolaire créée: ${schoolYear}`);
    } else {
      console.log(`ℹ️ Année scolaire déjà existante: ${schoolYear}`);
    }
  } catch (err) {
    console.error("❌ Erreur ensureCurrentSchoolYear:", err);
  }
}

// === Cron : chaque 1er août à 00h00 heure de Nairobi ===
const task = cron.schedule(
  "0 0 1 8 *",
  async () => {
    await ensureCurrentSchoolYear();
  },
  {
    timezone: "Africa/Nairobi",
    scheduled: true,
  }
);

module.exports = { ensureCurrentSchoolYear, task };
