// Create a new Map and set key-value pairs
const map = new Map();
map.set("name", "Alice");
map.set("age", 25);
map.set(true, "Active");

// Iterate using for...of
for (const [key, value] of map) {
  console.log(`Key: ${key}, Value: ${value}`);
}

// Key: name, Value: Alice
// Key: age, Value: 25
// Key: true, Value: Active

map.forEach((value, key) => {
  console.log(`Key: ${key}, Value: ${value}`);
});

for (const key of map.keys()) {
  console.log(`Key: ${key}`);
}

for (const value of map.values()) {
  console.log(`Value: ${value}`);
}
