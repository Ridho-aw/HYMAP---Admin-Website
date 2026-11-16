import React, { useMemo, useState } from "react";

const searchableFields = ["id", "nama", "telp", "armada", "username"];

const KelolaSopir = () => {
  const [drivers, setDrivers] = useState([
    { id: "SP-001", nama: "Komang", telp: "08123456789", armada: "DPS-01", username: "komang", password: "HydroJaya321" },
    { id: "SP-002", nama: "Efrid", telp: "08123456789", armada: "DPS-02", username: "efrid", password: "HydroJaya321" },
    { id: "SP-003", nama: "Yusuf", telp: "08124324523", armada: "DPS-01", username: "yusuf", password: "HydroJaya321" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [filterColumn, setFilterColumn] = useState("all");
  const [formData, setFormData] = useState({
    id: "", nama: "", telp: "", armada: "", username: "", password: "",
  });

  const filteredDrivers = useMemo(() => {
    const keyword = searchInput.toLowerCase().trim();

    return drivers.filter((driver) => {
      const fields = filterColumn === "all"
        ? searchableFields
        : [searchableFields[Number(filterColumn)]];

      return fields.some((field) =>
        String(driver[field] ?? "").toLowerCase().includes(keyword)
      );
    });
  }, [drivers, searchInput, filterColumn]);

  const handleRowClick = (driver) => {
    setIsAdding(false);
    setFormData({ ...driver });
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isAdding) {
      setDrivers((previous) => [...previous, { ...formData }]);
    } else {
      setDrivers((previous) =>
        previous.map((driver) =>
          driver.id === formData.id ? { ...formData } : driver
        )
      );
    }

    setShowModal(false);
  };

  const handleDelete = () => {
    if (window.confirm("Yakin hapus sopir ini?")) {
      setDrivers((previous) =>
        previous.filter((driver) => driver.id !== formData.id)
      );
      setShowModal(false);
    }
  };

  const handleAdd = () => {
    const highestId = drivers.reduce((highest, driver) => {
      const number = Number(driver.id.replace("SP-", "")) || 0;
      return Math.max(highest, number);
    }, 0);
    const newId = `SP-${String(highestId + 1).padStart(3, "0")}`;

    setIsAdding(true);
    setFormData({
      id: newId,
      nama: "",
      telp: "",
      armada: "DPS-01",
      username: "",
      password: "",
    });
    setShowModal(true);
  };

  const handleReset = () => {
    setSearchInput("");
    setFilterColumn("all");
  };

  return (
    <main className="container-fluid px-4 py-4 bg-white">
      <div className="mb-4">
        <h2 className="fw-bold text-black">Kelola Data Sopir</h2>
        <p className="text-secondary mb-0">
          Cari dan filter data sopir dengan mudah.
        </p>
      </div>

      {/* Fitur pencarian dan filter dari searchFilter.html + script.js */}
      <div className="card shadow-sm border-0 rounded-3 mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label htmlFor="searchInput" className="form-label">
                Pencarian
              </label>
              <input
                type="text"
                id="searchInput"
                className="form-control"
                placeholder="Masukkan kata kunci..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="filterColumn" className="form-label">
                Filter berdasarkan
              </label>
              <select
                id="filterColumn"
                className="form-select"
                value={filterColumn}
                onChange={(e) => setFilterColumn(e.target.value)}
              >
                <option value="all">Semua Kolom</option>
                <option value="0">ID</option>
                <option value="1">Nama</option>
                <option value="2">No Telepon</option>
                <option value="3">Kode Armada</option>
                <option value="4">Username</option>
              </select>
            </div>

            <div className="col-12 col-md-2 d-flex align-items-end">
              <button
                type="button"
                className="btn btn-secondary w-100"
                onClick={handleReset}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0 rounded-3">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3 gap-2">
            <h5 className="fw-bold mb-0">Data Sopir</h5>
            <span className="badge text-bg-primary">
              {filteredDrivers.length} dari {drivers.length} data
            </span>
          </div>

          <div className="d-flex justify-content-end mb-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-success"
              onClick={handleAdd}
            >
              Tambah Sopir
            </button>
          </div>

          <div className="table-responsive">
            <table
              className="table table-striped table-bordered table-hover align-middle mb-0"
              id="tabelSopir"
            >
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nama</th>
                  <th>No Telepon</th>
                  <th>Kode Armada</th>
                  <th>Username</th>
                  <th>Password</th>
                </tr>
              </thead>
              <tbody>
                {filteredDrivers.map((driver) => (
                  <tr
                    key={driver.id}
                    onClick={() => handleRowClick(driver)}
                    style={{ cursor: "pointer" }}
                  >
                    <td>{driver.id}</td>
                    <td>{driver.nama}</td>
                    <td>{driver.telp}</td>
                    <td>{driver.armada}</td>
                    <td>{driver.username}</td>
                    <td>{driver.password}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredDrivers.length === 0 && (
            <div className="alert alert-warning text-center mt-3 mb-0">
              Data sopir tidak ditemukan.
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <>
          <div className="modal-backdrop fade show" />

          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    {isAdding ? "Tambah Data Sopir" : "Edit Data Sopir"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Tutup"
                    onClick={() => setShowModal(false)}
                  />
                </div>

                <div className="modal-body">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="driverId" className="form-label">ID</label>
                      <input
                        id="driverId"
                        type="text"
                        name="id"
                        className="form-control"
                        value={formData.id}
                        readOnly
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="driverNama" className="form-label">Nama</label>
                      <input
                        id="driverNama"
                        type="text"
                        name="nama"
                        className="form-control"
                        value={formData.nama}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="driverTelp" className="form-label">No Telepon</label>
                      <input
                        id="driverTelp"
                        type="text"
                        name="telp"
                        className="form-control"
                        value={formData.telp}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Kode Armada</label>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="armada"
                          id="armada1"
                          value="DPS-01"
                          checked={formData.armada === "DPS-01"}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label" htmlFor="armada1">
                          DPS-01
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="armada"
                          id="armada2"
                          value="DPS-02"
                          checked={formData.armada === "DPS-02"}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label" htmlFor="armada2">
                          DPS-02
                        </label>
                      </div>
                    </div>

                    <div className="mb-3">
                      <label htmlFor="driverUsername" className="form-label">Username</label>
                      <input
                        id="driverUsername"
                        type="text"
                        name="username"
                        className="form-control"
                        value={formData.username}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="driverPassword" className="form-label">Password</label>
                      <input
                        id="driverPassword"
                        type="text"
                        name="password"
                        className="form-control"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <button type="submit" className="btn btn-primary w-100 mb-2">
                      Simpan
                    </button>

                    {!isAdding && (
                      <button
                        type="button"
                        className="btn btn-danger w-100"
                        onClick={handleDelete}
                      >
                        Hapus
                      </button>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  );
};

export default KelolaSopir;
