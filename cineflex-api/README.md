---

| Test ID | Endpoint / Scenario | Expected Result | Actual Result | Bug |
| --- | --- | --- | --- | --- |
| L1-MOV-01 | GET `/movies` | 200 OK + Array | ✅ 200 OK + Array | ✅ Works |
| L1-MOV-02 | GET `/movies/1` (valid ID) | 200 OK | ✅ 200 OK | ✅ Works |
| L1-MOV-03 | GET `/movies/9999` (invalid ID) | 404 Not Found | ✅ 404 Not Found | ✅ Works |
| L1-MOV-04 | POST `/movies` | 201 Created | ❌ 200 OK | ❌ Wrong status code |
| L1-USR-01 | POST `/users` | 201 Created | ✅ 201 Created | ✅ Works |

---

| Test ID | Endpoint / Scenario | Expected Result | Actual Result | Bug |
| --- | --- | --- | --- | --- |
| L2-MOV-CRUD | Movies CRUD Workflow | Create → 201 → Update/Delete OK | Create → ❌ 200 instead of 201 | ❌ Known bug |
| L2-LOG-01 | POST `/login` (correct password) | 200 OK | ✅ 200 OK | ✅ Works |
| L2-LOG-02 | POST `/login` (wrong password) | ❌ 401 Unauthorized | ❌ 200 OK | ❌ Wrong behavior |
| L2-TIC-01 | POST `/tickets` (valid user/movie) | 201 Created | ✅ 201 Created | ✅ Works |
| L2-TIC-02 | GET `/tickets/:id` | 200 OK | ✅ 200 OK | ✅ Works |
| L2-TIC-03 | PUT `/tickets/:id` (cancel) | 200 OK | ✅ 200 OK | ✅ Works |
| L2-TIC-04 | DELETE `/tickets/:id` | 204 No Content | ⚠️ Sometimes 500 Error | ❌ Intermittent bug |
| L2-NEG-01 | POST `/users` without email | 400 Bad Request | ✅ 400 Bad Request | ✅ Works |
| L2-NEG-02 | POST `/tickets` with invalid movieId | 404 Not Found | ✅ 404 Not Found | ✅ Works |