from fastapi import FastAPI
import os
app=FastAPI()
@app.get("/status")
def status(): return {"status":"ready", "2d_packs": os.listdir("assets/2d"), "3d_packs": os.listdir("assets/3d")}
