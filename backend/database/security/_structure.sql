/**
 * @schema security
 * Security schema for authentication and authorization
 */
CREATE SCHEMA [security];
GO

/**
 * @table user System users
 * @multitenancy true
 * @softDelete true
 * @alias usr
 */
CREATE TABLE [security].[user] (
  [idUser] INTEGER IDENTITY(1, 1) NOT NULL,
  [idAccount] INTEGER NOT NULL,
  [email] NVARCHAR(255) NOT NULL,
  [name] NVARCHAR(100) NOT NULL,
  [passwordHash] VARCHAR(255) NOT NULL,
  [dateCreated] DATETIME2 NOT NULL,
  [dateModified] DATETIME2 NOT NULL,
  [deleted] BIT NOT NULL DEFAULT (0)
);
GO

/**
 * @primaryKey pkUser
 * @keyType Object
 */
ALTER TABLE [security].[user]
ADD CONSTRAINT [pkUser] PRIMARY KEY CLUSTERED ([idUser]);
GO

/**
 * @foreignKey fkUser_Account
 * @target subscription.account
 * @tenancy true
 */
ALTER TABLE [security].[user]
ADD CONSTRAINT [fkUser_Account] FOREIGN KEY ([idAccount])
REFERENCES [subscription].[account]([idAccount]);
GO

/**
 * @index ixUser_Account
 * @type ForeignKey
 */
CREATE NONCLUSTERED INDEX [ixUser_Account]
ON [security].[user]([idAccount])
WHERE [deleted] = 0;
GO

/**
 * @index uqUser_Account_Email
 * @type Search
 * @unique true
 */
CREATE UNIQUE NONCLUSTERED INDEX [uqUser_Account_Email]
ON [security].[user]([idAccount], [email])
WHERE [deleted] = 0;
GO
