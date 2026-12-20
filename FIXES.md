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
1. citizen submits a broken street light request test: A strict mode violation error was thrown when the test attempted to check whether the success message was visible. getByText('Your service request has been submitted successfully!') resolved to two elements insread of one.
2. the new request shows up in My Requests as Submitted test: When executed on its own, the test failed with the error Error: locator.fill: value: expected string, got undefined.

**Root cause (why it failed):**
1. Two elements on the page matched the text of the success notification, making the locator ambiguous. Additionally, the success notification is temporary and disappears after the page redirects, which may cause timing issues.
2. The createdTitle variable was declared outside the test but was initilized only in the first test, resulting in a variable that was undefined in the second test.

**Fix (what I changed and why this is the right fix):**
1. Used getByTestId('cs-submit-success') to locate the success notification directly and toContainText() to verify its text. This makes the locator more specific and removes the need for an additional text locator.
2. Initialized it inside the test, made a new request with this title and then searched for the result in the My Requests page. Also a verification for being redirected to the right page was added for a more reliable test.
