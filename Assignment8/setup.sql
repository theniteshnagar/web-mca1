IF DB_ID('MCA129Lab') IS NULL
BEGIN
    CREATE DATABASE MCA129Lab;
END
GO

USE MCA129Lab;
GO

IF OBJECT_ID('dbo.Students', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Students
    (
        StudentId INT IDENTITY(1, 1) PRIMARY KEY,
        StudentName NVARCHAR(100) NOT NULL,
        Course NVARCHAR(100) NOT NULL
    );

    INSERT INTO dbo.Students (StudentName, Course)
    VALUES
        ('Nitesh', 'MCA'),
        ('Riya Sharma', 'BCA');
END
GO
