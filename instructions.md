Here's another coding exercise on conditionals.

**Objective:** Create a program that prompts the user for their test score and determines their letter grade (A, B, C, D, or F) using an `if-else if-else` block.

## Steps

1. Prompt the user to enter their test score out of 100, and assign the input parsed as a float to a variable named `score`.
```javascript
const score = parseFloat(prompt('Enter your test score out of 100:'));
```

2. Write an `if statement` checking if the value of the `score` is greater than or equal to `90`.
```javascript
if (score >= 90) {
```

3. Inside the `if statement`, use `console.log` to output the message `'Your grade is A'`.
```javascript
  console.log('Your grade is A');
}
```

4. Create an `else if statement` for when the value of the `score` is greater than or equal to `80`.
```javascript
else if (score >= 80) {
```

5. Inside the `else if statement`, use `console.log` to output the message `'Your grade is B'`.
```javascript
  console.log('Your grade is B');
}
```

6. Create another `else if statement` for when the value of the `score` is greater than or equal to `70`.
```javascript
else if (score >= 70) {
```

7. Inside the `else if statement`, use `console.log` to output the message `'Your grade is C'`.
```javascript
  console.log('Your grade is C');
}
```

8. Create another `else if statement` for when the value of the `score` is greater than or equal to `60`.
```javascript
else {
```

9. Inside the `else if statement`, use `console.log` to output the message `'Your grade is D'`.
```javascript
  console.log('Your grade is D');
}
```



12. Now run the code and enter different test scores to see the corresponding outputs. 

Output 1:
```
Enter your test score out of 100: > 95
Your grade is A
```
Output 2:
```
Enter your test score out of 100: > 82
Your grade is B
```
Output 3:
```
Enter your test score out of 100: > 75
Your grade is C
```
Output 4:
```
Enter your test score out of 100: > 65
Your grade is D
```

## Challenge
If test score lower than `60`, your grade is `F`.

Output 5:
```
Enter your test score out of 100: > 45
Your grade is F
```
<details>
<summary>Full Code</summary>

```javascript
const score = parseFloat(prompt('Enter your test score out of 100:'));

if (score >= 90) {
  console.log('Your grade is A');
} else if (score >= 80) {
  console.log('Your grade is B');
} else if (score >= 70) {
  console.log('Your grade is C');
} else if (score >= 60) {
  console.log('Your grade is D');
} else {
  console.log('Your grade is F');
}
```

</details>
