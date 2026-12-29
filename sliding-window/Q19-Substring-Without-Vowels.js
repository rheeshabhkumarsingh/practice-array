/**
 * Level 5: String Sliding Window
Now move from arrays to strings.
Q19. Longest Substring Without Vowels
Example
s = "abcefg"

Output:
2

Substring:
"fg"
 */

function withoutVowel(s) {
    let vowles = ['a', 'e', 'i', 'o', 'u']
    let pleft = 0;
    let max = 0;

    for(let i= 0; i<s.length ;i++) {
        if(vowles.includes(s.charAt(i))) pleft = i+1;
        max = Math.max(max, i-pleft+1)
    }

    console.log(max)
}

withoutVowel('abcefg')