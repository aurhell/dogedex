import { test, expect } from "@playwright/test"

test.describe("Feature: Navigate the application", () => {
  test("Given the app is loaded, When I visit the root URL, Then the page should load successfully", async ({ page }) => {
    // Given - the app is loaded
    // When - I visit the root URL
    await page.goto("/")

    // Then - the page should load successfully
    const header = page.locator("header")
    await expect(header).toBeVisible()
  })

  test("Given I'm on the home page, When I check the navigation, Then I should see links to Dogs", async ({ page }) => {
    // Given - I'm on the home page
    await page.goto("/")

    // When - I check the navigation
    const dogsLink = page.locator("a:has-text('Dogs')")

    // Then - I should see links to Dogs
    await expect(dogsLink).toBeVisible()
  })

  test("Given I'm on the home page, When I click on the Create dog link, Then I should navigate to the create page", async ({ page }) => {
    // Given - I'm on the home page
    await page.goto("/")

    // When - I click on the Create dog link
    await page.locator("a:has-text('Create dog')").click()

    // Then - I should navigate to the create page
    await expect(page).toHaveURL(/\/dogs\/create/)
  })

  test("Given I'm on the home page, When I click on the Dogs link, Then I should navigate to the dogs page", async ({ page }) => {
    // Given - I'm on the home page
    await page.goto("/")

    // When - I click on the Dogs link
    await page.locator("a:has-text('Dogs')").click()

    // Then - I should navigate to the dogs page
    await expect(page).toHaveURL(/\/dogs/)
  })
})
