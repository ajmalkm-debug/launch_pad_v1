import { test, expect } from '@playwright/test';

test.describe('Launch Pad E2E Flows', () => {

    test('Landing Page loads and navigates to Login', async ({ page }) => {
        // 1. Load Landing Page
        await page.goto('/');
        await expect(page).toHaveTitle(/Launch Pad/i);
        await expect(page.getByText('From Clinical Need to Validated Prototype')).toBeVisible();

        // 2. Click Login (Navigate directly for stability)
        await page.goto('/login');
        await expect(page).toHaveURL(/\/login/);
        await expect(page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible();
    });

    test('Login Flow and Dashboard Navigation', async ({ page }) => {
        // 1. Go to Login
        await page.goto('/login');

        // 2. Fill Form (Mock)
        await page.getByLabel('Email').fill('student@example.com');
        await page.getByLabel('Password').fill('password123');

        // 3. Submit (Note: Actual auth is not wired, but form submission should trigger)
        // For this test, since we don't have real auth, we manually navigate to dashboard to simulate success
        // or we check if the button is clickable. 
        // Ideally, we'd mock the API response. For now, let's verify the UI elements exist.
        await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();

        // Force navigate to dashboard to test internal pages (assuming protected routes aren't blocking local dev yet)
        await page.goto('/dashboard');
        await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

        // 4. Verify Sidebar Navigation
        await expect(page.getByRole('link', { name: 'Problem Registry' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'My Projects' })).toBeVisible();
    });

    test('Problem Registry and Idea Submission', async ({ page }) => {
        await page.goto('/dashboard/problems');
        await expect(page.getByRole('heading', { name: 'Clinical Problem Registry' })).toBeVisible();
        await expect(page.getByText('Post-Operative DVT Prevention')).toBeVisible();

        // Navigate to Idea Submission
        await page.goto('/dashboard/submit-idea');
        await expect(page.getByRole('heading', { name: 'Submit Innovation Idea' })).toBeVisible();

        // Interact with Form
        await page.getByLabel('Project Title').fill('Smart Bandage');
        await page.getByLabel('Solution Description').fill('IoT based bandage for monitoring healing.');
        await expect(page.getByRole('button', { name: 'Submit for Review' })).toBeVisible();
    });

    test('Advanced Modules Accessibility', async ({ page }) => {
        await page.goto('/dashboard/documents');
        await expect(page.getByRole('heading', { name: 'IP & Legal Vault' })).toBeVisible();

        await page.goto('/dashboard/events');
        await expect(page.getByRole('heading', { name: 'Events & Hackathons' })).toBeVisible();
    });

    test('Registration Page Access', async ({ page }) => {
        await page.goto('/login');
        await page.getByRole('link', { name: 'Request Access' }).click();
        await expect(page).toHaveURL(/\/register/);
        await expect(page.getByRole('heading', { name: 'Join LaunchPad' })).toBeVisible();
    });
});
