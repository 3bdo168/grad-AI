# Contributing to Grad AI Agent

Thank you for contributing to the Grad AI project! To maintain high code quality and smooth collaboration, please follow the guidelines below.

---

## 1. Branch Strategy

- `main` is our production-ready, stable branch. Direct commits to `main` are restricted.
- All new features, enhancements, and experiments must be developed on a dedicated feature branch branched off `main`.
- **Branch naming convention:**
  - `feature/<feature-name>` (e.g., `feature/ui`, `feature/dialect`, `feature/voice`, `feature/vision`)
  - `fix/<bug-description>` (e.g., `fix/stream-token-parsing`)
  - `chore/<task-name>` (e.g., `chore/dependency-upgrade`)

---

## 2. Commit Message Guidelines

We follow the **Conventional Commits** specification:

```text
<type>(<scope>): <short description in present tense>

[optional body explaining motivation and context]

[optional footer(s)]
```

### Common Types:
- `feat`: A new user-facing feature or tool
- `fix`: A bug fix
- `docs`: Documentation changes only
- `refactor`: Code restructuring without changing functional behavior
- `test`: Adding or updating test cases and benchmarks
- `chore`: Maintenance tasks, dependencies, `.gitignore` updates

### Examples:
- `feat(ui): add streaming markdown renderer and RTL support`
- `fix(dialect): normalize Egyptian tah marbuta and alef variants`
- `docs(features): update voice recognition benchmark methodology`

---

## 3. Pull Request (PR) Workflow

1. **Create your branch:**
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feature/<your-feature>
   ```
2. **Make your changes:** Keep commits atomic, well-described, and logically separated.
3. **Run local checks and tests:**
   - Verify the server starts without errors: `npm start`
   - Run benchmark evaluations if affecting agent behavior: `npm run test:batch`
4. **Open a Pull Request:**
   - Open a PR targeting `main`.
   - Fill out the PR template in `.github/pull_request_template.md`.
   - Include test results and UI screenshots when applicable.
5. **Review and Merge:**
   - Address reviewer feedback.
   - Every feature must be merged into `main` via an approved Pull Request.
