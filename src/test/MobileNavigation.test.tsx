
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";

import MobileNavigation from "@/pages/layout/MobileNavigation";

async function renderMobileNavigation() {
  const user = userEvent.setup();

  const i18n = createInstance();

  await i18n.init({
    lng: "en",
    fallbackLng: "en",
    resources: {
      en: {
        translation: {
          navigation: {
            home: "Home",
            stack: "Stack",
            projects: "Projects",
            resume: "Resume",
          },
        },
      },
    },
  });

  const downloadResume = vi.fn();

  render(
    <I18nextProvider i18n={i18n}>
      <MemoryRouter initialEntries={["/projects"]}>
        <MobileNavigation downloadResume={downloadResume} />
      </MemoryRouter>
    </I18nextProvider>,
  );

  return { user, downloadResume };
}

// Test 1: Menu is closed initially
test("mobile menu is closed by default", async () => {
  await renderMobileNavigation();

  const menuButton = screen.getByRole("button", {
    name: "Open navigation menu",
  });

  expect(menuButton).toHaveAttribute("aria-expanded", "false");

  expect(
    screen.queryByRole("navigation", {
      name: "Mobile navigation",
    }),
  ).not.toBeInTheDocument();
});

// Test 2: Open menu
test("opens the mobile menu when clicked", async () => {
  const { user } = await renderMobileNavigation();

  const menuButton = screen.getByRole("button", {
    name: "Open navigation menu",
  });

  await user.click(menuButton);

  expect(menuButton).toHaveAttribute("aria-expanded", "true");

  expect(
    screen.getByRole("navigation", {
      name: "Mobile navigation",
    }),
  ).toBeInTheDocument();
});

// Test 3: Close menu
test("closes the mobile menu when clicked again", async () => {
  const { user } = await renderMobileNavigation();

  await user.click(
    screen.getByRole("button", {
      name: "Open navigation menu",
    }),
  );

  await user.click(
    screen.getByRole("button", {
      name: "Close navigation menu",
    }),
  );

  expect(
    screen.queryByRole("navigation", {
      name: "Mobile navigation",
    }),
  ).not.toBeInTheDocument();
});

// Test 4: Navigation link closes menu
test("closes the menu when a navigation link is clicked", async () => {
  const { user } = await renderMobileNavigation();

  await user.click(
    screen.getByRole("button", {
      name: "Open navigation menu",
    }),
  );

  const navigation = within(
    screen.getByRole("navigation", {
      name: "Mobile navigation",
    }),
  );

  await user.click(
    navigation.getByRole("link", { name: "Home" }),
  );

  expect(
    screen.queryByRole("navigation", {
      name: "Mobile navigation",
    }),
  ).not.toBeInTheDocument();
});

// Test 5: Resume button
test("calls downloadResume and closes the menu", async () => {
  const { user, downloadResume } = await renderMobileNavigation();

  await user.click(
    screen.getByRole("button", {
      name: "Open navigation menu",
    }),
  );

  const navigation = within(
    screen.getByRole("navigation", {
      name: "Mobile navigation",
    }),
  );

  await user.click(
    navigation.getByRole("button", { name: "Resume" }),
  );

  expect(downloadResume).toHaveBeenCalledTimes(1);

  expect(
    screen.queryByRole("navigation", {
      name: "Mobile navigation",
    }),
  ).not.toBeInTheDocument();
});

// Test 6: Escape key closes menu and restores focus
test("closes menu on Escape and restores focus", async () => {
  const { user } = await renderMobileNavigation();

  await user.click(
    screen.getByRole("button", {
      name: "Open navigation menu",
    }),
  );

  const menuButton = screen.getByRole("button", {
    name: "Close navigation menu",
  });

  await user.keyboard("{Escape}");

  expect(
    screen.queryByRole("navigation", {
      name: "Mobile navigation",
    }),
  ).not.toBeInTheDocument();

  expect(menuButton).toHaveFocus();
});

// Test 7: Current route
test("marks the current navigation link as active", async () => {
  const { user } = await renderMobileNavigation();

  await user.click(
    screen.getByRole("button", {
      name: "Open navigation menu",
    }),
  );

  const navigation = within(
    screen.getByRole("navigation", {
      name: "Mobile navigation",
    }),
  );

  expect(
    navigation.getByRole("link", {
      name: "Projects",
      current: "page",
    }),
  ).toHaveAttribute("href", "/projects");

  expect(
    navigation.getByRole("link", { name: "Home" }),
  ).not.toHaveAttribute("aria-current");
});
