
export const normalizeName = (name: string): string => {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^\p{L}\p{N}]/gu, '');
};

export const slugify = (text: string): string => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
};
