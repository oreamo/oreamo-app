INSERT INTO TB_USER (USERNAME, NAME, EMAIL, PASSWORD, PASSWORD_CHANGED_AT, ROLE_CODE)
VALUES ('oreamo-system', 'System Admin', 'codesver@gmail.com', '$2a$10$tkjPFMMFFaOqF8sxakgfqes1yUOjfqSKz9orM0Y190t2tUMBhJKFW', CURRENT_TIMESTAMP, 'ROLE_SYSTEM_ADMIN')
     , ('oreamo-service', 'Service Admin', 'codesver@gmail.com', '$2a$10$tkjPFMMFFaOqF8sxakgfqes1yUOjfqSKz9orM0Y190t2tUMBhJKFW', CURRENT_TIMESTAMP, 'ROLE_SERVICE_ADMIN')
     , ('oreamo-manager', 'Project Manager', 'codesver@gmail.com', '$2a$10$tkjPFMMFFaOqF8sxakgfqes1yUOjfqSKz9orM0Y190t2tUMBhJKFW', CURRENT_TIMESTAMP, 'ROLE_PROJECT_MANAGER')
     , ('oreamo-developer', 'Project Developer', 'codesver@gmail.com', '$2a$10$tkjPFMMFFaOqF8sxakgfqes1yUOjfqSKz9orM0Y190t2tUMBhJKFW', CURRENT_TIMESTAMP, 'ROLE_PROJECT_DEVELOPER');
