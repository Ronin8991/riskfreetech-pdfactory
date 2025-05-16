import { hash } from 'bcryptjs';

async function generateHash() {
  const password = 'admin123';
  const hashedPassword = await hash(password, 12);
  console.log('Password:', password);
  console.log('Hashed password:', hashedPassword);
}

generateHash(); 