import bcrypt from 'bcrypt';
import { v4 as uuid } from 'uuid';
import { ensureDataFiles, readJson, writeJson } from './fileStore.js';

ensureDataFiles();
const users = readJson('users.json');

if (!users.some((user) => user.username === 'admin')) {
  users.push({ id: uuid(), username: 'admin', passwordHash: await bcrypt.hash('admin123', 10), role: 'admin' });
  writeJson('users.json', users);
  console.log('Created admin user: admin / admin123');
} else {
  console.log('Admin user already exists');
}
