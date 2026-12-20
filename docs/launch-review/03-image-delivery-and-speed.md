# Image delivery and load speed

1. Use the original photos as masters and keep the web images in the site build. Record the transfer size of the opening photo and what the carousel requests on initial render.
2. Create compressed, responsive versions of the opening photo. Verify the same crop at small and large widths, that the first request is prioritized, and that later slides still appear.
3. Run a mobile lab audit against the production build. Record Largest Contentful Paint and the test conditions. Compare before and after using the same setup.
4. After deployment, repeat the test against the public URL from a location representative of New Zealand guests. Use the results to decide whether a CDN is warranted.

Complete when the candidate build and the deployed site have both been measured.

## Results

- The candidate serves its images with the site. The opening hero uses 800, 1200, and 1600 px WebP variants with the original JPEG fallback. The carousel waits until the current image is loaded before prefetching the next slide, and skips that prefetch under reduced motion.
- Chromium selected the 136 KB variant at 375 px and device pixel ratio 2, compared with the original 645 KB JPEG. The 1600 px desktop version is 457 KB. The shared header and footer logo fell from 570 KB to 89 KB.
- In one cold-cache Chrome run per build on the local production previews (375 × 560 px, Slow 4G, 4× CPU slowdown, reduced motion), the first hero image finished downloading at 15.7 s on the baseline and 3.9 s on the candidate. Largest Contentful Paint was the hero text and measured 2.18 s and 2.14 s, respectively. These lab timings apply to the emulated test.
- Still open: repeat on the deployed release from a network representative of New Zealand visitors.
