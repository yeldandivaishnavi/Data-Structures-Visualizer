// --- Global Variables ---
let currentDS = 'array';
let animationSpeed = 500;
let data = []; // Main data store for Array, Stack, Queue, LL
let bstRoot = null; // Separate root for BST
let isAnimating = false;

// --- Helper Functions ---
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const getSpeed = ()