export const WORD_LIST = [
    "Ocean", "Clock", "Silence", "Mountain", "Coffee", "Shadow",
    "Cyberpunk", "Bridge", "Mirror", "Keys", "Window", "Rain",
    "Library", "Ticket", "Radio", "Ghost", "Ladder", "Moon",
    "Forest", "Chain", "Desert", "Neon", "Mask", "Stairs"
];

export const CONSTRAINTS = [
    { id: 1, text: "No adjectives allowed", type: "linguistic" },
    { id: 2, text: "Must involve water", type: "thematic" },
    { id: 3, text: "For children under 5", type: "audience" },
    { id: 4, text: "Costs $0 to implement", type: "resource" },
    { id: 5, text: "100 years in the future", type: "temporal" },
    { id: 6, text: "Must use a subscription model", type: "business" },
    { id: 7, text: "Forbidden word: 'App'", type: "negative" },
    { id: 8, text: "Solve a problem for cats", type: "target" },
];

export const getRandomItems = (array, count) => {
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};
