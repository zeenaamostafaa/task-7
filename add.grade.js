const readGrades = require("./read.grades");
const saveGrades = require("./save.grades");

async function addGrade(name, subject, grade) {
  if (!name || !subject || !grade) {
    console.log("❌ Invalid Grade Data");
    return;
  }
  try {
    const grades = await readGrades();
    let record = { id: grades.length + 1, name, subject, grade };
    grades.push(record);
    await saveGrades(grades);
    console.log("✅ Grade added successfully.");
  } catch (error) {
    console.log(`❌ Error: ${error.message}`);
  }
}

module.exports = addGrade;
