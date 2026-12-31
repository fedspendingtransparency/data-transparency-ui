/**
 * @jest-environment jsdom
 */
import React from 'react';
import { getNodeText } from '../../helpers/nodeTextHelper';

describe('getNodeText', () => {
    it('returns strings and numbers as text', () => {
        expect(getNodeText('Explore')).toBe('Explore');
        expect(getNodeText(42)).toBe('42');
    });

    it('returns the text inside an element', () => {
        expect(getNodeText(<span>Explore</span>)).toBe('Explore');
    });

    it('joins the text of nested elements and arrays with single spaces', () => {
        const node = (
            <div>
                <i className="icon" />
                <span>Explore <b>Agency</b></span>
                {['Profiles', 'now']}
            </div>
        );
        expect(getNodeText(node)).toBe('Explore Agency Profiles now');
    });

    it('goes through fragments', () => {
        expect(getNodeText(<><span>One</span><span>Two</span></>)).toBe('One Two');
    });

    it('collapses runs of whitespace and trims', () => {
        expect(getNodeText('  a \n  b  ')).toBe('a b');
    });

    it('ignores null, undefined, booleans and functions', () => {
        expect(getNodeText(null)).toBe('');
        expect(getNodeText(undefined)).toBe('');
        expect(getNodeText(false)).toBe('');
        expect(getNodeText(() => 'x')).toBe('');
        expect(getNodeText(<span>{null}{false}Only this</span>)).toBe('Only this');
    });

    it('is empty for markup with no text, such as an icon', () => {
        expect(getNodeText(<i className="icon" />)).toBe('');
    });

    it('never returns "[object Object]"', () => {
        expect(getNodeText({ some: 'object' })).toBe('');
        expect(getNodeText([{ some: 'object' }, <b key="b">text</b>])).toBe('text');
    });
});
