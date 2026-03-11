import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, Circle, Star, Settings, ChevronLeft, ChevronRight, 
  Calendar as CalendarIcon, User, Bell, Moon, Download, RefreshCw, 
  LogOut, Plus, MoreVertical, Check, X, CalendarDays, LayoutTemplate,
  FileText, Dumbbell, Pencil, Folder, BarChart2, HelpCircle
} from 'lucide-react';

// --- MOCK DATA ---
const getTodayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const initialTasks = [
  { id: '1', title: 'Comprar mantimentos', date: getTodayStr(), time: '18:00', dateTime: 'Hoje, 18:00', completed: false, starred: false, priority: 'High' },
  { id: '2', title: 'Reunião de equipe', date: '2023-10-24', time: '10:00', dateTime: 'Amanhã, 10:00', completed: false, starred: false, priority: 'Medium' },
  { id: '3', title: 'Finalizar projeto UI', date: '2023-10-27', time: '23:59', dateTime: 'Sexta, 23:59', completed: false, starred: true, priority: 'High' },
  { id: '4', title: 'Ligar para o banco', date: '2023-10-25', time: '14:30', dateTime: '25 Out, 14:30', completed: false, starred: false, priority: 'Medium' },
  { id: '5', title: 'Pagar internet', date: '2023-10-23', time: '', dateTime: 'Concluída ontem', completed: true, starred: false, priority: 'Low' },
];

const mockCalendarTasks = [
  { id: 'c1', title: 'Reunião de Alinhamento', time: '09:00 - 10:00', icon: CalendarDays, color: 'bg-green-500' },
  { id: 'c2', title: 'Review de Design System', time: '11:30 - 13:00', icon: LayoutTemplate, color: 'bg-yellow-500' },
  { id: 'c3', title: 'Finalizar Relatório Q3', time: '14:00 - 16:30', icon: FileText, color: 'bg-red-500' },
  { id: 'c4', title: 'Treino de Musculação', time: '18:00 - 19:30', icon: Dumbbell, color: 'bg-blue-500' },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('home'); // home, calendar, profile, settings, new_task
  const [tasks, setTasks] = useState(initialTasks);
  const [toastMessage, setToastMessage] = useState(null);
  
  // Estado para o Perfil (Corrigido para incluir os valores base do histórico)
  const [userProfile, setUserProfile] = useState({
    name: 'Ana Silva',
    email: 'ana.silva@email.com',
    avatarSeed: 'Ana',
    historyCompleted: 131,
    historyPending: 4
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const toggleStar = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, starred: !t.starred } : t));
  };

  // --- TELAS ---

  const HomeScreen = () => {
    const [filter, setFilter] = useState('Todas');
    
    const filteredTasks = tasks.filter(t => {
      if (filter === 'Todas') return true;
      if (filter === 'Pendentes') return !t.completed;
      if (filter === 'Concluídas') return t.completed;
      return true;
    });

    return (
      <div className="flex flex-col h-full bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="flex justify-between items-center p-6 pb-2">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Minhas Tarefas</h1>
          <button onClick={() => setCurrentScreen('settings')} className="text-gray-600 dark:text-gray-300">
            <Settings size={24} />
          </button>
        </div>

        <div className="flex px-6 py-4 gap-3 overflow-x-auto no-scrollbar">
          {['Todas', 'Pendentes', 'Concluídas'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filter === f 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-transparent dark:border-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-24">
          {filteredTasks.map(task => (
            <div key={task.id} className="flex items-center p-4 mb-3 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
              <button onClick={() => toggleTask(task.id)} className="mr-4 text-blue-500">
                {task.completed ? <CheckCircle2 size={26} fill="currentColor" className="text-white dark:text-gray-800" /> : <Circle size={26} className="text-gray-300 dark:text-gray-600" />}
              </button>
              
              <div className="flex-1">
                <h3 className={`text-base font-semibold ${task.completed ? 'text-gray-400 line-through dark:text-gray-500' : 'text-gray-900 dark:text-white'}`}>
                  {task.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{task.dateTime}</p>
              </div>

              <div className={`w-2 h-2 rounded-full mx-3 flex-shrink-0 ${
                task.priority === 'High' ? 'bg-red-500' : task.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
              }`} />

              <button onClick={() => toggleStar(task.id)} className="ml-1">
                {task.starred 
                  ? <Star size={20} fill="currentColor" className="text-blue-600" /> 
                  : <Star size={20} className="text-gray-300 dark:text-gray-600" />}
              </button>
            </div>
          ))}
        </div>

        <button 
          onClick={() => setCurrentScreen('new_task')}
          className="absolute bottom-24 right-6 w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700 transition-colors"
        >
          <Plus size={30} />
        </button>
      </div>
    );
  };

  const CalendarScreen = () => {
    const weekDays = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
    const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    
    // Estados do Calendário
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(getTodayStr());

    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    // Navegação de Meses
    const handlePrevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    const handleNextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));

    // Lógica para construir o grid do calendário dinâmico
    const buildCalendar = () => {
      const firstDay = new Date(currentYear, currentMonth, 1).getDay();
      const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
      const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

      const grid = [];
      let currentWeek = [];

      // Preenche os dias finais do mês anterior
      for (let i = 0; i < firstDay; i++) {
        const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
        const dayNum = daysInPrevMonth - firstDay + i + 1;
        currentWeek.push({
          day: dayNum,
          isCurrentMonth: false,
          dateStr: `${prevYear}-${String(prevMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`
        });
      }

      // Preenche os dias do mês atual
      for (let i = 1; i <= daysInMonth; i++) {
        currentWeek.push({
          day: i,
          isCurrentMonth: true,
          dateStr: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`
        });
        if (currentWeek.length === 7) {
          grid.push(currentWeek);
          currentWeek = [];
        }
      }

      // Preenche os dias iniciais do próximo mês
      let nextMonthDay = 1;
      while (currentWeek.length > 0 && currentWeek.length < 7) {
        const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
        const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;
        currentWeek.push({
          day: nextMonthDay,
          isCurrentMonth: false,
          dateStr: `${nextYear}-${String(nextMonth + 1).padStart(2, '0')}-${String(nextMonthDay).padStart(2, '0')}`
        });
        nextMonthDay++;
      }
      if (currentWeek.length > 0) grid.push(currentWeek);

      return grid;
    };

    const calendarGrid = buildCalendar();

    // Formatar o título da lista dependendo do dia selecionado
    const getSelectedDateDisplay = () => {
      if (selectedDate === getTodayStr()) return 'Tarefas de Hoje';
      const [, m, d] = selectedDate.split('-');
      const shortMonth = monthNames[parseInt(m, 10) - 1].substring(0, 3);
      return `Tarefas de ${d} ${shortMonth}`;
    };

    return (
      <div className="flex flex-col h-full bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-800">
          <button onClick={() => setCurrentScreen('home')} className="text-gray-900 dark:text-white"><ChevronLeft size={24} /></button>
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">Calendário de Tarefas</h1>
          <button className="text-gray-900 dark:text-white"><MoreVertical size={24} /></button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Controle do Mês/Ano */}
          <div className="flex justify-between items-center px-8 py-6">
            <button onClick={handlePrevMonth} className="text-gray-400 hover:text-blue-600 transition-colors"><ChevronLeft size={20} /></button>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">{`${monthNames[currentMonth]} ${currentYear}`}</h2>
            <button onClick={handleNextMonth} className="text-gray-400 hover:text-blue-600 transition-colors"><ChevronRight size={20} /></button>
          </div>

          <div className="px-4">
            <div className="flex justify-between mb-4 px-2 text-xs font-bold text-gray-400">
              {weekDays.map(d => <span key={d} className="w-8 text-center">{d}</span>)}
            </div>
            
            <div className="space-y-4 mb-6">
              {calendarGrid.map((week, i) => (
                <div key={i} className="flex justify-between px-2">
                  {week.map((cell, j) => {
                    const isSelected = cell.dateStr === selectedDate;
                    const isPrevMonth = !cell.isCurrentMonth;
                    // Verifica se há alguma tarefa na lista principal que caia neste dia
                    const hasTask = tasks.some(t => t.date === cell.dateStr);

                    return (
                      <div key={j} className="relative flex justify-center items-center w-8 h-8">
                        <button 
                          onClick={() => setSelectedDate(cell.dateStr)}
                          className={`w-8 h-8 flex items-center justify-center rounded-full text-sm transition-colors
                          ${isSelected ? 'bg-blue-600 text-white font-bold' : 
                            isPrevMonth ? 'text-gray-300 dark:text-gray-600' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                        >
                          {cell.day}
                        </button>
                        {/* Pontinho azul para indicar dia com tarefa */}
                        {hasTask && !isSelected && <div className="absolute -bottom-1 w-1 h-1 bg-blue-600 rounded-full" />}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800/50 min-h-full px-6 py-6 pb-24 border-t border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{getSelectedDateDisplay()}</h3>
              <button className="text-blue-600 text-sm font-medium">Ver todas</button>
            </div>

            {/* Renderiza APENAS tarefas reais marcadas para o dia selecionado */}
            {tasks.filter(t => t.date === selectedDate).length === 0 ? (
              <p className="text-center text-gray-500 py-4 font-medium">Nenhuma tarefa para este dia.</p>
            ) : (
              tasks.filter(t => t.date === selectedDate).map(task => {
                const priorityColor = task.priority === 'High' ? 'bg-red-500' : task.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500';
                return (
                  <div key={task.id} className="flex items-center p-3 mb-3 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                    <button onClick={() => toggleTask(task.id)} className="w-12 h-12 bg-blue-50 dark:bg-gray-700 rounded-xl flex items-center justify-center text-blue-600 mr-4 transition-colors">
                      {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                    </button>
                    <div className="flex-1">
                      <h4 className={`text-[15px] font-semibold transition-colors ${task.completed ? 'text-gray-400 line-through dark:text-gray-500' : 'text-gray-900 dark:text-white'}`}>{task.title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{task.time || 'Sem horário'}</p>
                    </div>
                    <div className={`w-2 h-2 rounded-full mx-4 flex-shrink-0 ${priorityColor}`} />
                    <ChevronRight size={20} className="text-gray-300 dark:text-gray-500" />
                  </div>
                )
              })
            )}
          </div>
        </div>

        <button 
          onClick={() => setCurrentScreen('new_task')}
          className="absolute bottom-24 right-6 w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-600/30"
        >
          <Plus size={30} />
        </button>
      </div>
    );
  };

  const SettingsScreen = () => {
    const [notif, setNotif] = useState(true);

    const Toggle = ({ active, onChange }) => (
      <div 
        onClick={onChange}
        className={`w-12 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors ${active ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'}`}
      >
        <div className={`bg-white w-5 h-5 rounded-full shadow-sm transform transition-transform ${active ? 'translate-x-5' : ''}`} />
      </div>
    );

    return (
      <div className="flex flex-col h-full bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-800">
          <button onClick={() => setCurrentScreen('home')} className="text-gray-900 dark:text-white"><ChevronLeft size={24} /></button>
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">Configurações</h1>
          <div className="w-6" />
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="mb-8">
            <h2 className="text-xs font-bold text-gray-500 tracking-wider mb-4">GERAL</h2>
            
            <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center flex-1">
                <div className="w-10 h-10 bg-blue-50 dark:bg-gray-800 rounded-lg flex items-center justify-center text-blue-600 mr-4">
                  <Bell size={20} />
                </div>
                <div>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">Notificações de Prazos</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Receba avisos antes das tarefas vencerem</p>
                </div>
              </div>
              <Toggle active={notif} onChange={() => setNotif(!notif)} />
            </div>

            <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${darkMode ? 'bg-yellow-500/10 text-yellow-500' : 'bg-gray-50 text-gray-500'}`}>
                  <Moon size={20} />
                </div>
                <p className="text-base font-semibold text-gray-900 dark:text-white">Modo Escuro</p>
              </div>
              <Toggle active={darkMode} onChange={() => setDarkMode(!darkMode)} />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xs font-bold text-gray-500 tracking-wider mb-4">DADOS</h2>
            
            <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center flex-1">
                <div className="w-10 h-10 bg-blue-50 dark:bg-gray-800 rounded-lg flex items-center justify-center text-blue-600 mr-4">
                  <Download size={20} />
                </div>
                <div>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">Exportar Tarefas</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Baixe suas tarefas em CSV ou PDF</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => showToast('Baixando CSV...')} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded text-xs font-bold text-gray-700 dark:text-gray-300">CSV</button>
                <button onClick={() => showToast('Baixando PDF...')} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded text-xs font-bold text-gray-700 dark:text-gray-300">PDF</button>
              </div>
            </div>

            <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-300 mr-4">
                  <RefreshCw size={20} />
                </div>
                <p className="text-base font-semibold text-gray-900 dark:text-white">Sincronização em Nuvem</p>
              </div>
              <span className="px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-bold rounded-md">Ativo</span>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold text-gray-500 tracking-wider mb-4">SOBRE</h2>
            <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800">
              <p className="text-base font-semibold text-gray-900 dark:text-white">Versão do Aplicativo</p>
              <span className="text-sm text-gray-400">2.4.0</span>
            </div>
            <div className="flex items-center justify-between py-4">
              <p className="text-base font-semibold text-red-500">Sair da Conta</p>
              <button onClick={() => showToast('Desconectando...')}>
                <LogOut size={20} className="text-red-500" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const NewTaskScreen = () => {
    // Estados Dinâmicos do Formulário
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [dueTime, setDueTime] = useState('');
    const [priority, setPriority] = useState('Medium'); // 'Low', 'Medium', 'High'
    const [tags, setTags] = useState(['#trabalho', '#urgente']);
    const [tagInput, setTagInput] = useState('');

    // Adicionar Tag
    const handleAddTag = () => {
      const trimmedInput = tagInput.trim();
      if (trimmedInput) {
        // Garante que tenha o # na frente
        const newTag = trimmedInput.startsWith('#') ? trimmedInput : `#${trimmedInput}`;
        if (!tags.includes(newTag)) {
          setTags([...tags, newTag]);
        }
        setTagInput('');
      }
    };

    // Remover Tag
    const handleRemoveTag = (tagToRemove) => {
      setTags(tags.filter(t => t !== tagToRemove));
    };

    // Salvar Nova Tarefa Real
    const handleSaveTask = () => {
      if (!title.trim()) {
        showToast('Por favor, informe um título para a tarefa.');
        return;
      }

      // Formatador simples para a data de entrega
      let formattedDate = 'Sem prazo definido';
      let taskDate = '';
      if (dueDate) {
        taskDate = dueDate; // 'YYYY-MM-DD'
        const todayStr = getTodayStr();
        if (dueDate === todayStr) {
          formattedDate = 'Hoje';
        } else {
          const dateObj = new Date(dueDate + 'T12:00:00'); // T12:00:00 previne furos de fuso horário
          formattedDate = dateObj.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '');
        }
        if (dueTime) {
          formattedDate += `, ${dueTime}`;
        }
      }

      const newTask = {
        id: Date.now().toString(),
        title: title.trim(),
        date: taskDate,
        time: dueTime,
        dateTime: formattedDate,
        completed: false,
        starred: false,
        priority: priority
      };

      // Adiciona no topo da lista
      setTasks([newTask, ...tasks]);
      showToast('Tarefa salva com sucesso!');
      setCurrentScreen('home'); // Volta para a tela principal
    };

    return (
      <div className="flex flex-col h-full bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-800">
          <button onClick={() => setCurrentScreen('home')} className="text-gray-900 dark:text-white"><ChevronLeft size={24} /></button>
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">Nova Tarefa</h1>
          <button className="text-gray-900 dark:text-white"><MoreVertical size={24} /></button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase">Título</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Finalizar relatório mensal"
              className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase">Descrição</label>
            <textarea 
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Adicione detalhes sobre esta tarefa..."
              className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase">Data e Horário de Entrega</label>
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input 
                  type="date" 
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 min-h-[50px]"
                  style={{ WebkitAppearance: 'none' }}
                />
              </div>
              <div className="flex-1 relative">
                <input 
                  type="time" 
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                  className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 min-h-[50px]"
                  style={{ WebkitAppearance: 'none' }}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase">Prioridade</label>
            <div className="flex gap-3 bg-gray-50 dark:bg-gray-800 p-1.5 rounded-xl border border-gray-100 dark:border-gray-700">
              {/* Botão Baixa */}
              <button 
                onClick={() => setPriority('Low')}
                className={`flex-1 py-2 flex items-center justify-center gap-2 text-sm transition-all ${priority === 'Low' ? 'font-semibold text-blue-600 bg-white dark:bg-gray-700 shadow-sm rounded-lg border border-gray-100 dark:border-gray-600' : 'text-gray-600 dark:text-gray-300'}`}
              >
                <div className="w-2 h-2 rounded-full bg-green-500" /> Baixa
              </button>
              
              {/* Botão Média */}
              <button 
                onClick={() => setPriority('Medium')}
                className={`flex-1 py-2 flex items-center justify-center gap-2 text-sm transition-all ${priority === 'Medium' ? 'font-semibold text-blue-600 bg-white dark:bg-gray-700 shadow-sm rounded-lg border border-gray-100 dark:border-gray-600' : 'text-gray-600 dark:text-gray-300'}`}
              >
                <div className="w-2 h-2 rounded-full bg-yellow-500" /> Média
              </button>
              
              {/* Botão Alta */}
              <button 
                onClick={() => setPriority('High')}
                className={`flex-1 py-2 flex items-center justify-center gap-2 text-sm transition-all ${priority === 'High' ? 'font-semibold text-blue-600 bg-white dark:bg-gray-700 shadow-sm rounded-lg border border-gray-100 dark:border-gray-600' : 'text-gray-600 dark:text-gray-300'}`}
              >
                <div className="w-2 h-2 rounded-full bg-red-500" /> Alta
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase">Tags</label>
            <div className="flex gap-2 mb-3">
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleAddTag(); }}
                  placeholder="Adicionar tag... (aperte Enter ou o botão +)"
                  className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-xl pl-4 pr-12 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
                <button 
                  onClick={handleAddTag}
                  className="absolute right-2 top-2 w-8 h-8 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center hover:bg-blue-100 transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {tags.map(tag => (
                <div key={tag} className="flex items-center gap-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1.5 rounded-full text-sm animate-in fade-in zoom-in duration-200">
                  {tag}
                  <button onClick={() => handleRemoveTag(tag)} className="hover:text-red-500 transition-colors">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 pb-10">
          <button 
            onClick={handleSaveTask}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md"
          >
            <Check size={20} /> Salvar Tarefa
          </button>
        </div>
      </div>
    );
  };

  const ProfileScreen = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(userProfile.name);
    const [editEmail, setEditEmail] = useState(userProfile.email);

    // Lógica de estatísticas em TEMPO REAL conectada com as tarefas
    const appCompleted = tasks.filter(t => t.completed).length;
    const appPending = tasks.filter(t => !t.completed).length;
    
    // Soma as tarefas atuais do app com o histórico base do usuário (usando fallback de segurança || 0)
    const displayCompleted = (userProfile.historyCompleted || 0) + appCompleted;
    const displayPending = (userProfile.historyPending || 0) + appPending;
    const totalTasks = displayCompleted + displayPending;
    const displayProductivity = totalTasks === 0 ? 0 : Math.round((displayCompleted / totalTasks) * 100);

    const handleSaveProfile = () => {
      setUserProfile({ ...userProfile, name: editName, email: editEmail });
      setIsEditing(false);
      showToast('Perfil atualizado com sucesso!');
    };

    const handleChangeAvatar = () => {
      const options = ['Ana', 'Maria', 'Felix', 'Sarah', 'Leo'];
      const currentIdx = options.indexOf(userProfile.avatarSeed);
      const nextIdx = (currentIdx + 1) % options.length;
      setUserProfile({ ...userProfile, avatarSeed: options[nextIdx] });
      showToast('Nova foto de perfil carregada!');
    };

    return (
      <div className="flex flex-col h-full bg-white dark:bg-gray-900 transition-colors duration-300">
        {/* Header */}
        <div className="flex justify-between items-center p-6 pb-2 border-b border-transparent dark:border-gray-800">
          <button onClick={() => setCurrentScreen('home')} className="text-gray-900 dark:text-white">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">Meu Perfil</h1>
          <button onClick={() => setCurrentScreen('settings')} className="text-gray-900 dark:text-white">
            <Settings size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-24">
          
          {/* Avatar Area */}
          <div className="flex justify-center mt-6 mb-4">
            <div className="relative">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userProfile.avatarSeed}&backgroundColor=ffdfbf`} 
                alt="Profile" 
                className="w-28 h-28 rounded-full border-4 border-white dark:border-gray-800 shadow-sm object-cover bg-orange-100" 
              />
              <button 
                onClick={handleChangeAvatar} 
                className="absolute bottom-0 right-0 bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md border-2 border-white dark:border-gray-800 hover:bg-blue-700 transition-colors"
              >
                <Pencil size={14} />
              </button>
            </div>
          </div>

          {/* User Info / Edit Mode */}
          {isEditing ? (
            <div className="flex flex-col items-center gap-2 mb-8 animate-in fade-in zoom-in duration-200">
               <input 
                 value={editName} 
                 onChange={e => setEditName(e.target.value)} 
                 className="text-2xl font-bold text-center border-b border-blue-500 bg-transparent text-gray-900 dark:text-white focus:outline-none" 
                 autoFocus 
               />
               <input 
                 value={editEmail} 
                 onChange={e => setEditEmail(e.target.value)} 
                 className="text-sm text-center border-b border-blue-500 bg-transparent text-gray-500 focus:outline-none" 
               />
               <button onClick={handleSaveProfile} className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-sm font-bold shadow-sm transition-colors">
                 Salvar Alterações
               </button>
            </div>
          ) : (
            <div className="flex flex-col items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{userProfile.name}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{userProfile.email}</p>
            </div>
          )}

          {/* Stats Cards */}
          <div className="flex justify-between gap-3 mb-8">
            <div className="flex-1 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl py-4 flex flex-col items-center shadow-sm">
               <span className="text-3xl font-bold text-blue-600">{displayCompleted}</span>
               <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mt-1">Concluídas</span>
            </div>
            <div className="flex-1 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl py-4 flex flex-col items-center shadow-sm">
               <span className="text-3xl font-bold text-gray-900 dark:text-white">{displayPending}</span>
               <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mt-1">Pendentes</span>
            </div>
            <div className="flex-1 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl py-4 flex flex-col items-center shadow-sm">
               <span className="text-3xl font-bold text-blue-600">{displayProductivity}%</span>
               <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mt-1">Produtividade</span>
            </div>
          </div>

          {/* Settings Menu List */}
          <div className="mb-6">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 px-2">Configurações</h3>
            
            <div className="space-y-1">
              {/* Editar Perfil */}
              <button onClick={() => setIsEditing(true)} className="w-full flex items-center justify-between py-3 px-2 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                 <div className="flex items-center">
                   <div className="w-12 h-12 bg-blue-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center text-blue-600 mr-4">
                     <User size={22} />
                   </div>
                   <div className="text-left">
                     <h4 className="text-[15px] font-semibold text-gray-900 dark:text-white">Editar Perfil</h4>
                     <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-0.5">Alterar nome, foto e senha</p>
                   </div>
                 </div>
                 <ChevronRight size={20} className="text-gray-300 dark:text-gray-600" />
              </button>

              {/* Meus Projetos */}
              <button onClick={() => showToast('Abrindo pastas de projetos...')} className="w-full flex items-center justify-between py-3 px-2 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                 <div className="flex items-center">
                   <div className="w-12 h-12 bg-blue-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center text-blue-600 mr-4">
                     <Folder size={22} />
                   </div>
                   <div className="text-left">
                     <h4 className="text-[15px] font-semibold text-gray-900 dark:text-white">Meus Projetos</h4>
                     <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-0.5">Gerenciar pastas e equipes</p>
                   </div>
                 </div>
                 <ChevronRight size={20} className="text-gray-300 dark:text-gray-600" />
              </button>

              {/* Estatísticas */}
              <button onClick={() => showToast('Carregando gráficos de desempenho...')} className="w-full flex items-center justify-between py-3 px-2 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                 <div className="flex items-center">
                   <div className="w-12 h-12 bg-blue-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center text-blue-600 mr-4">
                     <BarChart2 size={22} />
                   </div>
                   <div className="text-left">
                     <h4 className="text-[15px] font-semibold text-gray-900 dark:text-white">Estatísticas Detalhadas</h4>
                     <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-0.5">Análise de desempenho mensal</p>
                   </div>
                 </div>
                 <ChevronRight size={20} className="text-gray-300 dark:text-gray-600" />
              </button>

              {/* Ajuda */}
              <button onClick={() => showToast('Abrindo FAQ...')} className="w-full flex items-center justify-between py-3 px-2 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                 <div className="flex items-center">
                   <div className="w-12 h-12 bg-blue-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center text-blue-600 mr-4">
                     <HelpCircle size={22} />
                   </div>
                   <div className="text-left">
                     <h4 className="text-[15px] font-semibold text-gray-900 dark:text-white">Central de Ajuda</h4>
                     <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-0.5">Dúvidas frequentes e suporte</p>
                   </div>
                 </div>
                 <ChevronRight size={20} className="text-gray-300 dark:text-gray-600" />
              </button>
            </div>
          </div>

          {/* Sair da Conta */}
          <button 
            onClick={() => showToast('Desconectando dispositivo...')} 
            className="w-full flex items-center py-4 px-2 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-2xl transition-colors mt-2"
          >
            <div className="w-12 h-12 bg-red-50 dark:bg-red-900/20 rounded-2xl flex items-center justify-center text-red-500 mr-4">
              <LogOut size={22} className="ml-1" />
            </div>
            <span className="text-[15px] font-semibold text-red-500">Sair da Conta</span>
          </button>

        </div>
      </div>
    );
  };

  return (
    <div className={`flex justify-center items-center min-h-screen bg-neutral-200 dark:bg-neutral-950 ${darkMode ? 'dark' : ''}`}>
      {/* Container simulando um celular */}
      <div className="w-full max-w-[400px] h-[100dvh] max-h-[850px] bg-white dark:bg-gray-900 relative overflow-hidden shadow-2xl sm:rounded-[2.5rem] sm:border-[8px] border-gray-800">
        
        {/* Area de conteúdo */}
        <div className="h-full relative flex flex-col">
          {currentScreen === 'home' && <HomeScreen />}
          {currentScreen === 'calendar' && <CalendarScreen />}
          {currentScreen === 'settings' && <SettingsScreen />}
          {currentScreen === 'new_task' && <NewTaskScreen />}
          {currentScreen === 'profile' && <ProfileScreen />}

          {/* Navegação Inferior (Apenas em telas principais) */}
          {['home', 'calendar', 'profile'].includes(currentScreen) && (
            <div className="absolute bottom-0 w-full bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex justify-around items-center pt-3 pb-6 px-2">
              <button 
                onClick={() => setCurrentScreen('home')}
                className={`flex flex-col items-center gap-1 w-20 ${currentScreen === 'home' ? 'text-blue-600' : 'text-gray-400'}`}
              >
                <CheckCircle2 size={24} />
                <span className="text-[10px] font-semibold">Tarefas</span>
              </button>
              <button 
                onClick={() => setCurrentScreen('calendar')}
                className={`flex flex-col items-center gap-1 w-20 ${currentScreen === 'calendar' ? 'text-blue-600' : 'text-gray-400'}`}
              >
                <CalendarIcon size={24} />
                <span className="text-[10px] font-semibold">Calendário</span>
              </button>
              <button 
                onClick={() => setCurrentScreen('profile')}
                className={`flex flex-col items-center gap-1 w-20 ${currentScreen === 'profile' ? 'text-blue-600' : 'text-gray-400'}`}
              >
                <User size={24} />
                <span className="text-[10px] font-semibold">Perfil</span>
              </button>
            </div>
          )}

          {/* Toast Notification para simulação de botões */}
          {toastMessage && (
            <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-lg text-sm font-medium z-50 animate-bounce">
              {toastMessage}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}