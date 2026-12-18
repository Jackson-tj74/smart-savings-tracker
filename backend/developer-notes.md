 # Developer Notes

 # notes 1:

This file contains useful JavaScript concepts, code snippets, explanations, and development tips that I learn while coding.

---

## 1. JavaScript

### 1.1 Remove All Whitespace from a String

**Code:**
```javascript
set: (value) => value.replace(/\s+/g, "")
```

**Explanation:**

- `set`: Defines how the value should be modified before being saved.
- `value`: The input value provided by the user.
- `replace()`: Replaces matching characters with another value.
- `/\s+/g`: Regular expression that matches all consecutive whitespace characters.
- `\s`: Matches whitespace characters such as spaces, tabs, and newlines.
- `+`: Matches one or more consecutive occurrences.
- `g`: Global flag that searches throughout the entire string.
- `""`: Replaces the matched whitespace with an empty string, effectively removing it.

**Example:**

```javascript
const value = "John Doe 123";

const result = value.replace(/\s+/g, "");

console.log(result); // "JohnDoe123"
```

**Key Takeaway:**

This expression removes all whitespace characters from a string, including spaces between words.

**Related Concept:**
- `trim()` – Removes whitespace only from the beginning and end of a string.
- `replace()` – Replaces matching characters or patterns in a string.

---------------------------------------------------------------

# notes 2:

`routeBodyValidation`: exist in middlwares it Validate request body

`routeQueryValidation`:exist in middlwares Validate request query

`repositories`: work with database