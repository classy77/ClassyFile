# ClassyFile

**Your everyday file toolkit, right in your browser.**

Convert PDFs, resize images, work with spreadsheets and manage ZIP archives in one place.

[Launch ClassyFile](https://classy77.github.io/ClassyFile/) · [Browse tools](https://classy77.github.io/ClassyFile/#/tools) · [Report an issue](https://github.com/classy77/ClassyFile/issues)

## Explore the toolkit

| Category | What you can do |
|---|---|
| PDF | Merge, split, rotate, organize and convert PDFs |
| Images | Resize, compress, convert and extract text |
| Documents | Turn plain text into PDF |
| Spreadsheets | Convert CSV and Excel files, merge CSV records |
| Utilities | Create or extract ZIP archives, generate QR codes and convert file sizes |

## Getting started

1. Open the [website](https://classy77.github.io/ClassyFile/).
2. Browse tools or drop a file to discover suggestions.
3. Choose your settings and download the result.

Save frequently used tools to Favorites for quick access.

## Run locally

Clone the repository and open its folder.

```powershell
git clone https://github.com/classy77/ClassyFile.git
cd ClassyFile
python -m http.server 8000
```

Visit http://localhost:8000/.

## Project structure

```text
index.html       Website entry point
css/             Styles
js/              Browser application and configuration
checks.cjs       Node.js regression checks
tests.html       Browser self-tests
server/          Optional Python API starter
```

## Testing

```powershell
node checks.cjs
```

Open http://localhost:8000/tests.html for browser checks.

## Privacy and limitations

The current tools process files in your browser. Favorites are saved in browser storage. Files are limited to 100 MB each. Some tools load libraries from external CDNs and require internet access.

## Hosting

GitHub Pages serves the static website from the repository root. The optional Python API starter requires separate hosting.

## Contributing

Found a bug or have an idea? [Open an issue](https://github.com/classy77/ClassyFile/issues) with steps to reproduce the problem or a description of the feature.
