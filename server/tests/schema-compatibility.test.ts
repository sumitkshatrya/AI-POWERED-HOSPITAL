import { Types } from 'mongoose';
import { Appointment, Consultation, LabOrder, Invoice, RadiologyOrder } from '../src/models';

const id = () => new Types.ObjectId();
const hospitalId = id();
const doctorId = id();
const patientId = id();
const common = { hospitalId, doctorId, patientId };

describe('API-to-model compatibility', () => {
  it('accepts the existing scheduled appointment status', async () => {
    const appointment = new Appointment({ ...common, appointmentDate: new Date(), startTime: '09:00', endTime: '09:30', status: 'SCHEDULED' });
    await expect(appointment.validate()).resolves.toBeUndefined();
  });
  it('preserves structured diagnosis codes and their legacy string representation', async () => {
    const diagnosisCodes = [{ code: 'TEST', description: 'Fixture', type: 'PRIMARY' }];
    const consultation = new Consultation({ ...common, diagnosis: ['TEST'], diagnosisCodes, status: 'DRAFT' });
    await expect(consultation.validate()).resolves.toBeUndefined();
    expect(consultation.diagnosisCodes?.[0]?.description).toBe('Fixture');
    expect(consultation.diagnosis).toEqual(['TEST']);
  });
  it('accepts lab catalog references in ordered lab records', async () => {
    const testId = id();
    const order = new LabOrder({ ...common, orderNumber: 'TEST-1', testId, tests: [testId], status: 'ORDERED' });
    await expect(order.validate()).resolves.toBeUndefined();
    expect(order.tests?.[0]).toEqual(testId);
  });
  it('accepts consistent invoice totals and line amounts', async () => {
    const invoice = new Invoice({ ...common, invoiceNumber: 'TEST-2', items: [{ description: 'Fixture', quantity: 1, unitPrice: 50, amount: 50 }], subtotal: 50, discount: 0, tax: 0, total: 50, status: 'UNPAID' });
    await expect(invoice.validate()).resolves.toBeUndefined();
    expect(invoice.items[0].amount).toBe(invoice.total);
  });
  it('accepts the radiology fields used by the existing model', async () => {
    const order = new RadiologyOrder({ ...common, orderNumber: 'TEST-3', modality: 'XRAY', procedureName: 'Fixture', status: 'COMPLETED' });
    await expect(order.validate()).resolves.toBeUndefined();
  });
});
