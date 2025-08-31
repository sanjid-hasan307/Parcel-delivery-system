
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import logo from '../assets/logo.png';

const generateParcelPdf = (data) => {
  const { parcel, deliveries } = data;
  return `
    <style>
      body { font-family: 'Arial', sans-serif; margin: 0; padding: 0; }
      .pdf-container { width: 210mm; min-height: 297mm; padding: 20mm; background-color: white; box-sizing: border-box; }
      .pdf-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 30px; border-bottom: 1px solid #eee; padding-bottom: 15px; }
      .pdf-header .logo-container { flex: 0 0 auto; }
      .pdf-header .logo-big { width: 80px; height: auto; }
      .pdf-header .title-section { flex: 1 1 auto; text-align: center; }
      .pdf-header h1 { font-size: 28px; color: #333; margin: 0; padding: 0; }
      .pdf-header .subtitle { font-size: 14px; color: #666; margin: 5px 0 0; padding: 0; }

      .pdf-body { margin-bottom: 30px; }
      .section-title { font-size: 20px; color: #333; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 5px; }

      .card-layout { display: flex; justify-content: space-between; gap: 20px; margin-bottom: 20px; }
      .info-card { border: 1px solid #eee; border-radius: 8px; padding: 20px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); flex: 1; background-color: #f9f9f9; }
      .info-card h2 { font-size: 18px; color: #3e7671; margin-top: 0; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 5px; }
      .info-card p { font-size: 14px; color: #555; margin: 5px 0; }
      .info-card strong { color: #333; }

      .deliveries-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
      .deliveries-table th, .deliveries-table td { border: 1px solid #eee; padding: 10px; text-align: left; font-size: 14px; }
      .deliveries-table th { background-color: #f2f2f2; color: #333; }
      .deliveries-table tr:nth-child(even) { background-color: #f9f9f9; }

      .status { padding: 3px 8px; border-radius: 4px; font-weight: bold; color: white; }
      .status-pending { background-color: #f0ad4e; } /* Orange */
      .status-accepted { background-color: #5bc0de; } /* Blue */
      .status-in-transit { background-color: #0275d8; } /* Darker Blue */
      .status-delivered { background-color: #5cb85c; } /* Green */
      .status-cancelled { background-color: #d9534f; } /* Red */

      .pdf-footer { text-align: center; margin-top: 30px; font-size: 12px; color: #888; border-top: 1px solid #eee; padding-top: 15px; }
    </style>
    <div class="pdf-container">
      <div class="pdf-header">
        <div class="logo-container">
          <img src="${logo}" alt="CarryWave Logo" class="logo-big" />
        </div>
        <div class="title-section">
          <h1>CarryWave Delivery</h1>
          <p class="subtitle">Your trusted partner for fast and secure parcel delivery.</p>
        </div>
      </div>
      <div class="pdf-body">
        <h2 class="section-title">Parcel Details</h2>
        <div class="info-card">
          <p><strong>Item Type:</strong> ${parcel.parcelDetails.itemType}</p>
          <p><strong>Description:</strong> ${parcel.parcelDetails.description || 'N/A'}</p>
          <p><strong>Weight:</strong> ${parcel.parcelDetails.weight} ${parcel.parcelDetails.weightUnit}</p>
          ${parcel.parcelDetails.totalItem ? `<p><strong>Total Item:</strong> ${parcel.parcelDetails.totalItem}</p>` : ''}
          ${parcel.parcelDetails.dimensions && parcel.parcelDetails.dimensions.length ?
            `<p><strong>Dimensions:</strong> ${parcel.parcelDetails.dimensions.length}x${parcel.parcelDetails.dimensions.width}x${parcel.parcelDetails.dimensions.height} ${parcel.parcelDetails.dimensionUnit}</p>` : ''}
          ${parcel.parcelDetails.declaredValue ? `<p><strong>Declared Value:</strong> ${parcel.parcelDetails.declaredValue}</p>` : ''}
          <p><strong>Special Handling:</strong> ${parcel.parcelDetails.specialHandling && parcel.parcelDetails.specialHandling.length > 0 ? parcel.parcelDetails.specialHandling.join(', ') : 'None'}</p>
          <p><strong>Offer Price:</strong> ৳${parcel.offerPrice}</p>
          <p><strong>Status:</strong> <span class="status status-${parcel.status?.toLowerCase()}">${parcel.status}</span></p>
        </div>

        <h2 class="section-title">Locations & Timeframe</h2>
        <div class="info-card">
          <p><strong>Pickup:</strong> ${parcel.pickupLocation.address}, ${parcel.pickupLocation.city} ${parcel.pickupLocation.postalCode || ''}</p>
          <p><strong>Destination:</strong> ${parcel.destinationLocation.address}, ${parcel.destinationLocation.city} ${parcel.destinationLocation.postalCode || ''}</p>
          <p><strong>Pickup Dates:</strong> ${new Date(parcel.deliveryTimeframe.pickupStartDate).toLocaleDateString()} - ${parcel.deliveryTimeframe.pickupEndDate ? new Date(parcel.deliveryTimeframe.pickupEndDate).toLocaleDateString() : 'N/A'}</p>
          <p><strong>Delivery Dates:</strong> ${new Date(parcel.deliveryTimeframe.deliveryStartDate).toLocaleDateString()} - ${parcel.deliveryTimeframe.deliveryEndDate ? new Date(parcel.deliveryTimeframe.deliveryEndDate).toLocaleDateString() : 'N/A'}</p>
        </div>

        <h2 class="section-title">Contact Information</h2>
        <div class="info-card">
          <p><strong>Phone:</strong> ${parcel.contactInfo.phone || 'N/A'}</p>
          <p><strong>Email:</strong> ${parcel.contactInfo.email || 'N/A'}</p>
        </div>

        <h2 class="section-title">Sender & Traveler Details</h2>
        <div class="card-layout">
          <div class="info-card">
            <h2>Sender</h2>
            <p><strong>Name:</strong> ${parcel.sender.firstName} ${parcel.sender.lastName}</p>
            <p><strong>Email:</strong> ${parcel.sender.email}</p>
            <p><strong>Phone:</strong> ${parcel.sender.phoneNumber}</p>
          </div>
          <div class="info-card">
            <h2>Traveler</h2>
            <p><strong>Name:</strong> ${parcel.traveler?.firstName || 'N/A'} ${parcel.traveler?.lastName || ''}</p>
            <p><strong>Email:</strong> ${parcel.traveler?.email || 'N/A'}</p>
            <p><strong>Phone:</strong> ${parcel.traveler?.phoneNumber || 'N/A'}</p>
          </div>
        </div>

        <h2 class="section-title">Delivery Information</h2>
        <table class="deliveries-table">
          <thead>
            <tr>
              <th>Delivery ID</th>
              <th>Status</th>
              <th>Estimated Delivery</th>
            </tr>
          </thead>
          <tbody>
            ${deliveries.map((delivery) => `
              <tr key="${delivery.id}">
                <td>${delivery.id}</td>
                <td>${delivery.status}</td>
                <td>${new Date(delivery.estimatedDelivery).toLocaleDateString()}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="pdf-footer">
        <p>Thank you for choosing CarryWave! | www.carrywave.com</p>
      </div>
    </div>
  `;
};

const generateTransactionPdf = (transaction) => {
  const getRelatedUserDisplay = (tx) => {
    if (tx.relatedUser) {
      return `${tx.relatedUser.firstName} ${tx.relatedUser.lastName} (${tx.relatedUser.email} - ${tx.relatedUser.phoneNumber})`;
    } else {
      return 'N/A';
    }
  };

  return `
    <div style="text-align: center; margin-bottom: 30px; padding-bottom: 15px; border-bottom: 2px solid #3e7671;">
      <img src="${logo}" alt="CarryWave Logo" style="width: 100px; height: auto; margin-bottom: 10px;" />
      <h1 style="color: #3e7671; margin: 0; font-size: 28px;">Transaction Receipt</h1>
      <p style="font-size: 16px; color: #555; margin-top: 5px;">CarryWave Delivery Platform - Your trusted partner</p>
    </div>
    <div style="background-color: #f9f9f9; padding: 20px; border-radius: 10px; margin-bottom: 25px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
      <h2 style="color: #3e7671; font-size: 20px; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 10px;">Transaction Summary</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold; width: 30%;">Transaction ID:</td>
          <td style="padding: 8px 0;">${transaction._id}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Date:</td>
          <td style="padding: 8px 0;">${new Date(transaction.createdAt).toLocaleDateString()}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Time:</td>
          <td style="padding: 8px 0;">${new Date(transaction.createdAt).toLocaleTimeString()}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Type:</td>
          <td style="padding: 8px 0; text-transform: capitalize;">${transaction.type.replace(/-/g, ' ')}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Amount:</td>
          <td style="padding: 8px 0; color: ${transaction.type === 'payment-received' || transaction.type === 'top-up' ? '#28a745' : '#dc3545'}; font-weight: bold;">
            ${transaction.type === 'payment-received' || transaction.type === 'top-up' ? '+' : '-'}${transaction.amount}
          </td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Related User:</td>
          <td style="padding: 8px 0;">${getRelatedUserDisplay(transaction)}</td>
        </tr>
      </table>
    </div>
    <div style="text-align: center; margin-top: 40px; padding-top: 15px; border-top: 2px solid #3e7671; color: #555; font-size: 13px;">
      <p>Thank you for choosing CarryWave!</p>
      <p>Visit us at www.carrywave.com</p>
    </div>
  `;
};

export const downloadPdf = (type, data) => {
  const tempDiv = document.createElement('div');
  tempDiv.style.position = 'absolute';
  tempDiv.style.left = '-9999px';
  tempDiv.style.top = '-9999px';
  tempDiv.style.width = '210mm';
  tempDiv.style.minHeight = '297mm';
  tempDiv.style.backgroundColor = 'white';
  tempDiv.style.fontFamily = 'Arial, sans-serif';

  if (type === 'parcel') {
    tempDiv.innerHTML = generateParcelPdf(data);
  } else if (type === 'transaction') {
    tempDiv.innerHTML = generateTransactionPdf(data);
  } else {
    return;
  }

  document.body.appendChild(tempDiv);

  setTimeout(() => {
    html2canvas(tempDiv, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const ratio = canvasWidth / canvasHeight;
      let width = pdfWidth;
      let height = width / ratio;

      if (height > pdfHeight) {
        height = pdfHeight;
        width = height * ratio;
      }

      const x = (pdfWidth - width) / 2;
      const y = 15;

      pdf.addImage(imgData, 'PNG', x, y, width, height);

      const pdfOutput = pdf.output('blob');
      const url = URL.createObjectURL(pdfOutput);
      const a = document.createElement('a');
      a.href = url;
      a.download = type === 'parcel' ? 'carrywave-delivery.pdf' : `transaction-${data._id}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
    }).catch(error => {
      console.error('Error generating PDF:', error);
    }).finally(() => {
      document.body.removeChild(tempDiv);
    });
  }, 100);
};
