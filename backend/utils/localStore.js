import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data_store');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export class JsonCollection {
  constructor(name) {
    this.name = name;
    this.filePath = path.join(DATA_DIR, `${name}.json`);
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([], null, 2));
    }
  }

  read() {
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(data || '[]');
    } catch {
      return [];
    }
  }

  write(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }

  find(predicate = () => true) {
    const list = this.read();
    if (typeof predicate === 'function') {
      return list.filter(predicate);
    }
    return list.filter((item) => {
      return Object.entries(predicate).every(([k, v]) => {
        if (v && typeof v === 'object' && v.$in) {
          return v.$in.includes(item[k]);
        }
        return String(item[k]) === String(v);
      });
    });
  }

  findOne(query) {
    const list = this.read();
    if (typeof query === 'function') {
      return list.find(query) || null;
    }
    return (
      list.find((item) => {
        return Object.entries(query).every(([k, v]) => String(item[k]) === String(v));
      }) || null
    );
  }

  findById(id) {
    const list = this.read();
    return list.find((item) => String(item._id || item.id) === String(id)) || null;
  }

  create(doc) {
    const list = this.read();
    const newDoc = {
      _id: doc._id || 'bpd_' + Math.random().toString(36).substring(2, 11) + Date.now().toString(36),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...doc,
    };
    list.unshift(newDoc);
    this.write(list);
    return newDoc;
  }

  findByIdAndUpdate(id, updates, options = { new: true }) {
    const list = this.read();
    const idx = list.findIndex((item) => String(item._id || item.id) === String(id));
    if (idx === -1) return null;
    list[idx] = {
      ...list[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.write(list);
    return list[idx];
  }

  findByIdAndDelete(id) {
    const list = this.read();
    const idx = list.findIndex((item) => String(item._id || item.id) === String(id));
    if (idx === -1) return null;
    const deleted = list.splice(idx, 1)[0];
    this.write(list);
    return deleted;
  }

  countDocuments(query = {}) {
    return this.find(query).length;
  }
}

export const getStore = (name) => new JsonCollection(name);
