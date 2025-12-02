import supertest from "supertest";
import { expect } from "chai";

const request = supertest("http://localhost:8080");

describe("Integración Corredores", () => {
  it("GET /corredores → 200 y devuelve array", async () => {
    const res = await request.get("/corredores");
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array");
  });

  it("POST /corredores → 200 y devuelve lista de proximos", async () => {
    const res = await request.post("/corredores").send({
      id: "COR123",
      latitud: -34.6037,
      longitud: -58.3816
    });

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("status", "success");
    expect(res.body).to.have.property("proximos");
    expect(res.body.proximos).to.be.an("array");
  });
});