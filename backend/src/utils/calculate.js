exports.calculateEntry = (data) => {
  let totalKm = 0;
  let profit = 0;
  let costPerKm = 0;

  // calculate KM only if both exist
  if (data.fromKm != null && data.toKm != null) {
    totalKm = data.toKm - data.fromKm;
  }

  const petrol = data.petrol || 0;
  const otherExpenses = data.otherExpenses || 0;
  const earning = data.earning || 0;

  const totalExpense = petrol + otherExpenses;

  // profit
  profit = earning - totalExpense;

  // cost per km
  if (totalKm > 0) {
    costPerKm = totalExpense / totalKm;
  }

  return {
    totalKm,
    profit,
    costPerKm,
  };
};