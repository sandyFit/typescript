// 1. Extract keys:
// 👉 Create a type SettingKeys that becomes:
// "darkMode" | "fontSize" | "language"
const settings = {
    darkMode: true,
    fontsize: 10, 
    language: "en"
}
//type keys = keyof typeof settings;

/* 2. Exercise 2 — Safe accessor

Create a function getSetting that:

    * Takes settings
    * Takes a key that must be one of its keys
    * Returns the value

👉 Expected usage:

getSetting(settings, "darkMode"); // ✅
getSetting(settings, "unknown");  // ❌
*/
function getSetting(obj: typeof settings, key: keyof typeof settings) {
    return obj[key];
}
// ✅ Works perfectly, returns boolean
const isDark = getSetting(settings, "darkMode");
console.log(isDark)

// ✅ Works perfectly, returns number
const size = getSetting(settings, "fontsize");
console.log(size)

// ❌ TypeScript Error: Argument of type '"unknown"' is not assignable 
// to parameter of type '"darkMode" | "fontsize" | "language"'.


