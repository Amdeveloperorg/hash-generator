# SHA-256 Hash Generator

A free, open-source browser-based SHA-256 hash and checksum utility by **Am Developer**.

**Website:** [Open SHA-256 Hash Generator](https://amdeveloper.site/projects/hash-generator.html)

## Features

- SHA-256 hashing of UTF-8 text and raw file bytes.
- Local file selection up to 25 MiB; no file upload to a server.
- Lowercase or uppercase hexadecimal output (64 characters).
- Case-insensitive checksum comparison, with format validation.
- Input byte count, copy, example and clear controls.
- Responsive design, accessible controls, Am Developer branding and SEO metadata.
- Native Web Crypto API; no external JavaScript dependencies.

## Usage

1. Open `hash-generator.html` in a modern browser over HTTPS or trusted localhost.
2. Select text or file input, enter text or choose a file.
3. Click **Generate SHA-256**.
4. Copy the hash or enter a trusted expected checksum and click **Verify Hash**.

## Example

Input: `abc`

SHA-256: `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`

## Implementation and limits

The tool uses `crypto.subtle.digest("SHA-256", bytes)`. Text is encoded as UTF-8 without trimming, and the editor may normalize line endings. For exact original file bytes, use file mode. Empty text and zero-byte files can be hashed. File input is limited to 25 MiB because the Web Crypto digest operation reads the entire input into memory. The text editor limits input to 1,048,576 UTF-16 code units.

## Privacy and security

Text and file bytes are processed locally; the logo is retrieved from Am Developer's website. A matching checksum does not establish file safety or authenticity unless the expected digest is independently trusted. SHA-256 is not encryption, and plain SHA-256 is not suitable for password storage. No independent security audit has been performed.

## Testing

With Node.js 18 or later:

```bash
node --test tests/hash.test.cjs
```

The tests extract the core functions directly from the HTML and use Node's Web Crypto implementation.

## Deployment

Upload `hash-generator.html` to `public_html/projects/` and serve over HTTPS. No common index page, backend or build step is required.

## License

MIT — see [LICENSE](LICENSE). Am Developer branding is not granted under the code license.
