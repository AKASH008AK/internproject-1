# Wireframe Layout Document - LEE Tech Leap Solutions

This document describes the spatial layout and structural blueprint of the LEE Tech Leap Solutions landing page. It defines the layout grid, responsive breakdowns, and component arrangements.

---

## 1. Visual Wireframe Blueprint

Below is the low-fidelity layout structure of the landing page:

![Website Wireframe Layout](assets/images/wireframe.png)

---

## 2. Desktop vs. Mobile Layout Outline

### Desktop Layout (1200px and up)
*   **Grid System**: 12-Column Grid with `max-width: 1200px` container.
*   **Header**: 1-row layout (Flex Row) with Logo (Left), Menu Links (Center), CTA Button (Right).
*   **Hero Section**: 2-Column Split (`1.1fr` Left Content, `0.9fr` Right Illustration). Bottom row contains a 4-Column Stats Grid.
*   **About Section**: 3-Column Grid (`1fr` each) displaying About, Mission, and Vision Cards.
*   **Services Grid**: 3-Column Grid with flex wrapping.
*   **Why Choose Us**: 3-Column Grid (`1fr` each).
*   **Timeline Process**: Vertical center alignment with alternating text boxes or straight progress line layout.
*   **Portfolio Grid**: 3-Column layout (`1fr` each) with filters header.
*   **Contact Section**: 2-Column Split (`0.85fr` Left Info, `1.15fr` Right Form).
*   **Footer**: 4-Column Row (Logo & Description, Quick Links, Services, Contact Details).

### Mobile Layout (Under 767px)
*   **Grid System**: Single Column Grid (`100%` width) with `padding: 0 24px`.
*   **Header**: Sticky row. Navigation menu is hidden behind an animated Hamburger icon (`menuToggle`). Clicking it expands a full-screen vertical menu dropdown.
*   **Hero Section**: Stacked layout. Content slides to the top; Illustration scales below it. Statistics grid adjusts to 1-Column.
*   **Cards (About, Services, Choose Us)**: Wraps into a single vertical scroll stack.
*   **Timeline Process**: Left-aligned timeline progress bar. Node markers stay on the left; card items expand on the right.
*   **Contact Section**: Stacked vertically. Contact Details on top; Form placed below it.
*   **Footer**: Stacked vertically into a single column.

---

## 3. Structural ASCII Wireframes

### Header & Navigation Bar
```
+-----------------------------------------------------------------------------------------+
|  [LOGO] LEE TECH LEAP   Home  About  Services  Portfolio  Testimonials  FAQ   [CTA BUTTON] |
+-----------------------------------------------------------------------------------------+
```

### Hero Section & Stats Bar
```
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|  [BADGE: Tagline & Motto]                       +----------------------------------+    |
|  ACCELERATE YOUR                                |                                  |    |
|  DIGITAL GROWTH                                 |                                  |    |
|                                                 |      [GROWTH SVG GRAPHIC]        |    |
|  We help businesses generate quality            |     Animated nodes, rockets      |    |
|  leads and grow...                              |                                  |    |
|                                                 |                                  |    |
|  [Book Consultation]   [Our Services ->]        +----------------------------------+    |
|                                                                                         |
|  +-----------------------------------------------------------------------------------+  |
|  |  100+ Projects    |   50+ Clients     |  95% Satisfaction   |   24/7 Support      |  |
|  +-----------------------------------------------------------------------------------+  |
+-----------------------------------------------------------------------------------------+
```

### About Cards Grid
```
+-----------------------------------------------------------------------------------------+
|                                    WHO WE ARE                                           |
|                       Empowering Brands With Digital Strategy                           |
|                                                                                         |
|  +---------------------+       +---------------------+       +---------------------+    |
|  | [Rocket Icon]       |       | [Target Icon]       |       | [Eye Icon]          |    |
|  | Who We Are          |       | Our Mission         |       | Our Vision          |    |
|  | A team of passionate|       | To translate leads  |       | To become global    |    |
|  | marketers...        |       | into organic tech...|       | growth leaders...   |    |
|  +---------------------+       +---------------------+       +---------------------+    |
+-----------------------------------------------------------------------------------------+
```

### Services Grid (3x4 Layout)
```
+-----------------------------------------------------------------------------------------+
|                                    WHAT WE DO                                           |
|                            Our Specialized Services                                     |
|                                                                                         |
|  +--------------------+   +--------------------+   +--------------------+               |
|  | [Icon] SEO         |   | [Icon] SMM         |   | [Icon] SEM         |               |
|  | Boost rankings...  |   | Create community.. |   | Paid advertising.. |               |
|  | [Learn More ->]    |   | [Learn More ->]    |   | [Learn More ->]    |               |
|  +--------------------+   +--------------------+   +--------------------+               |
|  +--------------------+   +--------------------+   +--------------------+               |
|  | [Icon] Google Ads  |   | [Icon] Content     |   | [Icon] Web Dev     |               |
|  | PPC campaigns...   |   | Autoritative copy..|   | High speed sites.. |               |
|  | [Learn More ->]    |   | [Learn More ->]    |   | [Learn More ->]    |               |
|  +--------------------+   +--------------------+   +--------------------+               |
|                                                                                         |
|  (Grid continues for Lead Gen, Branding, Email Marketing, Analytics)                    |
+-----------------------------------------------------------------------------------------+
```

### Why Choose Us Grid
```
+-----------------------------------------------------------------------------------------+
|                                   OUR ADVANTAGES                                        |
|                                Why Partner With Us?                                     |
|                                                                                         |
|  +--------------------+   +--------------------+   +--------------------+               |
|  | 01                 |   | 02                 |   | 03                 |               |
|  | Data-Driven        |   | Expert Team        |   | Customized         |               |
|  | Strategy           |   | Certified reps...  |   | Solutions          |               |
|  +--------------------+   +--------------------+   +--------------------+               |
|  +--------------------+   +--------------------+   +--------------------+               |
|  | 04                 |   | 05                 |   | 06                 |               |
|  | Transparent        |   | ROI Focused        |   | Continuous         |               |
|  | Interactive maps...|   | Net metrics...     |   | Live support...    |               |
|  +--------------------+   +--------------------+   +--------------------+               |
+-----------------------------------------------------------------------------------------+
```

### Timeline Process (Alternating nodes)
```
+-----------------------------------------------------------------------------------------+
|                                     HOW WE WORK                                         |
|                                5-Step Growth Timeline                                   |
|                                                                                         |
|              (1) ----- [Research & Audit]                                               |
|                          We study competitor footprints & keyword margins.              |
|                           |                                                             |
|              (2) ----- [Custom Strategy]                                                |
|                          We formulate ad templates and target profiles.                 |
|                           |                                                             |
|              (3) ----- [Flawless Execution]                                             |
|                          We deploy tracking codes, optimize page layouts.               |
|                           |                                                             |
|              (4) ----- [Optimization]                                                   |
|                          Split-testing configurations and click spends.                 |
|                           |                                                             |
|              (5) ----- [Sustainable Growth]                                             |
|                          Scales ad budgets on successful campaigns.                     |
+-----------------------------------------------------------------------------------------+
```

### Portfolio Gallery With Filters
```
+-----------------------------------------------------------------------------------------+
|                                      OUR WORK                                           |
|                            Case Studies & Success Stories                               |
|                                                                                         |
|                 [ All Projects ] [ SEO ] [ Branding ] [ Advertising ] [ Web Dev ]       |
|                                                                                         |
|  +----------------------+   +----------------------+   +----------------------+         |
|  | [Case SVG image]     |   | [Case SVG image]     |   | [Case SVG image]     |         |
|  | SEO Growth           |   | Web Platform Dev     |   | PPC Optimization     |         |
|  | +140% traffic...     |   | 3.2x Conversion...   |   | 5.8x ROI return...   |         |
|  | [Read Case Study >]  |   | [Read Case Study >]  |   | [Read Case Study >]  |         |
|  +----------------------+   +----------------------+   +----------------------+         |
+-----------------------------------------------------------------------------------------+
```

### FAQ Accordion
```
+-----------------------------------------------------------------------------------------+
|                                     GOT QUESTIONS?                                      |
|                               Frequently Asked Queries                                  |
|                                                                                         |
|   +---------------------------------------------------------------------------------+   |
|   | How soon can we see results from SEO campaigns?                             [v] |   |
|   +---------------------------------------------------------------------------------+   |
|   | What is the difference between SEO and PPC/Google Ads?                      [^] |   |
|   |   SEO focuses on organic rankings... while PPC involves search advertising...   |   |
|   +---------------------------------------------------------------------------------+   |
|   | Do you provide monthly progress updates?                                    [v] |   |
|   +---------------------------------------------------------------------------------+   |
+-----------------------------------------------------------------------------------------+
```

### Contact Split Column (Form + Info)
```
+-----------------------------------------------------------------------------------------+
|                                    CONNECT WITH US                                      |
|                              Schedule A Free Consultation                               |
|                                                                                         |
|  [LEFT COLUMN: CONTACT INFO]               [RIGHT COLUMN: INPUT FORM]                   |
|                                                                                         |
|  +-----------------------------------+     +-----------------------------------------+  |
|  | [Icon] Call: +91 9962002214       |     | Send An Inquiry                         |  |
|  | [Icon] Mail: leetechleap@gmail.com|     |                                         |  |
|  | [Icon] Address: Poonamallee Rd... |     | Name: [_______________________________] |  |
|  +-----------------------------------+     | Email: [__________] Phone: [__________] |  |
|                                            | Company:[_________] Service: [Select v] |  |
|                                            |                                         |  |
|                                            | Message:                                |  |
|                                            | [_____________________________________] |  |
|                                            |                                         |  |
|                                            | [ SUBMIT REQUEST ]                      |  |
|                                            +-----------------------------------------+  |
+-----------------------------------------------------------------------------------------+
```

---

## 4. Typography & Dimension Specifications

### Font Hierarchies
*   **H1 (Hero Heading)**: `3.8rem` (desktop) / `2.6rem` (mobile), bold, letter-spacing `-1px`.
*   **H2 (Section Heading)**: `2.5rem` (desktop) / `1.9rem` (mobile), extra-bold.
*   **H3 (Card Heading)**: `1.3rem` - `1.4rem`, semi-bold.
*   **Body Text**: `0.95rem` - `1.15rem`, line-height `1.6` - `1.7`.

### Breakpoint Matrix
*   `max-width: 1199px` (Large tablets / landscape)
*   `max-width: 991px` (Tablets / portrait)
*   `max-width: 767px` (Mobile landscape - mobile menu toggled active)
*   `max-width: 480px` (Smartphones portrait)
