import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area } from 'recharts';
import { AlertCircle, MapPin, Calendar, Users, TrendingUp, Clock, Shield, AlertTriangle, Target, Activity, Swords, Filter } from 'lucide-react';

const DashboardBarranquillaRinas = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [filters, setFilters] = useState({
    localidad: 'todas',
    edad: 'todas',
    horario: 'todos',
    mes: 'todos'
  });

  // DATOS REALES DEL ANÁLISIS DE RIÑAS
  const datosMensuales = [
    { mes: 'Ene', riñas: 690, proyeccion: null },
    { mes: 'Feb', riñas: 706, proyeccion: null },
    { mes: 'Mar', riñas: 639, proyeccion: null },
    { mes: 'Abr', riñas: 426, proyeccion: null },
    { mes: 'May', riñas: 379, proyeccion: null },
    { mes: 'Jun', riñas: 441, proyeccion: null },
    { mes: 'Jul', riñas: 396, proyeccion: null },
    { mes: 'Ago', riñas: 510, proyeccion: null },
    { mes: 'Sep', riñas: 396, proyeccion: null },
    { mes: 'Oct', riñas: null, proyeccion: 420 }
  ];

  const datosDiaSemana = [
    { dia: 'Lun', riñas: 665 },
    { dia: 'Mar', riñas: 589 },
    { dia: 'Mié', riñas: 659 },
    { dia: 'Jue', riñas: 637 },
    { dia: 'Vie', riñas: 635 },
    { dia: 'Sáb', riñas: 610 },
    { dia: 'Dom', riñas: 788 }
  ];

  const datosLocalidades = [
    { name: 'L-5 Sur Oriente', riñas: 1535, porcentaje: 33.5, color: '#ef4444' },
    { name: 'L-3 Sur Occidente', riñas: 1183, porcentaje: 25.8, color: '#f97316' },
    { name: 'L-2 Norte-Centro', riñas: 999, porcentaje: 21.8, color: '#eab308' },
    { name: 'L-4 Metropolitana', riñas: 606, porcentaje: 13.2, color: '#22c55e' },
    { name: 'L-1 Río Mar', riñas: 229, porcentaje: 5.0, color: '#3b82f6' },
    { name: 'No Aplica', riñas: 31, porcentaje: 0.7, color: '#6b7280' }
  ];

  const datosEdad = [
    { grupo: 'Adultos 30-59', riñas: 2574, porcentaje: 56.2 },
    { grupo: 'Jóvenes 19-29', riñas: 1686, porcentaje: 36.8 },
    { grupo: 'Mayores 60+', riñas: 227, porcentaje: 5.0 },
    { grupo: 'Adolescentes 14-18', riñas: 96, porcentaje: 2.1 }
  ];

  const datosHorario = [
    { hora: '18:00-21:00', riñas: 1256, porcentaje: 27.4 },
    { hora: '21:00-00:00', riñas: 987, porcentaje: 21.5 },
    { hora: '15:00-18:00', riñas: 845, porcentaje: 18.4 },
    { hora: '12:00-15:00', riñas: 623, porcentaje: 13.6 },
    { hora: '09:00-12:00', riñas: 458, porcentaje: 10.0 },
    { hora: '06:00-09:00', riñas: 212, porcentaje: 4.6 },
    { hora: '00:00-06:00', riñas: 202, porcentaje: 4.4 }
  ];

  const hotspots = [
    { zona: 'Sur Oriente + Noches', riñas: 628 },
    { zona: 'Sur Occidente + Fines', riñas: 536 },
    { zona: 'Norte-Centro + Tardes', riñas: 477 },
    { zona: 'Sur Oriente + Domingos', riñas: 407 },
    { zona: 'Metropolitana + Jóvenes', riñas: 367 }
  ];

  const crecimientoMensual = [
    { mes: 'Ene-Feb', tasa: 2.3 },
    { mes: 'Feb-Mar', tasa: -9.5 },
    { mes: 'Mar-Abr', tasa: -33.3 },
    { mes: 'Abr-May', tasa: -11.0 },
    { mes: 'May-Jun', tasa: 16.4 },
    { mes: 'Jun-Jul', tasa: -10.2 },
    { mes: 'Jul-Ago', tasa: 28.8 },
    { mes: 'Ago-Sep', tasa: -22.4 }
  ];

  // OPCIONES PARA FILTROS
  const localidadesOptions = [
    { value: 'todas', label: 'Todas las localidades' },
    ...datosLocalidades.map(loc => ({ value: loc.name, label: loc.name }))
  ];

  const edadOptions = [
    { value: 'todas', label: 'Todas las edades' },
    ...datosEdad.map(edad => ({ value: edad.grupo, label: edad.grupo }))
  ];

  const horarioOptions = [
    { value: 'todos', label: 'Todos los horarios' },
    ...datosHorario.map(hora => ({ value: hora.hora, label: hora.hora }))
  ];

  const mesOptions = [
    { value: 'todos', label: 'Todos los meses' },
    ...datosMensuales.filter(m => m.riñas).map(mes => ({ value: mes.mes, label: mes.mes }))
  ];

  // FUNCIÓN PARA CAMBIAR FILTROS
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  // FUNCIÓN PARA FILTRAR DATOS
  const getDatosFiltrados = () => {
    let datosFiltrados = {
      mensuales: [...datosMensuales],
      diaSemana: [...datosDiaSemana],
      localidades: [...datosLocalidades],
      edad: [...datosEdad],
      horario: [...datosHorario],
      hotspots: [...hotspots]
    };

    // Filtrar por localidad
    if (filters.localidad !== 'todas') {
      datosFiltrados.localidades = datosLocalidades.filter(loc => loc.name === filters.localidad);
    }

    // Filtrar por grupo de edad
    if (filters.edad !== 'todas') {
      datosFiltrados.edad = datosEdad.filter(edad => edad.grupo === filters.edad);
    }

    // Filtrar por horario
    if (filters.horario !== 'todos') {
      datosFiltrados.horario = datosHorario.filter(hora => hora.hora === filters.horario);
    }

    // Filtrar por mes
    if (filters.mes !== 'todos') {
      datosFiltrados.mensuales = datosMensuales.filter(mes => mes.mes === filters.mes);
    }

    return datosFiltrados;
  };

  const datosFiltrados = getDatosFiltrados();

  const StatCard = ({ icon: Icon, title, value, subtitle, trend, color }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 hover:shadow-xl transition-shadow" style={{ borderLeftColor: color }}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-semibold uppercase tracking-wide">{title}</p>
          <p className="text-4xl font-bold mt-3 mb-2" style={{ color }}>{value}</p>
          <p className="text-gray-500 text-sm">{subtitle}</p>
          {trend && (
            <div className={`mt-2 inline-flex items-center text-xs font-semibold px-2 py-1 rounded ${
              trend > 0 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
            }`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </div>
          )}
        </div>
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-3 rounded-lg">
          <Icon size={32} style={{ color }} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-slate-100">
      {/* Header Premium */}
      <div className="bg-gradient-to-r from-red-900 via-red-800 to-red-900 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-black text-white mb-2">
                🥊 ANÁLISIS DE RIÑAS Y CONFRONTACIONES
              </h1>
              <p className="text-red-200 text-lg font-medium">
                Ciudad de Barranquilla • Enero - Septiembre 2025
              </p>
              <div className="flex gap-4 mt-4 text-sm">
                <span className="bg-red-700/50 text-red-100 px-4 py-2 rounded-full">
                  📅 272 días analizados
                </span>
                <span className="bg-red-700/50 text-red-100 px-4 py-2 rounded-full">
                  📊 4,583 riñas registradas
                </span>
                <span className="bg-red-700/50 text-red-100 px-4 py-2 rounded-full">
                  📍 5 localidades
                </span>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl text-center">
              <p className="text-red-200 text-xs uppercase">Promedio Diario</p>
              <p className="text-white text-3xl font-bold">16.8</p>
              <p className="text-red-300 text-sm">riñas/día</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* FILTROS */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Filter size={24} className="text-gray-600" />
            <h3 className="text-xl font-bold text-gray-800">Filtros Avanzados</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Localidad</label>
              <select 
                value={filters.localidad}
                onChange={(e) => handleFilterChange('localidad', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                {localidadesOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Grupo de Edad</label>
              <select 
                value={filters.edad}
                onChange={(e) => handleFilterChange('edad', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                {edadOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Horario</label>
              <select 
                value={filters.horario}
                onChange={(e) => handleFilterChange('horario', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                {horarioOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mes</label>
              <select 
                value={filters.mes}
                onChange={(e) => handleFilterChange('mes', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                {mesOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Indicador de filtros activos */}
        {Object.values(filters).some(f => f !== 'todas' && f !== 'todos') && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2">
              <Filter size={20} className="text-yellow-600" />
              <span className="font-semibold text-yellow-800">Filtros activos:</span>
              {filters.localidad !== 'todas' && (
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                  📍 {filters.localidad}
                </span>
              )}
              {filters.edad !== 'todas' && (
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                  👥 {filters.edad}
                </span>
              )}
              {filters.horario !== 'todos' && (
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                  ⏰ {filters.horario}
                </span>
              )}
              {filters.mes !== 'todos' && (
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                  📅 {filters.mes}
                </span>
              )}
            </div>
          </div>
        )}

        {/* KPIs principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Swords}
            title="Total Riñas"
            value={datosFiltrados.localidades.reduce((sum, loc) => sum + loc.riñas, 0).toLocaleString()}
            subtitle={`${Object.values(filters).some(f => f !== 'todas' && f !== 'todos') ? 'Datos filtrados' : '9 meses analizados'}`}
            trend={-2.1}
            color="#dc2626"
          />
          <StatCard
            icon={MapPin}
            title="Zona Crítica"
            value={datosFiltrados.localidades[0]?.name || 'Sur Oriente'}
            subtitle={`${datosFiltrados.localidades[0]?.riñas || '1,535'} riñas (${datosFiltrados.localidades[0]?.porcentaje || '33.5'}%)`}
            color="#ea580c"
          />
          <StatCard
            icon={Calendar}
            title="Mes Pico"
            value={datosFiltrados.mensuales.reduce((max, mes) => mes.riñas > max.riñas ? mes : max, datosFiltrados.mensuales[0])?.mes || 'Febrero'}
            subtitle={`${datosFiltrados.mensuales.reduce((max, mes) => mes.riñas > max.riñas ? mes : max, datosFiltrados.mensuales[0])?.riñas || '706'} riñas`}
            trend={2.3}
            color="#7c3aed"
          />
          <StatCard
            icon={Activity}
            title="Día Crítico"
            value={datosFiltrados.diaSemana.reduce((max, dia) => dia.riñas > max.riñas ? dia : max, datosFiltrados.diaSemana[0])?.dia || 'Domingo'}
            subtitle={`${datosFiltrados.diaSemana.reduce((max, dia) => dia.riñas > max.riñas ? dia : max, datosFiltrados.diaSemana[0])?.riñas || '788'} riñas`}
            color="#0284c7"
          />
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-8 overflow-hidden">
          <div className="flex border-b bg-gray-50">
            {[
              { id: 'overview', label: '📊 Resumen', icon: Target },
              { id: 'temporal', label: '📅 Temporal', icon: Calendar },
              { id: 'geografico', label: '🗺️ Geográfico', icon: MapPin },
              { id: 'demografico', label: '👥 Demográfico', icon: Users },
              { id: 'hotspots', label: '🔥 Hotspots', icon: AlertTriangle },
              { id: 'tendencias', label: '📈 Tendencias', icon: TrendingUp }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-4 font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-white border-b-4 border-red-600 text-red-600 -mb-px'
                    : 'text-gray-600 hover:text-red-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-8">
            {/* OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-xl">
                    <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                      <Shield className="text-red-600" size={28} />
                      Distribución por Localidades
                    </h3>
                    <ResponsiveContainer width="100%" height={320}>
                      <PieChart>
                        <Pie
                          data={datosFiltrados.localidades}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ porcentaje }) => `${porcentaje.toFixed(1)}%`}
                          outerRadius={110}
                          dataKey="riñas"
                        >
                          {datosFiltrados.localidades.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => value.toLocaleString()} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-4 space-y-2">
                      {datosFiltrados.localidades.map((loc, i) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: loc.color }}></div>
                            <span className="font-medium">{loc.name}</span>
                          </div>
                          <span className="text-gray-600">{loc.riñas.toLocaleString()} riñas</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl">
                    <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                      <TrendingUp className="text-blue-600" size={28} />
                      Evolución Mensual de Riñas
                    </h3>
                    <ResponsiveContainer width="100%" height={320}>
                      <ComposedChart data={datosFiltrados.mensuales}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="mes" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="riñas" fill="#ef4444" fillOpacity={0.2} stroke="#ef4444" strokeWidth={0} />
                        <Line type="monotone" dataKey="riñas" stroke="#dc2626" strokeWidth={3} dot={{ r: 5 }} />
                        <Line type="monotone" dataKey="proyeccion" stroke="#ef4444" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 5 }} />
                      </ComposedChart>
                    </ResponsiveContainer>
                    <div className="mt-4 bg-white/70 backdrop-blur p-3 rounded-lg">
                      <p className="text-sm text-gray-700">
                        <strong className="text-red-700">📊 Tendencia:</strong> Variabilidad mensual significativa. 
                        Proyección octubre: <strong className="text-red-600">420 riñas</strong>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Alertas críticas */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-6 rounded-xl shadow-lg">
                    <AlertCircle size={40} className="mb-3 opacity-90" />
                    <h4 className="font-bold text-lg mb-2">⚠️ Concentración Geográfica</h4>
                    <p className="text-red-100">3 localidades concentran el 81% de las riñas</p>
                    <p className="text-2xl font-bold mt-3">3,717 riñas</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white p-6 rounded-xl shadow-lg">
                    <TrendingUp size={40} className="mb-3 opacity-90" />
                    <h4 className="font-bold text-lg mb-2">📈 Fluctuación Mensual</h4>
                    <p className="text-amber-100">Febrero tuvo +86% más riñas que mayo</p>
                    <p className="text-2xl font-bold mt-3">+327 riñas</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
                    <Clock size={40} className="mb-3 opacity-90" />
                    <h4 className="font-bold text-lg mb-2">⏰ Horario Crítico</h4>
                    <p className="text-blue-100">48.9% ocurren entre 18:00 y 00:00</p>
                    <p className="text-2xl font-bold mt-3">2,243 riñas</p>
                  </div>
                </div>
              </div>
            )}

            {/* TEMPORAL */}
            {activeTab === 'temporal' && (
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6">📅 Riñas por Día de la Semana</h3>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={datosFiltrados.diaSemana}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="dia" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="riñas" fill="#dc2626" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="grid grid-cols-7 gap-2 mt-6">
                    {datosFiltrados.diaSemana.map((d, i) => (
                      <div key={i} className={`text-center p-3 rounded-lg ${d.riñas > 700 ? 'bg-red-600 text-white' : 'bg-white'}`}>
                        <p className="font-bold text-sm">{d.dia}</p>
                        <p className="text-lg font-bold">{d.riñas.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6">📊 Tasa de Variación Mensual</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={crecimientoMensual}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mes" />
                      <YAxis />
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Bar dataKey="tasa" fill="#10b981" radius={[8, 8, 0, 0]}>
                        {crecimientoMensual.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.tasa > 0 ? '#ef4444' : '#10b981'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-xl shadow-md text-center">
                    <p className="text-gray-600 mb-2">Promedio Diario</p>
                    <p className="text-4xl font-bold text-red-600">16.8</p>
                    <p className="text-sm text-gray-500">riñas/día</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-md text-center">
                    <p className="text-gray-600 mb-2">Promedio Semanal</p>
                    <p className="text-4xl font-bold text-purple-600">118</p>
                    <p className="text-sm text-gray-500">riñas/semana</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-md text-center">
                    <p className="text-gray-600 mb-2">Promedio Mensual</p>
                    <p className="text-4xl font-bold text-orange-600">509</p>
                    <p className="text-sm text-gray-500">riñas/mes</p>
                  </div>
                </div>
              </div>
            )}

            {/* GEOGRÁFICO */}
            {activeTab === 'geografico' && (
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6">🗺️ Distribución por Localidades</h3>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={datosFiltrados.localidades} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={180} />
                      <Tooltip />
                      <Bar dataKey="riñas" radius={[0, 8, 8, 0]}>
                        {datosFiltrados.localidades.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {datosFiltrados.localidades.slice(0, 3).map((loc, i) => (
                    <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden">
                      <div className="h-3" style={{ backgroundColor: loc.color }}></div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-3xl font-bold" style={{ color: loc.color }}>#{i + 1}</span>
                          <MapPin size={32} style={{ color: loc.color }} className="opacity-30" />
                        </div>
                        <h4 className="font-bold text-lg mb-2">{loc.name}</h4>
                        <p className="text-4xl font-bold mb-2" style={{ color: loc.color }}>{loc.riñas.toLocaleString()}</p>
                        <p className="text-gray-600">riñas • {loc.porcentaje}% del total</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* DEMOGRÁFICO */}
            {activeTab === 'demografico' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl">
                    <h3 className="text-2xl font-bold mb-6">👥 Distribución por Edad</h3>
                    <ResponsiveContainer width="100%" height={320}>
                      <PieChart>
                        <Pie
                          data={datosFiltrados.edad}
                          cx="50%"
                          cy="50%"
                          labelLine={true}
                          label={({ grupo, porcentaje }) => `${grupo}: ${porcentaje}%`}
                          outerRadius={100}
                          dataKey="riñas"
                        >
                          {datosFiltrados.edad.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b'][index]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {datosFiltrados.edad.map((edad, i) => (
                        <div key={i} className="bg-white p-3 rounded-lg">
                          <p className="text-sm text-gray-600">{edad.grupo}</p>
                          <p className="text-2xl font-bold" style={{ color: ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b'][i] }}>
                            {edad.riñas.toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-xl">
                    <h3 className="text-2xl font-bold mb-6">⏰ Distribución por Horario</h3>
                    <ResponsiveContainer width="100%" height={320}>
                      <BarChart data={datosFiltrados.horario}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hora" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="riñas" fill="#06b6d4" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                    <div className="mt-4 space-y-3">
                      {datosFiltrados.horario.map((hora, i) => (
                        <div key={i} className="bg-white p-4 rounded-lg flex justify-between items-center">
                          <span className="font-semibold">{hora.hora}</span>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-cyan-600">{hora.riñas.toLocaleString()}</p>
                            <p className="text-sm text-gray-500">{hora.porcentaje}%</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* HOTSPOTS */}
            {activeTab === 'hotspots' && (
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <AlertTriangle className="text-red-600" size={32} />
                    Top 5 Combinaciones Críticas
                  </h3>
                  <div className="space-y-4">
                    {datosFiltrados.hotspots.map((hot, i) => (
                      <div key={i} className="bg-white rounded-lg p-5 shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl ${
                              i === 0 ? 'bg-red-600' : i === 1 ? 'bg-orange-500' : 'bg-amber-500'
                            }`}>
                              {i + 1}
                            </div>
                            <div>
                              <p className="font-bold text-lg">{hot.zona}</p>
                              <p className="text-gray-600 text-sm">Patrón de alto riesgo</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-3xl font-bold text-red-600">{hot.riñas.toLocaleString()}</p>
                            <p className="text-sm text-gray-500">riñas</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h4 className="font-bold text-lg mb-4">🎯 Patrón Principal</h4>
                    <p className="text-gray-700 mb-3">Las zonas críticas comparten patrones:</p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                        <span>93% involucran adultos 30-59 años</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                        <span>48.9% ocurren en horario nocturno</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                        <span>Domingos concentran +20% de casos</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h4 className="font-bold text-lg mb-4">💡 Recomendaciones</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="p-3 bg-red-50 rounded-lg">
                        <strong className="text-red-700">Reforzar patrullaje:</strong> Sur Oriente noches y domingos
                      </li>
                      <li className="p-3 bg-green-50 rounded-lg">
                        <strong className="text-green-700">Programas preventivos:</strong> Adultos 30-59 años
                      </li>
                      <li className="p-3 bg-purple-50 rounded-lg">
                        <strong className="text-purple-700">Intervención social:</strong> Zonas sur fines de semana
                      </li>
                      <li className="p-3 bg-orange-50 rounded-lg">
                        <strong className="text-orange-700">Monitoreo:</strong> Espacios públicos nocturnos
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* TENDENCIAS */}
            {activeTab === 'tendencias' && (
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6">📈 Proyección y Tendencias</h3>
                  <ResponsiveContainer width="100%" height={400}>
                    <ComposedChart data={datosFiltrados.mensuales}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mes" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="riñas" fill="#ef4444" fillOpacity={0.3} />
                      <Line type="monotone" dataKey="riñas" stroke="#dc2626" strokeWidth={3} dot={{ r: 6 }} />
                      <Line type="monotone" dataKey="proyeccion" stroke="#ef4444" strokeWidth={3} strokeDasharray="8 4" dot={{ r: 6, fill: '#ef4444' }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow">
                      <p className="text-sm text-gray-600 mb-1">Tendencia General</p>
                      <p className="text-2xl font-bold text-red-600">-2.1%</p>
                      <p className="text-xs text-gray-500">reducción mensual</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                      <p className="text-sm text-gray-600 mb-1">Pico Máximo</p>
                      <p className="text-2xl font-bold text-red-600">706</p>
                      <p className="text-xs text-gray-500">riñas en Febrero</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                      <p className="text-sm text-gray-600 mb-1">Proyección Oct</p>
                      <p className="text-2xl font-bold text-orange-600">420</p>
                      <p className="text-xs text-gray-500">riñas estimadas</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h4 className="text-xl font-bold mb-4">🔍 Análisis de Variabilidad</h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-red-50 rounded-lg">
                        <p className="font-semibold text-red-800 mb-2">Mayor Incremento</p>
                        <p className="text-3xl font-bold text-red-600">+28.8%</p>
                        <p className="text-sm text-gray-600">Julio → Agosto</p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg">
                        <p className="font-semibold text-green-800 mb-2">Mayor Descenso</p>
                        <p className="text-3xl font-bold text-green-600">-33.3%</p>
                        <p className="text-sm text-gray-600">Marzo → Abril</p>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="font-semibold text-blue-800 mb-2">Desviación Estándar</p>
                        <p className="text-3xl font-bold text-blue-600">±18.5%</p>
                        <p className="text-sm text-gray-600">Alta variabilidad mensual</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h4 className="text-xl font-bold mb-4">🎯 Escenarios 2025</h4>
                    <div className="space-y-3">
                      <div className="p-4 border-l-4 border-green-500 bg-green-50 rounded">
                        <p className="font-semibold text-green-800">Optimista (-15%)</p>
                        <p className="text-2xl font-bold text-green-600">5,200</p>
                        <p className="text-sm text-gray-600">riñas proyectadas año completo</p>
                      </div>
                      <div className="p-4 border-l-4 border-yellow-500 bg-yellow-50 rounded">
                        <p className="font-semibold text-yellow-800">Estable (actual)</p>
                        <p className="text-2xl font-bold text-yellow-600">6,100</p>
                        <p className="text-sm text-gray-600">riñas proyectadas año completo</p>
                      </div>
                      <div className="p-4 border-l-4 border-red-500 bg-red-50 rounded">
                        <p className="font-semibold text-red-800">Pesimista (+10%)</p>
                        <p className="text-2xl font-bold text-red-600">6,700</p>
                        <p className="text-sm text-gray-600">riñas proyectadas año completo</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardBarranquillaRinas;