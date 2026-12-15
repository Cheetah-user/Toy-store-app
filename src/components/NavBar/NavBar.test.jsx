import {render, screen} from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NavBar from './NavBar';


describe('NavBar', () => {
    it('renders the sign up and sign in buttons', () => {
        render(<MemoryRouter><NavBar cart={[]} user={null}/></MemoryRouter>);
        expect(screen.getByText('Sign In')).toBeInTheDocument();
        expect(screen.getByText('Sign Up')).toBeInTheDocument();
    });

    it('renders the username and sign out button', () => {
        render(<MemoryRouter><NavBar cart={[]} user={{id: 1, username: 'user'}}/></MemoryRouter>);
        expect(screen.getByText('Hi, user')).toBeInTheDocument();
        expect(screen.getByText('Sign Out')).toBeInTheDocument();
    });
});
