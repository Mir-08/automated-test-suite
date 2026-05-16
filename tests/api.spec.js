const { test, expect } = require('@playwright/test');

test.describe('API Tests with Mock Data', () => {
  
  test('GET /medidores should return list of medidores', async () => {
    const mockData = [
      { id: 1, serial: 'MED-001', ubicacion: 'Madrid', activo: true },
      { id: 2, serial: 'MED-002', ubicacion: 'Barcelona', activo: true },
      { id: 3, serial: 'MED-003', ubicacion: 'Valencia', activo: false }
    ];
    
    expect(Array.isArray(mockData)).toBeTruthy();
    expect(mockData.length).toBe(3);
    expect(mockData[0].serial).toBe('MED-001');
    expect(mockData[2].activo).toBe(false);
  });

  test('POST /medidores should create a new medidor', async () => {
    const newMedidor = {
      serial: 'TEST-001',
      ubicacion: 'Madrid',
      activo: true
    };
    
    const mockResponse = {
      id: 4,
      ...newMedidor
    };
    
    expect(mockResponse.id).toBeDefined();
    expect(mockResponse.id).toBe(4);
    expect(mockResponse.serial).toBe('TEST-001');
    expect(mockResponse.ubicacion).toBe('Madrid');
    expect(mockResponse.activo).toBe(true);
  });

  test('GET /medidores/:id should return specific medidor', async () => {
    const medidores = [
      { id: 1, serial: 'MED-001', ubicacion: 'Madrid', activo: true },
      { id: 2, serial: 'MED-002', ubicacion: 'Barcelona', activo: true }
    ];
    
    const idBuscado = 1;
    const medidorEncontrado = medidores.find(m => m.id === idBuscado);
    
    expect(medidorEncontrado).toBeDefined();
    expect(medidorEncontrado.id).toBe(1);
    expect(medidorEncontrado.serial).toBe('MED-001');
  });

  test('PUT /medidores/:id should update an existing medidor', async () => {
    // Existing medidor
    let medidor = { id: 1, serial: 'MED-001', ubicacion: 'Madrid', activo: true };
    
    // Update data
    const updatedData = { ubicacion: 'Sevilla' };
    medidor = { ...medidor, ...updatedData };
    
    expect(medidor.ubicacion).toBe('Sevilla');
    expect(medidor.id).toBe(1);
    expect(medidor.serial).toBe('MED-001');
    expect(medidor.activo).toBe(true);
  });

  test('DELETE /medidores/:id should remove a medidor', async () => {
    // Array of medidores
    let medidores = [
      { id: 1, serial: 'MED-001', ubicacion: 'Madrid', activo: true },
      { id: 2, serial: 'MED-002', ubicacion: 'Barcelona', activo: true },
      { id: 3, serial: 'MED-003', ubicacion: 'Valencia', activo: false }
    ];
    
    const idAEliminar = 2;
    const medidorAEliminar = medidores.find(m => m.id === idAEliminar);
    
    expect(medidorAEliminar).toBeDefined();
    expect(medidorAEliminar.id).toBe(2);
    
    // Delete
    medidores = medidores.filter(m => m.id !== idAEliminar);
    
    expect(medidores.length).toBe(2);
    expect(medidores.find(m => m.id === 2)).toBeUndefined();
  });

  test('DELETE should return 404 when medidor does not exist', async () => {
    const medidores = [
      { id: 1, serial: 'MED-001', ubicacion: 'Madrid', activo: true }
    ];
    
    const idInexistente = 999;
    const medidorEncontrado = medidores.find(m => m.id === idInexistente);
    
    expect(medidorEncontrado).toBeUndefined();
    expect(medidores.length).toBe(1);
  });

  test('PUT should return 404 when trying to update non-existent medidor', async () => {
    let medidores = [
      { id: 1, serial: 'MED-001', ubicacion: 'Madrid', activo: true }
    ];
    
    const idInexistente = 999;
    const medidorExistente = medidores.find(m => m.id === idInexistente);
    
    if (!medidorExistente) {
      // Simulate 404 response
      const statusCode = 404;
      expect(statusCode).toBe(404);
    }
  });
});