export const cleanRecord = (row) => {
  let isValid = true;

  // basic required fields
  if (!row.taskName || !row.category) isValid = false;

  // 🔧 SAFE date parsing (DD-MM-YYYY)
  let parsedDate = null;
  if (row.date) {
    const parts = row.date.split("-");
    if (parts.length === 3) {
      const [dd, mm, yyyy] = parts;
      const tempDate = new Date(
        Number(yyyy),
        Number(mm) - 1,
        Number(dd)
      );

      if (!isNaN(tempDate.getTime())) {
        parsedDate = tempDate;
      } else {
        isValid = false;
      }
    } else {
      isValid = false;
    }
  } else {
    isValid = false;
  }

  return {
    taskName: row.taskName?.trim(),
    category: row.category?.trim() || "Unknown",
    duration: Number(row.duration) || 0,
    date: parsedDate,          // ✅ never Invalid Date
    status: row.status?.trim() || "pending",
    isValid
  };
};
