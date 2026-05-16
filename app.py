from dotenv import load_dotenv

load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from react_agent.context import Context
from react_agent.graph import graph
from langchain_core.messages import HumanMessage

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str


@app.get("/")
async def root():
    return {"status": "ok", "service": "SmartCampus AI"}


@app.post("/chat")
async def chat(req: ChatRequest):
    result = await graph.ainvoke(
        {"messages": [HumanMessage(content=req.message)]},
        context=Context(),
    )

    return {
        "answer": result["messages"][-1].content
    }
