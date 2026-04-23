import { useEffect, useState } from "react";
import { Button, Card, Form, FormGroup, Modal, Row } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

interface Car {
  id: number;
  license_plate_number: string;
  brand: string;
  model: string;
  daily_cost: number;
}

function App() {
  const [cars, setCars] = useState<Car[]>([]);
  const [newCar, setNewCar] = useState({
    license_plate_number: "",
    brand: "",
    model: "",
    daily_cost: 0,
  });

  const fetchCars = async () => {
    const res = await fetch("http://localhost:3000/api/cars");
    const data = await res.json();
    setCars(data);
  };

  const rentCar = async (id: number) => {
    const res = await fetch(`http://localhost:3000/api/cars/${id}/rent`, {
      method: "POST",
    });
    if (!res.ok) {
      alert(res.status + ": " + res.statusText);
    } else {
      alert("Sikeres kölcsönzés!");
    }
  };

  const createNewCar = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/cars", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          license_plate_number: newCar.license_plate_number,
          brand: newCar.brand,
          model: newCar.model,
          daily_cost: newCar.daily_cost,
        }),
      });

      if (!res.ok) {
        alert(`${res.status}: ${res.statusText}`);
      } else {
        setNewCar({
          license_plate_number: "",
          brand: "",
          model: "",
          daily_cost: 0,
        });
      }
      fetchCars()
    } catch (error) {
      alert(error);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  return (
    <>
      <header>
        <a href="#newCar">Új autó felvétele</a>
        <a href="https://petrik.hu/">Petrik honlap</a>
        <h1>Petrik Autókölcsönző</h1>
      </header>

      <section>
        <Row xl={3} md={2} xs={1}>
          {cars.map((car) => (
            <Card key={car.id} className="mb-2">
              <Card.Title>
                <h1>{car.license_plate_number}</h1>
              </Card.Title>
              <Card.Text>
                Márka: {car.brand} <br />
                Modell: {car.model} <br />
                Napidíj: {car.daily_cost} <br />
              </Card.Text>
              <Card.Img
                src={`images/${car.brand.toLowerCase()}_${car.model.toLowerCase()}.png`}
              />
              <Button onClick={() => rentCar(car.id)}>Kölcsönzés</Button>
            </Card>
          ))}
        </Row>
      </section>
      <section id="newCar">
        <Row xs={1} md={2} xl={3}>
          <Form onSubmit={createNewCar}>
            <FormGroup>
              <Form.Label>Rendszám: </Form.Label>
              <Form.Control
                type="text"
                value={newCar.license_plate_number}
                onChange={(e) =>
                  setNewCar({ ...newCar, license_plate_number: e.target.value })
                }
              />
            </FormGroup>

            <FormGroup>
              <Form.Label>Márka: </Form.Label>
              <Form.Control
                type="text"
                value={newCar.brand}
                onChange={(e) =>
                  setNewCar({ ...newCar, brand: e.target.value })
                }
              />
            </FormGroup>

            <FormGroup>
              <Form.Label>Modell: </Form.Label>
              <Form.Control
                type="text"
                value={newCar.model}
                onChange={(e) =>
                  setNewCar({ ...newCar, model: e.target.value })
                }
              />
            </FormGroup>

            <FormGroup>
              <Form.Label>Napidíj: </Form.Label>
              <Form.Control
                type="number"
                min={1}
                value={newCar.daily_cost}
                onChange={(e) =>
                  setNewCar({ ...newCar, daily_cost: parseInt(e.target.value) })
                }
              />
            </FormGroup>

            <br />

            <FormGroup>
              <Button type="submit">Új autó</Button>
            </FormGroup>
          </Form>
        </Row>
      </section>
      <footer>
        <i>Készítette:</i> Yamakawa Kende
      </footer>
    </>
  );
}

export default App;
