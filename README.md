# Weby — Educational Web Platform

Weby is a front-end educational website built with HTML, CSS, JavaScript, and Bootstrap. Its pages introduce web-development topics and provide a small learning-resource experience.

## Live demo

[Open Weby](https://mohamed-faez-barakat.github.io/Weby/) · [Screenshot gallery](https://mohamed-faez-barakat.github.io/Weby/screenshots.html)

## Screenshots

Actual browser captures of the deployed website on December 27, 2026.

![Weby home page](screenshots/home.jpg)

![Courses overview](screenshots/courses.jpg)

![Study planner with a calculated result](screenshots/study-planner.jpg)

## Project walkthrough

| Page | Role |
| --- | --- |
| [Home](index.html) | Entry point to the learning website |
| [Courses](courses%20overview.html) | Overview of learning topics |
| [Resource library](resource%20library.html) | Learning resources |
| [HTML](html.html), [CSS](css.html), [JavaScript](JS.html), [Bootstrap](bootstrap.html) | Individual lesson pages |
| [Contact](contact.html) and [form](form.html) | Example front-end form interfaces |

## Portfolio highlights

- Multi-page navigation and consistent styling using HTML, CSS, and Bootstrap.
- Local media assets and embedded lesson videos.
- Static front-end project; forms should be treated as demos, not a service that stores or sends submissions.

## Deployment and verification

Published on GitHub Pages with HTTPS. The home page, course navigation, contact demo and study calculator were verified in a desktop browser. The planner runs locally without collecting personal information; it rejects invalid inputs. Run `node security_test.cjs` to repeat the local regression test. Mobile layout, embedded media permissions and all lesson videos still require separate verification.

## Topics and pages

- HTML, CSS, JavaScript, and Bootstrap learning pages
- Course overview and resource-library pages
- About and contact pages
- Example form and success pages
- Embedded lesson videos

## Built with

- HTML
- CSS
- JavaScript
- Bootstrap

## Run locally

1. Clone or download this repository.
2. Keep the HTML, CSS, image, and MP4 files in their existing relative locations.
3. Open `index.html` in a browser.

For local development, you can also open the folder in Visual Studio Code and use the Live Server extension.

## Notes

The videos are referenced directly by the HTML pages, so do not remove or rename the MP4 files unless you also update the corresponding `<source>` paths. This repository is a static front-end project and does not currently include a backend service.
