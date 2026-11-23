import { fireEvent, render, screen, within } from "@testing-library/react";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";

import MainNavigation from "@/pages/layout/MainNavigation";

async function renderNavigation() {
  const i18n = createInstance();
  await i18n.init({
    lng: "en",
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
        <MainNavigation downloadResume={downloadResume} />
      </MemoryRouter>
    </I18nextProvider>,
  );

  const navigation = within(
    screen.getByRole("navigation", { name: "Main navigation" }),
  );
  return { navigation, downloadResume };
}

test("links to the homepage and marks the current page", async () => {
  const { navigation } = await renderNavigation();

  expect(
    navigation.getByRole("link", { name: "Go to homepage" }),
  ).toHaveAttribute("href", "/");
  expect(navigation.getByRole("link", { name: "Projects", current: "page" }))
    .toHaveAttribute("href", "/projects");
  expect(navigation.getByRole("link", { name: "Home" }))
    .not.toHaveAttribute("aria-current");
});

test("calls the resume handler when the resume button is clicked", async () => {
  const { navigation, downloadResume } = await renderNavigation();

  fireEvent.click(navigation.getByRole("button", { name: "Resume" }));

  expect(downloadResume).toHaveBeenCalledTimes(1);
});
