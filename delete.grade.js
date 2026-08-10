const readGrades = require("./read.grades");
const saveGrades = require("./save.grades");

async function deleteGrade(idOrName) {
  const grades = await readGrades();
  const index = grades.findIndex(
    (record) => record.id === idOrName || record.name === idOrName
  );
  if (index === -1) {
    console.log("❌ Invalid ID or Name: Grade record not found.");
    return;
  }
  grades.splice(index, 1);
  try {
    await saveGrades(grades);
    console.log("✅ Grade record deleted.");
  } catch (error) {
    console.log(`❌ Error deleting grade record: ${error.message}`);
  }
}

module.exports = deleteGrade;
