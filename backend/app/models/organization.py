import uuid
from typing import List, Optional
from sqlalchemy import String, UUID as SqlalchemyUUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import Base, TimestampMixin


class Organization(Base, TimestampMixin):
    __tablename__ = "organizations"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    uuid: Mapped[uuid.UUID] = mapped_column(
        SqlalchemyUUID(as_uuid=True),
        unique=True,
        default=uuid.uuid4,
        index=True
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    logo_url: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    
    # Branding colors (Hex format, e.g. #FFFFFF)
    primary_color: Mapped[Optional[str]] = mapped_column(String(7), nullable=True)
    secondary_color: Mapped[Optional[str]] = mapped_column(String(7), nullable=True)
    
    # Signature and stamp image files uploaded
    signature_image_path: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    stamp_image_path: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    
    footer_text: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    contact_email: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)

    # Relationships
    users: Mapped[List["User"]] = relationship(
        "User", back_populates="organization", cascade="all, delete-orphan"
    )
    templates: Mapped[List["Template"]] = relationship(
        "Template", back_populates="organization", cascade="all, delete-orphan"
    )
    certificates: Mapped[List["Certificate"]] = relationship(
        "Certificate", back_populates="organization", cascade="all, delete-orphan"
    )
    google_connections: Mapped[List["GoogleConnection"]] = relationship(
        "GoogleConnection", back_populates="organization", cascade="all, delete-orphan"
    )
