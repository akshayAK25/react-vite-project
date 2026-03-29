// Get all users from local storage
const getUsers = () => JSON.parse(localStorage.getItem('users')) || [];

// Signup logic
export const signup = (email, password) => {
  const users = getUsers();
  if (users.find(u => u.email === email)) return { success: false, msg: "User exists!" };
  
  const newUser = { email, password, wishlist: [] };
  localStorage.setItem('users', JSON.stringify([...users, newUser]));
  return { success: true };
};
// Login logic
export const login = (email, password) => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    return { success: true };
  }
  return { success: false, msg: "Invalid credentials" };
};
// Logout
export const logout = () => localStorage.removeItem('currentUser');
