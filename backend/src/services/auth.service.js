async function signup({ name, email, password }) {
  const existing = await User.findOne({ email: email.toLowerCase().trim() });
  
  if (existing) {
    const error = new Error("An account with this email already exists.");
    error.statusCode = 409;
    throw error;
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({ name: name.trim(), email: email.toLowerCase().trim(), password: hashedPassword });
  return { user: { id: user._id, name: user.name, email: user.email }, token: generateToken(user._id) };
}