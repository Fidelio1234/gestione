export const getTodayDate = () => {
  return new Date().toLocaleDateString();
};

export const getCurrentTime = () => {
  return new Date().toLocaleTimeString();
};

export const isToday = (dateString) => {
  return dateString === getTodayDate();
};