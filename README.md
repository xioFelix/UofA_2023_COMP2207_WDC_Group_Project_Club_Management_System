# Survival — Role-Based Club Management System

Survival is a University of Adelaide team web application for managing campus
clubs, activities, memberships, announcements, and role-specific administration.
It was built with Node.js, Express, MySQL, server-side sessions, and a Vue-enhanced
HTML/CSS interface.

> Academic six-person team project. xioFelix/Felix is the primary contributor in
> the retained Git history; all original contributors remain credited by commit.

[中文说明](#中文说明)

## Product workflows

- Member, club-manager, and administrator views.
- Account registration, login, session checks, and Google identity-token flow.
- Club discovery, join/leave actions, and activity enrolment.
- Manager announcements with email notification to club members.
- Administrator workflows for users, clubs, and role changes.
- Six-table relational model for users, clubs, managers, activities, memberships,
  and enrolments.

Most database operations use parameter placeholders. The project is an academic
prototype: the original schema stores passwords in plain text and therefore must
not be deployed with real users or real credentials without a password-hashing
migration, CSRF protection, stronger authorisation checks, and a security review.

## Local setup

1. Install Node.js 18+ and MySQL 8.
2. Create the database with `mysql < create.sql`.
3. Copy `.env.example` to `.env` and enter local-only values.
4. Install and start the application:

   ```bash
   npm install
   npm start
   ```

The SQL seed uses `.test` email addresses and disposable demo passwords. Change
them immediately in any persistent local environment.

## Configuration

Database, session, Google OAuth, and SMTP settings are read from environment
variables. Never commit `.env` or real service credentials. A credential that has
previously appeared in Git history must be revoked at its issuing service even
after the repository is sanitised.

## Team attribution

The repository preserves the contribution history of Felix, Sicery, Wangqianying,
Emily, Jancy, and the University of Adelaide teaching scaffold. See `planning/`
for the original report and data model.

## 中文说明

Survival 是阿德莱德大学六人团队完成的社团管理教学项目，使用 Node.js、
Express、MySQL、Session 与 Vue 增强的前端，实现会员、社团管理员和系统管理员
三类角色，以及社团加入、活动报名、公告邮件和后台管理流程。

仓库保留原始团队提交归属，Felix 是现有历史中的主要贡献者。该项目的原始数据库
设计使用明文密码，因此只适合作为全栈与关系型数据建模作品展示，不应声称达到
生产级安全标准；真实部署前必须增加密码哈希、CSRF 防护和更严格的授权检查。
