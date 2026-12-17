# FileEase

FileEase is a static, client-side collection of file tools. Open `index.html` to launch the app. For the most reliable browser behavior and to run the self-tests, serve the folder locally:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000/>. No build step or package installation is needed for the browser app. Third-party processing libraries load from CDNs, so the first visit requires an internet connection; browser-only tools process files on the device after their libraries load.

## Browser tools

The current catalog contains 27 implemented tools: PDF/image conversion and editing, image resizing and cleanup, CSV/XLSX conversion, ZIP utilities, QR generation, OCR, and file-size conversion. Supported browser tools do not upload files. The app enforces a 100 MB per-file limit.

Run the browser self-tests at <http://localhost:8000/tests.html>. They check the home route, tool catalog, PDF filtering, FAQ, and unknown-route handling.

## Optional server starter

`server/` contains a FastAPI health endpoint and a placeholder conversion route. It does not yet process conversions, and the browser app does not call it. Server-required conversions are not presented as active tools. Add and test conversion adapters plus a client integration before enabling that feature.

To run the starter API:

```powershell
cd server
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8001
```

Check <http://127.0.0.1:8001/health>. The Docker image is built from `server/` with `docker build -t fileease-server .`.

## Configuration and deployment

`js/config.js` holds the browser file-size limit and the optional API URL. The current UI is client-only, so setting an API URL alone will not enable server conversions.

Before publishing, replace the example domain in `index.html`, `robots.txt`, and `sitemap.xml` with the real HTTPS origin. Serve the site over HTTPS in production. Review the CDN dependencies and privacy policy for the deployment environment.
