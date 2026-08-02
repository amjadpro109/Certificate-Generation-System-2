from typing import Optional, Any
from sqlalchemy import String, ForeignKey, Integer, Boolean, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import Base, TimestampMixin


class GoogleConnection(Base, TimestampMixin):
    __tablename__ = "google_connections"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    organization_id: Mapped[int] = mapped_column(
        ForeignKey("organizations.id", ondelete="CASCADE"), nullable=False
    )
    
    # Information about the target Google Sheet linked for sync
    spreadsheet_id: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    spreadsheet_name: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    sheet_name: Mapped[Optional[str]] = mapped_column(String(100), default="Sheet1", nullable=True)
    
    # Store access token, refresh token, expiry, and client details safely
    credentials_json: Mapped[Optional[Any]] = mapped_column(JSON, nullable=True)
    
    # To monitor row processing state during polling job
    last_synced_row: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)

    # Relationships
    organization: Mapped["Organization"] = relationship("Organization", back_populates="google_connections")
