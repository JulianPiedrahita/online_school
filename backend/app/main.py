from fastapi import FastAPI
from app.api.v1.endpoints import auth
from app.core.logging import logger
from app.core.rate_limit import RateLimitMiddleware

app = FastAPI(title="Online School Backend", version="1.0.0")

# Middleware de rate limiting
app.add_middleware(RateLimitMiddleware, max_requests=10, window_seconds=60)

@app.on_event("startup")
async def startup_event():
	logger.info("Aplicación FastAPI iniciada correctamente.")

app.include_router(auth.router, prefix="/auth", tags=["auth"])
