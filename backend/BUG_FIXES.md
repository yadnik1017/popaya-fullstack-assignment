# Bug Fixes Documentation

## Bug 1 – Missing Express Dependency
Issue:
The application crashed because the Express package was not installed.

Fix:
Initialized npm project and installed Express dependency using:
npm init -y
npm install express

---

## Bug 2 – Undefined Variable in /users Route
Issue:
The route returned `userList`, which was not defined.

Fix:
Replaced `userList` with `allUsers`.

---

## Bug 3 – Incorrect Type Comparison in /users/:id
Issue:
Request params are strings, while IDs were numbers.

Fix:
Converted request param to Number before comparison.

---

## Bug 4 – Missing Return Statement
Issue:
`getUserById()` function did not return any value.

Fix:
Added return statement.

---

## Bug 5 – Typo in notes.length
Issue:
Used `lenght` instead of `length`.

Fix:
Corrected property name.

---

## Bug 6 – Undefined Function
Issue:
`fetchExternalData()` function was called but not defined.

Fix:
Created mock async function for external data.

---

## Bug 7 – Assignment Instead of Comparison
Issue:
`if (notes = [])` assigned value instead of checking condition.

Fix:
Replaced with `notes.length === 0`.

---

## Bug 8 – Incorrect Function Reference
Issue:
`generateNoteId` function reference was stored instead of executing it.

Fix:
Called function properly using `generateNoteId()`.

---

## Bug 9 – Weak Input Validation
Issue:
Validation allowed incomplete note data.

Fix:
Added proper validation using OR conditions.

---

## Bug 10 – Incorrect ID Comparison in Delete Route
Issue:
String ID was compared with numeric ID.

Fix:
Converted request param to Number.

---

## Bug 11 – Missing Error Handling in Delete Route
Issue:
Deleting invalid note ID caused incorrect behavior.

Fix:
Added 404 validation for missing notes.

---

## Bug 12 – Undefined Variable in Update Route
Issue:
Used `username` instead of `name`.

Fix:
Updated assignment to `user.name = name`.

---

## Bug 13 – Assignment Inside Filter Condition
Issue:
Used assignment operator `=` instead of comparison operator.

Fix:
Changed to strict equality `===`.

---

## Bug 14 – Authentication Logic Issue
Issue:
Login succeeded if either email OR password matched.

Fix:
Changed condition to require BOTH email and password.

---

## Bug 15 – Incorrect Use of filter()
Issue:
`filter()` returns array, but object property access was attempted.

Fix:
Replaced `filter()` with `find()`.

---

## Bug 16 – String Concatenation in Sum Route
Issue:
Values could concatenate as strings instead of adding numerically.

Fix:
Converted inputs using `Number()`.

---

## Bug 17 – Incorrect Server Port Message
Issue:
Server was running on port 3000 but logging 5000.

Fix:
Updated console message to correct port.