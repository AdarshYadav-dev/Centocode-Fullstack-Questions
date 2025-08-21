const users = [...Array(5000).keys()]; 
const page = 3;
const limit = 10;
const start = (page - 1) * limit;
const end = start + limit;

const pageData = users.slice(start, end);
console.log(pageData); 
