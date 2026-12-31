/**
 * nodeTextHelper.js
 */

import React from 'react';

/**
 * The plain text of a React node: what a screen reader would read from it. Strings and numbers are kept, elements
 * and fragments are searched through their children, and anything else (null, booleans, functions) is ignored.
 * Used for attributes like aria-label and title, which need a string and become "[object Object]" if given markup.
 *
 * @param {*} node - a string, number, element, or array of them
 * @returns {string} the text, with runs of whitespace collapsed
 */
const collectText = (node) => {
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(collectText).join(' ');
    if (React.isValidElement(node)) return collectText(node.props?.children);
    return '';
};

export const getNodeText = (node) => collectText(node).replace(/\s+/g, ' ').trim();

export default getNodeText;
