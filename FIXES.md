# Fixes · Checkpoint 2

Fill in one section per broken test. Two or three sentences each are enough.

## Broken test 1 · `tests/broken/login-header.spec.ts`

**What I saw (the error):**
A strict mode violation error was thrown when the test attempted to click on the Login button. getByRole('button', { name: 'Login' }) resolved to six elements instead of one.

**Root cause (why it failed):**
The substring match made by getByRole() is case-insensitive, hence the locator matched the actual login button alongside all the other buttons whose names contained the substring 'login'. 

**Fix (what I changed and why this is the right fix):**
Changed the locator to getByRole('button', { name: 'Login', exact: true}). This way the only the button with the exact name "Login" will be matched.

## Broken test 2 · `tests/broken/my-requests.spec.ts`

**What I saw (the error):**

**Root cause (why it failed):**

**Fix (what I changed and why this is the right fix):**
