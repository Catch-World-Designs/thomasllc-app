CREATE TABLE IF NOT EXISTS "NotificationRecipient" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "label" TEXT,
  "email" TEXT NOT NULL,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "contactEnabled" BOOLEAN NOT NULL DEFAULT true,
  "investorEnabled" BOOLEAN NOT NULL DEFAULT true,
  "propertyEnabled" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS "NotificationRecipient_email_key"
ON "NotificationRecipient"("email");

INSERT OR IGNORE INTO "NotificationRecipient" (
  "id",
  "label",
  "email",
  "active",
  "contactEnabled",
  "investorEnabled",
  "propertyEnabled",
  "createdAt",
  "updatedAt"
) VALUES (
  'default-primary-operations',
  'Primary Operations',
  'catchwagent10@gmail.com',
  true,
  true,
  true,
  true,
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO "NotificationRecipient" (
  "id",
  "label",
  "email",
  "active",
  "contactEnabled",
  "investorEnabled",
  "propertyEnabled",
  "createdAt",
  "updatedAt"
) VALUES (
  'default-company-information',
  'Company Information',
  'info@thomasjeverette.com',
  true,
  true,
  true,
  true,
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
);
