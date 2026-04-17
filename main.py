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

app.mount('/', StaticFiles(directory='static', html=True), name='static')
