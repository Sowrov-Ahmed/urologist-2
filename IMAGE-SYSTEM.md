# Image system

The site uses a single local image registry in `assets/js/images.js`. Service and article image keys are assigned in `assets/js/data.js`; reusable doctor portraits remain assigned by page components. `IMG.tag()` supplies intrinsic dimensions, lazy loading, and the existing fallback.

## Service and article images

All service and article images are AVIF files at 1200 × 800 pixels. The `.avif` extension reflects their actual file format.

| File | Used for |
| --- | --- |
| `assets/images/kidney-stone-surgery.avif` | Kidney and ureteric stone treatment |
| `assets/images/prostate-ultrasound.avif` | Prostate care and the PSA test article |
| `assets/images/mens-health-room.avif` | Men's sexual and fertility health; enlarged-prostate article |
| `assets/images/uti-hydration.avif` | UTI and urinary incontinence |
| `assets/images/transplant-surgical-team.avif` | Kidney transplant and dialysis access |
| `assets/images/pediatric-treatment-room.avif` | Paediatric urology |
| `assets/images/stone-prevention-diet.avif` | Kidney-stone prevention article |
| `assets/images/uti-hydration-bottle.avif` | Recurring UTI article |
| `assets/images/urinary-ultrasound.avif` | Blood-in-urine article |
| `assets/images/hydration-still-life.avif` | Hydration in Bangladesh article |

## Doctor photographs

| File | Used for |
| --- | --- |
| `assets/images/doctor-consult.jpg` | Consultation image on the FAQs page |
| `assets/images/doctor-face.jpg` | Doctor thumbnail in the mobile navigation |
| `assets/images/doctor-folder.jpg` | Home, About and sign-in doctor imagery |
| `assets/images/doctor-lobby.jpg` | Hospital image on the About page |
| `assets/images/doctor-portrait.jpg` | Doctor portrait and article author |

Keep these files local; do not add remote image hosts to the registry.

When replacing an image, verify its actual format and dimensions, update the registry and its content assignments together, and remove assets that are no longer referenced.
