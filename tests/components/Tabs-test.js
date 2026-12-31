/**
 * @jest-environment jsdom
 *
 */
import React from 'react';
import {
    render, screen, fireEvent
} from '@testing-library/react';
import Tabs from '../../components/tabs/Tabs';

const defaultProps = {
    types: [
        {
            internal: 'name',
            label: 'Names'
        },
        {
            internal: 'dates',
            label: 'Dates',
            count: 23,
            tooltip: (<div>:wave:</div>)
        }
    ],
    active: 'name',
    switchTab: () => {}
};

const switchTab = (tab) => {
    defaultProps.active = tab;
};

const iconLabel = (<span data-testid="icon-label"><i data-testid="icon" />Custom text</span>);

describe('Tabs', () => {
    defaultProps.switchTab = beforeEach(() => {
        defaultProps.active = 'name';
        defaultProps.switchTab = switchTab;
    });
    it('it should show default active tab', () => {
        render(<Tabs {...defaultProps} />);
        expect(screen.getByTitle('Show Names').classList.contains('active')).toBeTruthy();
    });
    it('it should switch tab', async () => {
        const { rerender } = render(<Tabs {...defaultProps} />);
        fireEvent.click(screen.getByTitle('Show Dates'));
        rerender(<Tabs {...defaultProps} />);
        expect(screen.getByTitle('Show Dates').classList.contains('active')).toBeTruthy();
    });
    it('it should show counts', () => {
        render(<Tabs {...defaultProps} />);
        expect(screen.getByText('23')).toBeTruthy();
    });
    it('it should show tooltip', () => {
        const { container } = render(<Tabs {...defaultProps} />);
        expect(container.querySelector('.tooltip__hover-wrapper')).toBeTruthy();
    });
    it('it should not switch tab when tab is disabled', async () => {
        defaultProps.types[1] = { internal: 'dates', label: 'Dates', disabled: true };
        const { rerender } = render(<Tabs {...defaultProps} />);
        fireEvent.click(screen.getByTitle('Show Dates'));
        rerender(<Tabs {...defaultProps} />);
        expect(screen.getByTitle('Show Dates').classList.contains('active')).toBeFalsy();
    });
    describe('labelContent', () => {
        const withContent = {
            ...defaultProps,
            types: [
                { internal: 'name', label: 'Names', labelContent: iconLabel },
                { internal: 'dates', label: 'Dates' }
            ]
        };

        it('should show the labelContent in place of the label text', () => {
            render(<Tabs {...withContent} />);
            expect(screen.getByTestId('icon-label')).toBeTruthy();
            expect(screen.getByTestId('icon')).toBeTruthy();
            expect(screen.getByText('Custom text')).toBeTruthy();
        });
        it('should still show the label text for tabs without labelContent', () => {
            render(<Tabs {...withContent} />);
            expect(screen.getByText('Dates')).toBeTruthy();
        });
        it('should name the tab from the label text, not the labelContent', () => {
            render(<Tabs {...withContent} />);
            const tab = screen.getByTitle('Show Names');
            expect(tab.getAttribute('aria-label')).toBe('Show Names');
            expect(tab.getAttribute('title')).not.toMatch(/object Object/);
            expect(tab.getAttribute('aria-label')).not.toMatch(/object Object/);
        });
        it('should switch tab when a tab with labelContent is clicked', () => {
            const calls = [];
            render(<Tabs {...withContent} active="dates" switchTab={(t) => calls.push(t)} />);
            fireEvent.click(screen.getByTitle('Show Names'));
            expect(calls).toEqual(['name']);
        });
        it('should keep the count and tooltip beside the labelContent', () => {
            const types = [{
                internal: 'dates', label: 'Dates', labelContent: iconLabel, count: 23, tooltip: (<div>:wave:</div>)
            }];
            const { container } = render(<Tabs {...withContent} types={types} active="dates" />);
            expect(screen.getByText('23')).toBeTruthy();
            expect(container.querySelector('.tooltip__hover-wrapper')).toBeTruthy();
            expect(screen.getByTestId('icon-label')).toBeTruthy();
        });
    });
});
