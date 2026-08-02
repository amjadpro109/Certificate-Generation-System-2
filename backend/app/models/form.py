import uuid
import enum
from typing import Optional, List, Any
from sqlalchemy import String, ForeignKey, Integer, Boolean, Enum, JSON, UUID as SqlalchemyUUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import Base, TimestampMixin


class FormFieldType(str, enum.Enum):
    TEXT = "text"
    EMAIL = "email"
    NUMBER = "number"
    DATE = "date"
    SELECT = "select"
    CHECKBOX = "checkbox"


class SubmissionStatus(str, enum.Enum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"


class Form(Base, TimestampMixin):
    __tablename__ = "forms"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    uuid: Mapped[uuid.UUID] = mapped_column(
        SqlalchemyUUID(as_uuid=True),
        unique=True,
        default=uuid.uuid4,
        index=True
    )
    template_id: Mapped[int] = mapped_column(
        ForeignKey("templates.id", ondelete="CASCADE"), nullable=False
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    is_active: Mapped[bool] = mapped_column(default=True, nullable=False)

    # Relationships
    template: Mapped["Template"] = relationship("Template", back_populates="forms")
    fields: Mapped[List["FormField"]] = relationship(
        "FormField", back_populates="form", cascade="all, delete-orphan"
    )
    submissions: Mapped[List["FormSubmission"]] = relationship(
        "FormSubmission", back_populates="form", cascade="all, delete-orphan"
    )


class FormField(Base, TimestampMixin):
    __tablename__ = "form_fields"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    form_id: Mapped[int] = mapped_column(
        ForeignKey("forms.id", ondelete="CASCADE"), nullable=False
    )
    
    # Must map to the variable placeholder name in TemplatePlaceholder (e.g., recipient_name)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    label: Mapped[str] = mapped_column(String(255), nullable=False)
    
    field_type: Mapped[FormFieldType] = mapped_column(
        Enum(FormFieldType, name="form_field_type_enum", inherit_schema=True),
        nullable=False,
        default=FormFieldType.TEXT
    )
    is_required: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    placeholder: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    
    # JSON-encoded options for SELECT field types, e.g. ["Choice 1", "Choice 2"]
    options: Mapped[Optional[Any]] = mapped_column(JSON, nullable=True)
    
    # Order index for display on the front-end form builder
    order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    # Relationships
    form: Mapped["Form"] = relationship("Form", back_populates="fields")


class FormSubmission(Base, TimestampMixin):
    __tablename__ = "form_submissions"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    form_id: Mapped[int] = mapped_column(
        ForeignKey("forms.id", ondelete="CASCADE"), nullable=False
    )
    organization_id: Mapped[int] = mapped_column(
        ForeignKey("organizations.id", ondelete="CASCADE"), nullable=False
    )
    
    # Key-value mapping of field name to submitted response
    submitted_data: Mapped[Any] = mapped_column(JSON, nullable=False)
    
    ip_address: Mapped[Optional[str]] = mapped_column(String(45), nullable=True)
    
    status: Mapped[SubmissionStatus] = mapped_column(
        Enum(SubmissionStatus, name="submission_status_enum", inherit_schema=True),
        nullable=False,
        default=SubmissionStatus.PENDING
    )

    # Relationships
    form: Mapped["Form"] = relationship("Form", back_populates="submissions")
    organization: Mapped["Organization"] = relationship("Organization")
    certificates: Mapped[List["Certificate"]] = relationship(
        "Certificate", back_populates="form_submission", cascade="all, delete-orphan"
    )
