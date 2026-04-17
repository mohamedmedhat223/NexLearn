const fs = require('fs');
const path = require('path');

const COURSES_FILE = path.join(__dirname, '../data/courses.json');
const USERS_FILE = path.join(__dirname, '../data/users.json');

class DataStore {
  static readCourses() {
    try {
      const data = fs.readFileSync(COURSES_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      return { courses: [] };
    }
  }

  static writeCourses(data) {
    fs.writeFileSync(COURSES_FILE, JSON.stringify(data, null, 2));
  }

  static readUsers() {
    try {
      const data = fs.readFileSync(USERS_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      return { users: [] };
    }
  }

  static writeUsers(data) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2));
  }

  static generateId(collection) {
    const items = collection === 'courses' 
      ? this.readCourses().courses 
      : this.readUsers().users;
    
    if (items.length === 0) return '1';
    const maxId = Math.max(...items.map(item => parseInt(item.id)));
    return String(maxId + 1);
  }
}

module.exports = DataStore;
