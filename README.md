# Bloodline Medical Tech — five-page website preview

**Design review version — not release-approved.**

Static React + TypeScript + Vite website. Five routes: Home (`index.html`),
Solutions (`solutions.html`), Innovation (`innovation.html`),
Mobile Healthcare (`mobile-healthcare.html`) and Our Story (`our-story.html`).

Verified contact details retained from the original preview: `0827142837`,
`info@bloodlinemedicaltech.com`, `6059 Mzayifant Street, 6600 Kwanokuthula`,
`bloodlinemedicaltech.com`. No backend, no forms, no patient data. The demo
calls to action lead to the contact area; they do not submit patient information.

## Run locally

```bash
npm ci
npm run dev        # http://127.0.0.1:4175
npm test           # explicit content-to-visual mapping and asset checks
npm run lint       # strict TypeScript check
npm run build      # production build to dist/
npm run preview    # serve dist/ on http://127.0.0.1:4175
```

The browser layout/accessibility smoke test runs against the built files with
Python Playwright and Chromium (`python -m pip install playwright` and
`python -m playwright install chromium`, or set `CHROME_PATH` to an installed
Chromium executable):

```bash
python tests/browser_layout.py
```

## Visual system

Bloodline's original logo, deep medical navy, clinical blue accents, and cool light text throughout.
The top contact strip is omitted, while verified details remain in the footer. Self-hosted Outfit and Plus Jakarta Sans typography; responsive
three/two/one-column solution cards; consistent sticky navigation, page
headers, contact footer, focus states and reduced-motion behavior.

All solution visual mappings are explicit by title. Licensed reference
photographs from Wikimedia Commons and Pexels include subject, photographer, licence,
and source links in the inline captions and disclosure on Innovation.
Digital product concepts (QR, mobile app, AI) use code-native explanatory
illustrations, not photos presented as actual products or operational screens.
No generated product photos, patient records, or working QR codes.

Revision 4 brings genuine emergency-care photography to the hero and uses a light medical palette with navy sections and restrained red accents. The medical ID concept remains in its own home-page section, using
an original CSS-rendered card and phone with three selectable specimen views.
The switcher is entirely local, never scans/collects data, and does not represent
a functioning medical device or clinical workflow. The header and all other
pages share the light, navy and ruby visual system.

- [Paramedic assisting a patient inside an ambulance](https://www.pexels.com/photo/paramedic-helping-a-man-6520081/): RDNE Stock project, [Pexels License](https://www.pexels.com/license/). Resized; illustrative photography, not Bloodline personnel or a live Bloodline operation.

Navigation uses same-document page switching with root query URLs such as
`/?page=solutions`, so static hosts and embedded review wrappers do not need
to serve separate HTML routes on menu clicks. Legacy `.html` and normalized
extensionless paths are still accepted.

### New documentary assets

- [Vital signs monitor display](https://commons.wikimedia.org/wiki/File:Vital_signs_monitor_display.jpg):
  James Stenberg / U.S. Navy, public domain. Resized for web; simulated-patient
  training monitor, not Bloodline's product.
- [Blood transportation box](https://commons.wikimedia.org/wiki/File:Blood_transportation_box.jpg):
  고려, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  Resized for web; reference equipment, not Bloodline's own deployment.

- [Max Health Band](https://commons.wikimedia.org/wiki/File:Max_Health_Band.jpg):
  Peterhcharlton, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  Resized; real smart health wristband, an illustrative wearable reference, not a Bloodline device.
- [Zipline-Muhanga-Robin-Dropping-Package](https://commons.wikimedia.org/wiki/File:Zipline-Muhanga-Robin-Dropping-Package.jpg):
  Roksenhorn, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  Resized; medical logistics drone reference in Rwanda, not a Bloodline-operated aircraft.
- [Pharmacist on the phone with colleague in a pharmacy](https://www.pexels.com/photo/man-and-woman-working-together-in-a-pharmacy-8657290/):
  cottonbro studio, [Pexels License](https://www.pexels.com/license/).
  Illustrative photography, not Bloodline staff.
