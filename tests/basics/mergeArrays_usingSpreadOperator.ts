const UV_existingSkills = ["Java", "Selenium"];
const UV_newSkills = ["Playwright", "TypeScript"];

const allSkills = [...UV_existingSkills, ...UV_newSkills]; //... is a spread operator that allows us to merge two arrays into one

console.log("Merged Skills Array:", allSkills);
