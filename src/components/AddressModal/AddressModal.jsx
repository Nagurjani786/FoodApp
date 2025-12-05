import React, { useState, useEffect } from 'react';

const AddressModal = ({ isOpen, onClose, onSave, editingAddress }) => {
    
  const [address, setAddress] = useState({
    type: 'Home',
    area: 'Mvp Colony, Gajuwaka, Visakhapatnam',
    details: '',
    landmark: '',
    saveAs: 'Home'
  });

  useEffect(() => {
    if (editingAddress) {
      setAddress({
        type: editingAddress.type || 'Home',
        area: editingAddress.area || 'Mvp Colony, Gajuwaka, Visakhapatnam',
        details: editingAddress.details || '',
        landmark: editingAddress.landmark || '',
        saveAs: editingAddress.saveAs || editingAddress.label || 'Home'
      });
    }
  }, [editingAddress]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    onSave(address);
    onClose();
  };

  const addressTypes = ['Home', 'Work', 'Other'];

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    address.area
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  if (!isOpen) return null;

  return (
    <>
      {/* Inject CSS */}
      <style>
        {`
          .address-modal-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.45);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            padding: 16px;
          }

          .address-modal {
            background: white;
            width: 100%;
            max-width: 520px;
            border-radius: 16px;
            overflow: hidden;
            max-height: 90vh;
            display: flex;
            flex-direction: column;
          }

          /* RESPONSIVE MAP */
          .map-wrapper {
            width: 100%;
            height: 280px;
            position: relative;
            overflow: hidden;
            background: #f4f4f4;
          }

          .map-iframe {
            width: 100%;
            height: 100%;
            border: 0;
          }

          .modal-header {
            padding: 16px 22px;
            display: flex;
            justify-content: space-between;
            border-bottom: 1px solid #eee;
          }

          .modal-header h2 {
            font-size: 18px;
            margin: 0;
            font-weight: 600;
          }

          .close-btn {
            background: none;
            border: none;
            font-size: 26px;
            color: #444;
            cursor: pointer;
          }

          .modal-body {
            padding: 20px 22px;
            overflow-y: auto;
            flex: 1;
          }

          .form-group {
            margin-bottom: 18px;
          }

          .form-group label {
            font-size: 14px;
            margin-bottom: 6px;
            display: block;
            font-weight: 500;
          }

          .form-control {
            width: 100%;
            padding: 10px;
            border-radius: 6px;
            border: 1px solid #ccc;
            font-size: 14px;
          }

          .save-as-options {
            display: flex;
            gap: 10px;
          }

          .save-option {
            flex: 1;
            padding: 10px 12px;
            border: 1px solid #ccc;
            background: white;
            border-radius: 6px;
            cursor: pointer;
            text-align: center;
          }

          .save-option.selected {
            border-color: #ff4757;
            background: #ffeef0;
            color: #ff4757;
            font-weight: 600;
          }

          .modal-footer {
            padding: 14px 20px;
            display: flex;
            justify-content: space-between;
            border-top: 1px solid #eee;
          }

          .btn {
            padding: 10px 20px;
            border-radius: 6px;
            border: none;
            cursor: pointer;
            font-weight: 500;
          }

          .btn-outline {
            background: white;
            border: 1px solid #ccc;
          }

          .btn-primary {
            background: #ff4757;
            color: white;
          }

          /******************************************
           RESPONSIVE BREAKPOINTS
          ******************************************/

          /* Small Phones */
          @media (max-width: 480px) {
            .address-modal {
              max-width: 95%;
              border-radius: 12px;
            }

            .modal-body {
              padding: 14px 16px;
            }

            .map-wrapper {
              height: 220px;
            }

            .modal-footer {
              flex-direction: column;
              gap: 10px;
            }

            .btn {
              width: 100%;
            }

            .save-as-options {
              flex-direction: column;
            }
          }

          /* Large Phones */
          @media (max-width: 768px) {
            .address-modal {
              max-width: 90%;
            }

            .map-wrapper {
              height: 240px;
            }
          }

          /* Tablets */
          @media (max-width: 1024px) {
            .address-modal {
              max-width: 500px;
            }
          }
        `}
      </style>

      {/* MODAL OVERLAY */}
      <div className="address-modal-overlay">
        
        {/* MODAL */}
        <div className="address-modal">

          {/* HEADER */}
          <div className="modal-header">
            <h2>{editingAddress ? "Edit Address" : "Add Address"}</h2>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>

          {/* MAP */}
          <div className="map-wrapper">
            <iframe
              className="map-iframe"
              src={mapUrl}
              loading="lazy"
            />
          </div>

          {/* BODY */}
          <div className="modal-body">

            <div className="form-group">
              <label>Delivery Area</label>
              <input 
                name="area"
                value={address.area}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Complete Address</label>
              <textarea
                name="details"
                rows="3"
                value={address.details}
                onChange={handleChange}
                className="form-control"
              ></textarea>
            </div>

            <div className="form-group">
              <label>Landmark</label>
              <input 
                name="landmark"
                value={address.landmark}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Save As</label>
              <div className="save-as-options">
                {addressTypes.map(type => (
                  <button
                    key={type}
                    type="button"
                    className={`save-option ${address.saveAs === type ? "selected" : ""}`}
                    onClick={() => setAddress(prev => ({ ...prev, saveAs: type }))}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="modal-footer">
            <button className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave}>Save Address</button>
          </div>

        </div>
      </div>
    </>
  );
};

export default AddressModal;
