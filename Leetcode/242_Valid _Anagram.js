function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const char = {};
  for (let i = 0; i < s.length; i++) {
    const charOfS = s[i];
    const charOfT = t[i];

    char[charOfS] = (char[charOfS] || 0) + 1;
    char[charOfT] = (char[charOfT] || 0) - 1;

    if (char[charOfS] === 0) {
      delete char[charOfS];
    }
    if (char[charOfT] === 0) {
      delete char[charOfT];
    }
  }

  if (Object.keys(char).length) return false;

  return true;
}

const s = "rata";
const t = "tarb";

const result = isAnagram(s, t);
console.log("result", result);
