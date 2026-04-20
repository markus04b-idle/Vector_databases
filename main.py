from fastapi.staticfiles import StaticFiles
from fastapi import FastAPI
from pydantic import BaseModel
from chromadb.utils import embedding_functions

#fastapi dev main.py to run server

app = FastAPI()

class EmbedRequest(BaseModel):
    text: str

embedder = embedding_functions.DefaultEmbeddingFunction()

@app.post('/embed')
def embed_text(request: EmbedRequest):
    vector = embedder([request.text])[0].tolist()
    return {
        'text': request.text,
        'vector': vector,
    }

@app.get('/similarity')
def get_similarity(text1: str, text2: str):
    vector1 = embedder([text1])[0].tolist()
    vector2 = embedder([text2])[0].tolist()
    # Calculate cosine similarity
    dot_product = sum(a * b for a, b in zip(vector1, vector2))
    magnitude1 = sum(a ** 2 for a in vector1) ** 0.5
    magnitude2 = sum(b ** 2 for b in vector2) ** 0.5
    if magnitude1 == 0 or magnitude2 == 0:
        similarity = 0.0
    else:
        similarity = dot_product / (magnitude1 * magnitude2)
    return {
        'text1': text1,
        'text2': text2,
        'similarity': similarity,
    }

app.mount('/', StaticFiles(directory='static', html=True), name='static')

