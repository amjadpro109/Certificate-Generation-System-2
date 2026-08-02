import uuid
import enum
from datetime import datetime
from typing import Optional, List
from sqlalchemy import String, ForeignKey, DateTime, Enum, Integer, UUID as SqlalchemyUUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import Base, TimestampMixin


class CertificateStatus(str, enum.Enum):
    ACTIVE = "active"
    REVOKED = "revoked"


class Certificate(Base, TimestampMixin):
    __tablename__ = "certificates"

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
    template_id: Mapped[int] = mapped_column(
        ForeignKey("templates.id", ondelete="CASCADE"), nullable=False
    )
    form_submission_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("form_submissions.id", ondelete="SET NULL"), nullable=True
    )
    
    # Custom unique identifier, e.g., "CERT-2026-98437"
    certificate_number: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    
    # Common core fields for quick search/filtering
    recipient_name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    recipient_email: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    
    status: Mapped[CertificateStatus] = mapped_column(
        Enum(CertificateStatus, name="certificate_status_enum", inherit_schema=True),
        nullable=False,
        default=CertificateStatus.ACTIVE
    )
    
    # Revocation tracking
    revoked_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    revocation_reason: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)

    # Relationships
    organization: Mapped["Organization"] = relationship("Organization", back_populates="certificates")
    template: Mapped["Template"] = relationship("Template", back_populates="certificates")
    form_submission: Mapped[Optional["FormSubmission"]] = relationship("FormSubmission", back_populates="certificates")
    certificate_data: Mapped[List["CertificateData"]] = relationship(
        "CertificateData", back_populates="certificate", cascade="all, delete-orphan"
    )
    files: Mapped[List["CertificateFile"]] = relationship(
        "CertificateFile", back_populates="certificate", cascade="all, delete-orphan"
    )


class CertificateData(Base, TimestampMixin):
    __tablename__ = "certificate_data"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    certificate_id: Mapped[int] = mapped_column(
        ForeignKey("certificates.id", ondelete="CASCADE"), nullable=False
    )
    
    # Key placeholder (e.g., student_name) and the value resolved at time of issuance (e.g., Jane Doe)
    placeholder_name: Mapped[str] = mapped_column(String(100), nullable=False)
    resolved_value: Mapped[str] = mapped_column(String(1000), nullable=False)

    # Relationships
    certificate: Mapped["Certificate"] = relationship("Certificate", back_populates="certificate_data")


class CertificateFile(Base, TimestampMixin):
    __tablename__ = "certificate_files"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    certificate_id: Mapped[int] = mapped_column(
        ForeignKey("certificates.id", ondelete="CASCADE"), nullable=False
    )
    
    # Storage details for generated certificate PDF and QR Code image
    pdf_file_path: Mapped[str] = mapped_column(String(512), nullable=False)
    qr_code_path: Mapped[str] = mapped_column(String(512), nullable=False)
    storage_backend: Mapped[str] = mapped_column(String(50), default="local", nullable=False)  # local | s3
    file_size: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)  # in bytes

    # Relationships
    certificate: Mapped["Certificate"] = relationship("Certificate", back_populates="files")
