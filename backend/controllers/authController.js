import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';
import { readJson, writeJson } from '../utils/fileStore.js';
import { addAudit } from '../services/auditService.js';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const roles = ['admin', 'editor', 'viewer'];

function signUser(user) {
  return jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
}

export async function register(req, res) {
  const { username, password, role = 'viewer' } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Username and password are required' });
  if (!roles.includes(role)) return res.status(400).json({ message: 'Invalid role' });

  const users = readJson('users.json');
  if (users.some((user) => user.username.toLowerCase() === username.toLowerCase())) {
    return res.status(409).json({ message: 'Username already exists' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: uuid(), username, passwordHash, role };
  users.push(user);
  writeJson('users.json', users);
  addAudit({ username, role }, 'user_registered');
  res.status(201).json({ token: signUser(user), user: { id: user.id, username, role } });
}

export async function login(req, res) {
  const { username, password } = req.body;
  const users = readJson('users.json');
  const user = users.find((item) => item.username.toLowerCase() === String(username || '').toLowerCase());
  if (!user || !(await bcrypt.compare(password || '', user.passwordHash))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  addAudit(user, 'user_login');
  res.json({ token: signUser(user), user: { id: user.id, username: user.username, role: user.role } });
}
