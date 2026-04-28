# Adding a New Category

To add Lounge, Air Miles, Merchandise, etc.:

1. **Create category config**
   ```
   src/categories/<name>/config.js
   ```

2. **Add mock handlers**
   ```
   src/mock/handlers/<name>.js
   ```
   Export functions matching the API queries for that category.

3. **Add mock data**
   ```
   src/mock/data/<name>.js
   ```

4. **Register in mock router**
   In `src/mock/index.js`, import and add your handlers.

5. **Build UI components**
   Add views to `src/components/` (or reuse existing store/loyalty components with a different `categoryType`).

## When API Docs Change

- Update request/response shapes in `src/mock/handlers/`
- Update mock data values in `src/mock/data/`
- The mock router in `src/mock/index.js` maps query names to handlers — update if query names change
