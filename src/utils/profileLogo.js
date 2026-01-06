export const generateColorFromString = (input) => {
        let hash = 0;
        for (let i = 0; i < input.length; i++) {
            hash = input.charCodeAt(i) + (hash * 31);
        }

        const hue = hash % 360;
        return `hsl(${hue}, 70%, 80%)`;
    };

export const generateTextColorFromString = (input) => {
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
        hash = input.charCodeAt(i) + (hash * 31);
    }

    const hue = hash % 360;
    return `hsl(${hue}, 70%, 30%)`; // darker text
};