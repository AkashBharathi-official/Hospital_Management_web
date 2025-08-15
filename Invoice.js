
import React, { forwardRef } from 'react';

const Invoice = forwardRef(({ profile }, ref) => {
  return (
    <div ref={ref} style={{ padding: '2rem', fontFamily: 'Arial', width: '600px' }}>
      <h2 style={{ textAlign: 'center' }}>Hospital Bill Invoice</h2>
      <hr />

      <h3>Patient Details</h3>
      <p><strong>Name:</strong> {profile?.name}</p>
      <p><strong>Age:</strong> {profile?.age}</p>
      <p><strong>Doctor:</strong> {profile?.doctor}</p>
      <p><strong>Issue:</strong> {profile?.issue}</p>
      <p><strong>Treatment:</strong> {profile?.treatment}</p>
      <p><strong>Medicines:</strong> {profile?.medicines}</p>

      <h3>Billing Details</h3>
      <p><strong>Room Type:</strong> {profile?.room_type}</p>
      <p><strong>Total Bill:</strong> ₹{profile?.total_bill}</p>
      <p><strong>Pending Amount:</strong> ₹{profile?.pending_amount}</p>
      <p><strong>Insurance Status:</strong> {profile?.insurance_status}</p>

      <hr />
      <p style={{ textAlign: 'center' }}><em>Thank you for choosing our hospital</em></p>
    </div>
  );
});

export default Invoice;