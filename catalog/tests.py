from django.contrib.auth import get_user_model
from django.contrib.staticfiles.finders import find
from django.test import TestCase
from django.urls import reverse


class LanguageToggleTests(TestCase):
    def test_language_toggle_is_available_on_all_pages(self):
        for page in ("home", "cement", "contact"):
            with self.subTest(page=page):
                response = self.client.get(reverse(page))

                self.assertEqual(response.status_code, 200)
                self.assertContains(response, 'data-language-toggle')
                self.assertContains(response, 'catalog/js/language-toggle.js')

    def test_language_toggle_script_is_discoverable_as_a_static_asset(self):
        self.assertIsNotNone(find("catalog/js/language-toggle.js"))


class HomeHeaderTests(TestCase):
    def test_home_page_has_one_compact_header_and_keeps_contact_details(self):
        response = self.client.get(reverse("home"))
        content = response.content

        self.assertEqual(content.count(b"<header"), 1)
        header = content.split(b'<header class="site-header">', 1)[1].split(b"</header>", 1)[0]
        self.assertIn(b"POWER TECH", header)
        self.assertIn(b"<nav>", header)
        self.assertNotIn(b"Padauk Street", header)
        self.assertIn(b"Padauk Street", content)


class ProjectAdminAccessTests(TestCase):
    def test_project_management_link_is_only_shown_to_staff(self):
        home_url = reverse("home")

        self.assertNotContains(self.client.get(home_url), "Manage Projects")

        staff_user = get_user_model().objects.create_superuser(
            username="project-admin",
            email="project-admin@example.com",
            password="test-password",
        )
        self.client.force_login(staff_user)

        self.assertContains(self.client.get(home_url), reverse("admin:catalog_project_changelist"))

    def test_staff_can_open_project_management_page(self):
        staff_user = get_user_model().objects.create_superuser(
            username="project-admin",
            email="project-admin@example.com",
            password="test-password",
        )
        self.client.force_login(staff_user)

        response = self.client.get(reverse("admin:catalog_project_changelist"))

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Projects")
        self.assertContains(response, "Add project")
