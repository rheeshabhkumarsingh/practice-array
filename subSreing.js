//longest substring without repeating character

function logestSubstring(str) {
    let max = -Infinity;
    let startPointer = 0;
    let countStr = {}
    for(let i = 0; i< str.length; i++) {
        if(countStr[str.charAt(i)]) {
            max = Math.max(max, i-startPointer);
            startPointer = countStr[str.charAt(i)] + 1;
            delete countStr[str.charAt(i)]
        }
        countStr[str.charAt(i)] = i
    }
    console.log(max)
}

logestSubstring('abcddabcefra');


// wrong approach

/*
correct solution gemini:

function longestSubstring(str) {
    if (str.length === 0) return 0;

    let max = 0;
    let startPointer = 0;
    const lastSeen = new Map(); // char -> most recent index

    for (let i = 0; i < str.length; i++) {
        const char = str[i];

        if (lastSeen.has(char) && lastSeen.get(char) >= startPointer) {
            startPointer = lastSeen.get(char) + 1;
        }

        lastSeen.set(char, i);
        max = Math.max(max, i - startPointer + 1);
    }

    return max;
}
*/