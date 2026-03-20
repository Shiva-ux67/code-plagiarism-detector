from fastapi import FastAPI
from database import get_connection
from models import Submission
from similarity import check_similarity
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "API Running"}

# ✅ Store submission
@app.post("/submit/")
def submit_code(submission: Submission):
    conn = get_connection()
    cursor = conn.cursor()

    query = "INSERT INTO submissions (username, problem, code) VALUES (%s, %s, %s)"
    cursor.execute(query, (submission.username, submission.problem, submission.code))

    conn.commit()
    cursor.close()
    conn.close()

    return {"message": "Stored successfully"}

# ✅ Get all submissions
@app.get("/submissions/")
def get_submissions():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT id, username, problem FROM submissions")
    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return {"data": data}
@app.get("/test-db")
def test_db():
    conn = get_connection()
    return {"message": "DB Connected Successfully"}

# 🔥 Plagiarism check
@app.get("/check/")
def check_plagiarism():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT id, code FROM submissions")
    rows = cursor.fetchall()

    ids = [row[0] for row in rows]
    codes = [row[1] for row in rows]

    cursor.close()
    conn.close()

    matrix = check_similarity(codes)

    results = []
    threshold = 0.8

    for i in range(len(ids)):
        for j in range(i + 1, len(ids)):
            if matrix[i][j] > threshold:
                results.append({
    "submission_1": ids[i],
    "submission_2": ids[j],
    "code_1": codes[i],
    "code_2": codes[j],
    "similarity": float(matrix[i][j])
})

    return {"flagged": results}