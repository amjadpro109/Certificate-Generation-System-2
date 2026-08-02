import uuid
import enum
from typing import Optional, List
from sqlalchemy import String, ForeignKey, Integer, Float, Enum, UUID as SqlalchemyUUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import Base, TimestampMixin


class PlaceholderAlignment(str, enum.Enum):
    LEFT = "left"
    CENTER = "center"
    RIGHT = "right"


class Template(Base, TimestampMixin):
    __tablename__ = "templates"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    uuid: Mapped[uuid.UUID] = mapped_column(
        SqlalchemyUUID(as_uuid=True),
        unique=True,
        default=uuid.uuid4,
        index=True
    )
    organization_id: Mapped[int] = mapped_column(
        ForeignKey("organizations.id", ondelete="CASCADE"), nullable=False
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    
    # Path to the background template image (local file or S3 path)
    background_image_path: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    
    # Template canvas dimensions in pixels or millimetres
    width: Mapped[int] = mapped_column(Integer, default=1920, nullable=False)
    height: Mapped[int] = mapped_column(Integer, default=1080, nullable=False)
    
    is_active: Mapped[bool] = mapped_column(default=True, nullable=False)

    # Relationships
    organization: Mapped["Organization"] = relationship("Organization", back_populates="templates")
    placeholders: Mapped[List["TemplatePlaceholder"]] = relationship(
        "TemplatePlaceholder", back_populates="template", cascade="all, delete-orphan"
    )
    forms: Mapped[List["Form"]] = relationship(
        "Form", back_populates="template", cascade="all, delete-orphan"
    )
    certificates: Mapped[List["Certificate"]] = relationship(
        "Certificate", back_populates="template", cascade="all, delete-orphan"
    )


class TemplatePlaceholder(Base, TimestampMixin):
    __tablename__ = "template_placeholders"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    template_id: Mapped[int] = mapped_column(
        ForeignKey("templates.id", ondelete="CASCADE"), nullable=False
    )
    
    # The identifier used inside the template e.g., {{recipient_name}}
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    
    # Styling properties for rendering
    font_family: Mapped[str] = mapped_column(String(100), default="Outfit", nullable=False)
    font_size: Mapped[int] = mapped_column(Integer, default=24, nullable=False)
    font_color: Mapped[str] = mapped_column(String(7), default="#000000", nullable=False)  # Hex color e.g., #1A1A1A
    
    # Positioning coordinates (supports percentage positioning relative to width/height)
    x_position: Mapped[float] = mapped_column(Float, default=0.0, nullable=False)
    y_position: Mapped[float] = mapped_column(Float, default=0.0, nullable=False)
    
    alignment: Mapped[PlaceholderAlignment] = mapped_column(
        Enum(PlaceholderAlignment, name="placeholder_alignment_enum", inherit_schema=True),
        nullable=False,
        default=PlaceholderAlignment.CENTER
    )

    # Relationships
    template: Mapped["Template"] = relationship("Template", back_populates="placeholders")
