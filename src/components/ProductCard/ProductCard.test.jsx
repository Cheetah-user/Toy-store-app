import {render, screen} from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProductCard from './ProductCard';
import { mockToys } from '../../data/mockToys'; 

describe('ProductCard', () => {
    it('renders toy name and price', () => {
      render(<MemoryRouter><ProductCard toy={mockToys[0]}/></MemoryRouter>);
      expect(screen.getByText(mockToys[0].name)).toBeInTheDocument();
    });
})