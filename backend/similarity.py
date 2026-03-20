import re
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def preprocess_code(code):
    # remove comments
    code = re.sub(r"#.*", "", code)

    # replace variable names with 'var'
    code = re.sub(r"\b[a-zA-Z_][a-zA-Z0-9_]*\b", "var", code)

    # remove whitespace
    code = re.sub(r"\s+", "", code)

    return code

def check_similarity(code_list):
    if len(code_list) < 2:
        return [[1.0]]

    cleaned_codes = [preprocess_code(code) for code in code_list]

    vectorizer = TfidfVectorizer()
    vectors = vectorizer.fit_transform(cleaned_codes)

    return cosine_similarity(vectors)