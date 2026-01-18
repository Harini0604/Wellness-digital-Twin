const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data.json');

// Helper to read data
const readData = () => {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading data:', err);
    return null;
  }
};

// Helper to write data
const writeData = (data) => {
  try {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    console.error('Error writing data:', err);
    return false;
  }
};

// Repository methods
const getProfile = () => {
  const data = readData();
  return data ? data.profile : null;
};

const updateProfile = (profile) => {
  const data = readData();
  if (data) {
    data.profile = profile;
    writeData(data);
    return data.profile;
  }
  return null;
};

const getMetrics = () => {
  const data = readData();
  return data ? data.metrics : null;
};

const updateMetrics = (metrics) => {
  const data = readData();
  if (data) {
    data.metrics = metrics;
    writeData(data);
    return data.metrics;
  }
  return null;
};

const getWeeklyData = () => {
  const data = readData();
  return data ? data.weeklyData : null;
};

const getUsers = () => {
  const data = readData();
  return data ? data.users : [];
};

const addUser = (user) => {
  const data = readData();
  if (data) {
    if (!data.users) data.users = [];
    data.users.push(user);
    writeData(data);
    return user;
  }
  return null;
};

const findUser = (username) => {
  const users = getUsers();
  return users.find(u => u.username === username);
};

module.exports = {
  getProfile,
  updateProfile,
  getMetrics,
  updateMetrics,
  getWeeklyData,
  addUser,
  findUser
};
