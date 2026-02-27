## Prompts
Build a multi-step registration form in React with 3 steps:
1. Personal Information
2. Account Details
3. Review & Submit
Use useState in the parent component to manage all form data.
Ensure data persists when navigating between steps.

Add real-time validation to the multi-step form:
- Email must contain @ and follow proper format (use regex)
- Password must be at least 8 characters
- Confirm Password must match Password
- Show error messages below inputs
- Disable Next button until all fields are valid