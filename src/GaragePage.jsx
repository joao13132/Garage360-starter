
import React, { useEffect, useState } from 'react';
import {
  CarFront, Plus, Search, Trash2, Gauge, Settings2
} from 'lucide-react';

import { fipeApi } from './services/fipeApi';

const STORAGE_KEY = 'garage360_vehicles';

const emptyForm = {
  brand: '',
  model: '',
  year: '',
  version: '',
  engine: '',
  transmission: '',
  power: '',
  plate: ''
};

export default function GaragePage() {
  const [vehicles, setVehicles] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [mode, setMode] = useState('fipe');

  const [form, setForm] = useState(emptyForm);

  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [years, setYears] = useState([]);

  const [brandCode, setBrandCode] = useState('');
  const [modelCode, setModelCode] = useState('');
  const [yearCode, setYearCode] = useState('');

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicles));
  }, [vehicles]);

  // Carrega marcas
  useEffect(() => {
    if (!showForm || mode !== 'fipe') return;

    let active = true;

    async function loadBrands() {
      setLoading(true);
      setApiError('');

      try {
        const data = await fipeApi.getBrands();
        if (active) setBrands(data);
      } catch (error) {
        if (active) setApiError(error.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBrands();

    return () => {
      active = false;
    };
  }, [showForm, mode]);

  // Carrega modelos
  useEffect(() => {
    if (!brandCode) {
      setModels([]);
      return;
    }

    let active = true;

    async function loadModels() {
      setLoading(true);
      setApiError('');

      try {
        const data = await fipeApi.getModels(brandCode);
        if (active) setModels(data);
      } catch (error) {
        if (active) setApiError(error.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadModels();

    return () => {
      active = false;
    };
  }, [brandCode]);

  // Carrega anos
  useEffect(() => {
    if (!brandCode || !modelCode) {
      setYears([]);
      return;
    }

    let active = true;

    async function loadYears() {
      setLoading(true);
      setApiError('');

      try {
        const data = await fipeApi.getYears(brandCode, modelCode);
        if (active) setYears(data);
      } catch (error) {
        if (active) setApiError(error.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadYears();

    return () => {
      active = false;
    };
  }, [brandCode, modelCode]);

  function updateForm(key, value) {
    setForm(old => ({ ...old, [key]: value }));
  }

  function resetForm() {
    setForm(emptyForm);
    setBrandCode('');
    setModelCode('');
    setYearCode('');
    setModels([]);
    setYears([]);
    setApiError('');
  }

  async function addVehicle(e) {
    e.preventDefault();
    setApiError('');

    if (mode === 'fipe' && (!brandCode || !modelCode || !yearCode)) {
      setApiError('Selecione a marca, o modelo e o ano.');
      return;
    }

    if (
      mode === 'manual' &&
      (!form.brand.trim() || !form.model.trim() || !form.year)
    ) {
      setApiError('Preencha marca, modelo e ano.');
      return;
    }

    setSaving(true);

    try {
      let vehicle;

      if (mode === 'fipe') {
        const details = await fipeApi.getDetails(
          brandCode,
          modelCode,
          yearCode
        );

        vehicle = {
          ...form,
          id: crypto.randomUUID(),
          brand: details.marca,
          model: details.modelo,
          year: String(details.anoModelo),
          version: details.modelo,
          fuel: details.combustivel,
          fipeCode: details.codigoFipe,
          fipeValue: details.valor,
          fipeMonth: details.mesReferencia,
          dataSource: 'BrasilAPI / FIPE'
        };
      } else {
        vehicle = {
          ...form,
          id: crypto.randomUUID(),
          dataSource: 'Cadastro manual'
        };
      }

      setVehicles(old => [...old, vehicle]);

      resetForm();
      setShowForm(false);
    } catch (error) {
      setApiError(error.message);
    } finally {
      setSaving(false);
    }
  }

  function removeVehicle(id) {
    if (confirm('Deseja realmente remover este veículo?')) {
      setVehicles(old => old.filter(car => car.id !== id));
    }
  }

  const filtered = vehicles.filter(car =>
    `${car.brand || ''} ${car.model || ''} ${car.year || ''} ${car.plate || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="content garage-page">

      <div className="eyebrow">SEUS VEÍCULOS</div>

      <div className="garage-heading">
        <div>
          <h1>Minha <em>Garagem.</em></h1>
          <p>Gerencie seus veículos e acesse suas informações técnicas.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={17} /> Adicionar veículo
        </button>
      </div>

      <div className="garage-stats">
        <div className="panel">
          <span>VEÍCULOS CADASTRADOS</span>
          <strong>{vehicles.length}</strong>
        </div>

        <div className="panel">
          <span>MARCAS NA GARAGEM</span>
          <strong>
            {new Set(vehicles.map(v => (v.brand || '').toLowerCase())).size}
          </strong>
        </div>
      </div>

      {showForm && (
        <form className="panel vehicle-form" onSubmit={addVehicle}>

          <h2>Novo veículo</h2>
          <p>Identifique seu veículo para adicionar à garagem.</p>

          <div className="form-actions">
            <button
              type="button"
              className={mode === 'fipe' ? 'primary-button' : 'secondary-button'}
              onClick={() => {
                setMode('fipe');
                resetForm();
              }}
            >
              Buscar pela FIPE
            </button>

            <button
              type="button"
              className={mode === 'manual' ? 'primary-button' : 'secondary-button'}
              onClick={() => {
                setMode('manual');
                resetForm();
              }}
            >
              Cadastro manual
            </button>
          </div>

          <div className="vehicle-fields">

            {mode === 'fipe' ? (
              <>
                <label>
                  Marca
                  <select
                    required
                    value={brandCode}
                    onChange={e => {
                      setBrandCode(e.target.value);
                      setModelCode('');
                      setYearCode('');
                    }}
                  >
                    <option value="">Selecione a marca</option>
                    {brands.map(item => (
                      <option key={item.valor} value={item.valor}>
                        {item.nome}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Modelo
                  <select
                    required
                    value={modelCode}
                    disabled={!brandCode}
                    onChange={e => {
                      setModelCode(e.target.value);
                      setYearCode('');
                    }}
                  >
                    <option value="">Selecione o modelo</option>
                    {models.map(item => (
                      <option key={item.valor} value={item.valor}>
                        {item.nome}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Ano / Combustível
                  <select
                    required
                    value={yearCode}
                    disabled={!modelCode}
                    onChange={e => setYearCode(e.target.value)}
                  >
                    <option value="">Selecione o ano</option>
                    {years.map(item => (
                      <option key={item.valor} value={item.valor}>
                        {item.nome}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            ) : (
              <>
                {[
                  ['brand', 'Marca', 'Ex.: Mitsubishi'],
                  ['model', 'Modelo', 'Ex.: Lancer'],
                  ['year', 'Ano', 'Ex.: 2015'],
                  ['version', 'Versão', 'Ex.: GT 2.0']
                ].map(([key, label, placeholder]) => (
                  <label key={key}>
                    {label}
                    <input
                      required={['brand', 'model', 'year'].includes(key)}
                      type={key === 'year' ? 'number' : 'text'}
                      placeholder={placeholder}
                      value={form[key]}
                      onChange={e => updateForm(key, e.target.value)}
                    />
                  </label>
                ))}
              </>
            )}

            <label>
              Placa (opcional)
              <input
                placeholder="Ex.: ABC1D23"
                maxLength={7}
                value={form.plate}
                onChange={e =>
                  updateForm('plate', e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))
                }
              />
            </label>

            <label>
              Motor (opcional)
              <input
                placeholder="Ex.: 2.0 16V"
                value={form.engine}
                onChange={e => updateForm('engine', e.target.value)}
              />
            </label>

            <label>
              Câmbio (opcional)
              <input
                placeholder="Ex.: Automático CVT"
                value={form.transmission}
                onChange={e => updateForm('transmission', e.target.value)}
              />
            </label>

            <label>
              Potência (cv) (opcional)
              <input
                type="number"
                placeholder="Ex.: 160"
                value={form.power}
                onChange={e => updateForm('power', e.target.value)}
              />
            </label>

          </div>

          {loading && (
            <p>Consultando dados da FIPE...</p>
          )}

          {apiError && (
            <p role="alert" style={{ color: '#e05252' }}>
              {apiError}
            </p>
          )}

          {mode === 'fipe' && (
            <p className="disclaimer">
              A FIPE fornece identificação e valores de referência.
              A placa não é consultada automaticamente.
            </p>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                resetForm();
                setShowForm(false);
              }}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving || loading}
            >
              {saving ? 'Salvando...' : 'Salvar veículo'}
            </button>
          </div>
        </form>
      )}

      <div className="garage-toolbar">
        <h2>Seus carros</h2>

        <div className="search-box">
          <Search size={17} />
          <input
            placeholder="Buscar veículo..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="garage-empty panel">
          <div className="module-icon">
            <CarFront size={25} />
          </div>

          <h2>
            {vehicles.length
              ? 'Nenhum resultado encontrado'
              : 'Sua garagem está vazia'}
          </h2>

          <p>
            {vehicles.length
              ? 'Tente buscar por outra marca ou modelo.'
              : 'Cadastre seu primeiro carro para começar a explorar o Garage 360.'}
          </p>

          {!vehicles.length && (
            <button
              className="primary-button"
              onClick={() => setShowForm(true)}
            >
              <Plus size={16} /> Cadastrar primeiro carro
            </button>
          )}
        </div>
      ) : (
        <div className="garage-cards">
          {filtered.map(car => (
            <article className="vehicle-card panel" key={car.id}>
              <div className="vehicle-visual">
                <CarFront size={58} />
                <span>GARAGE 360</span>
              </div>

              <div className="vehicle-details">
                <div className="eyebrow">{car.brand}</div>
                <h3>{car.model}</h3>
                <p>
                  {car.year} • {car.version || 'Versão não informada'}
                </p>

                <div className="vehicle-specs">
                  <span>
                    <Gauge size={15} />
                    {car.engine || 'Motor não informado'}
                  </span>
                  <span>
                    <Settings2 size={15} />
                    {car.transmission || 'Câmbio não informado'}
                  </span>
                </div>

                {car.plate && <p>Placa: {car.plate}</p>}

                {car.fipeCode && (
                  <div className="fipe-info">
                    <p><strong>Código FIPE:</strong> {car.fipeCode}</p>
                    <p><strong>Valor:</strong> {car.fipeValue}</p>
                    <p><strong>Combustível:</strong> {car.fuel}</p>
                    <small>Referência: {car.fipeMonth}</small>
                  </div>
                )}

                <button
                  className="remove-button"
                  onClick={() => removeVehicle(car.id)}
                >
                  <Trash2 size={15} /> Remover veículo
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

    </div>
  );
}
