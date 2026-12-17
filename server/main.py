import os

from fastapi import FastAPI
from fastapi.responses import JSONResponse

app = FastAPI(title="FileEase optional processing API", version="0.1.0")


@app.get("/health")
def health():
    return {"status": "ok", "conversions_enabled": False}


@app.post("/tools/{tool_id}")
def process_tool(tool_id: str):
    return JSONResponse(
        status_code=501,
        content={
            "error": "No conversion adapters are configured. This server starter does not process or store files.",
            "tool": tool_id,
        },
    )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host=os.getenv("HOST", "127.0.0.1"), port=int(os.getenv("PORT", "8001")))
