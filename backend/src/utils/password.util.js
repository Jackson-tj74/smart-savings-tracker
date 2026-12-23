import bcrypt from 'bcrypt';

const hashPassword = (password)=> {
    return bcrypt.hash(password, 12);
};
const comparePassword = (password,hashPassword)=>{
    return bcrypt.compare(password,hashPassword)
}

export { hashPassword,comparePassword };
