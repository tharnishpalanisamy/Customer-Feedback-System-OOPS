import { User } from './classes/User.js';

const user = JSON.parse(localStorage.getItem('user'));

if (!user) {
    window.location.href = './login.html';
}

const CurrentUser = new User(
    user.id,
    user.name,
    user.role,
    user
);

export { CurrentUser };