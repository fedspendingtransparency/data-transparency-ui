/**
 * @jest-environment jsdom
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CardButton from '../../components/cards/CardButton';

const markup = (<span className="custom">Explore <b>Agency</b> Profiles</span>);

describe('CardButton accessible name', () => {
    it('uses the text when it is a string', () => {
        render(<CardButton text="Explore Agency Profiles" variant="text" action={() => {}} />);
        expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Explore Agency Profiles');
    });

    it('uses the text of the markup when text is markup, never "[object Object]"', () => {
        const { container } = render(<CardButton text={markup} variant="text" action={() => {}} />);
        const button = container.querySelector('.card__button--borderless button');
        expect(button.getAttribute('aria-label')).toBe('Explore Agency Profiles');
        expect(button.getAttribute('aria-label')).not.toMatch(/object Object/);
        expect(button.querySelector('.custom')).toBeTruthy();
    });

    it('uses the text of the markup when it is passed as children', () => {
        render(<CardButton variant="text" action={() => {}}>{markup}</CardButton>);
        expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Explore Agency Profiles');
    });

    it.each([
        ['primary', 'card__button--primary'],
        ['secondary', 'card__button--secondary'],
        ['text', 'card__button--borderless']
    ])('names the %s button from markup', (variant, className) => {
        const { container } = render(<CardButton text={markup} variant={variant} action={() => {}} />);
        const button = container.querySelector(`.${className} button`);
        expect(button.getAttribute('aria-label')).toBe('Explore Agency Profiles');
    });

    it('names a button that only performs an action from markup', () => {
        render(<CardButton text={markup} onlyPerformAction action={() => {}} />);
        expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Explore Agency Profiles');
    });

    it('names a government link button from markup', () => {
        render(<CardButton text={markup} govLink link="/agency" />);
        expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Explore Agency Profiles');
    });

    it('does not label a markup-only icon button "[object Object]"', () => {
        render(<CardButton text={<i className="icon" />} variant="text" action={() => {}} />);
        expect(screen.getByRole('button').getAttribute('aria-label') || '').not.toMatch(/object Object/);
    });

    it('still runs the action when clicked', () => {
        const action = jest.fn();
        render(<CardButton text={markup} variant="text" action={action} />);
        fireEvent.click(screen.getByRole('button'));
        expect(action).toHaveBeenCalledTimes(1);
    });
});
