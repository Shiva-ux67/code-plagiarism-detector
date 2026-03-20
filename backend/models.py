from pydantic import BaseModel

class Submission(BaseModel):
    username: str
    problem: str
    code: str