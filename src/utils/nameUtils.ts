
export const getSurname = (fullName: string): string => {
  const nameParts = fullName.trim().split(' ');
  return nameParts.length > 1 ? nameParts[nameParts.length - 1] : fullName;
};

export const getInitials = (fullName: string): string => {
  return fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
};
