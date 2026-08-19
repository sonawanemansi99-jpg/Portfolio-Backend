import bcrypt from "bcrypt";

const password = "MyStrongPassword123";

const hash = await bcrypt.hash(password, 10);

console.log(hash);