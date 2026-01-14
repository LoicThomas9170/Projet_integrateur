import { useDrag, useDrop } from 'react-dnd';
import { Bike, Wrench, AlertCircle, Coffee } from 'lucide-react';

interface ScheduleBlock {
  id: string;
  monteur: string;
  startHour: number;
  duration: number;
  type: 'montage' | 'reparation' | 'pause' | 'urgent';
  color: string;
  gradient: string;
  commande?: string;
  modele?: string;
  icon?: any;
  date: string; // Format: YYYY-MM-DD
}

interface WeekViewProps {
  selectedDate: Date;
  scheduleBlocks: ScheduleBlock[];
  onSelectItem: (item: any, blockId: string) => void;
  moveScheduleBlock: (blockId: string, newMonteur: string, newStartHour: number) => void;
  addScheduleBlock: (monteur: string, hour: number, veloData: any, targetDate?: Date) => void;
}

const DND_ITEM_TYPE = 'VELO';
const DND_BLOCK_TYPE = 'SCHEDULE_BLOCK';

export function WeekView({ 
  selectedDate, 
  scheduleBlocks, 
  onSelectItem,
  moveScheduleBlock,
  addScheduleBlock 
}: WeekViewProps) {
  const monteurs = [
    { name: 'MARC', avatar: '👷', color: 'from-blue-500 to-cyan-500' },
    { name: 'SARAH', avatar: '👷', color: 'from-purple-500 to-pink-500' },
    { name: 'LUC', avatar: '👷', color: 'from-orange-500 to-red-500' },
  ];

  // Générer les 5 jours de la semaine (lundi à vendredi, pas de weekend)
  const getWeekDays = (date: Date) => {
    const days = [];
    const currentDay = date.getDay(); // 0 = dimanche, 1 = lundi, etc.
    const monday = new Date(date);
    
    // Aller au lundi de cette semaine
    const diff = currentDay === 0 ? -6 : 1 - currentDay;
    monday.setDate(date.getDate() + diff);
    
    // Ne générer que 5 jours (lundi à vendredi)
    for (let i = 0; i < 5; i++) {
      const day = new Date(monday);
      day.setDate(monday.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const weekDays = getWeekDays(selectedDate);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'urgent': return AlertCircle;
      case 'reparation': return Wrench;
      case 'pause': return Coffee;
      default: return Bike;
    }
  };

  const formatDay = (date: Date) => {
    const days = ['DIM', 'LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM'];
    return days[date.getDay()];
  };

  // Filtrer les blocs pour un jour spécifique
  const getBlocksForDay = (date: Date) => {
    // Formater la date sans conversion UTC pour éviter les décalages
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    
    return scheduleBlocks.filter(block => block.date === dateStr);
  };

  function DraggableBlockMini({ block }: { block: ScheduleBlock }) {
    const canDragToCommands = block.type !== 'pause';
    
    const [{ isDragging }, drag] = useDrag(() => ({
      type: DND_BLOCK_TYPE,
      item: { blockId: block.id, type: 'block', canDragToCommands },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }), [block.id, canDragToCommands]);

    const TypeIcon = getTypeIcon(block.type);

    return (
      <div
        ref={drag}
        className={`rounded-lg p-2 h-full cursor-pointer shadow-sm hover:shadow-md transition-all ${
          isDragging ? 'opacity-50' : 'opacity-100'
        }`}
        style={{
          backgroundColor: block.color,
        }}
        onClick={() => onSelectItem({
          commande: block.commande || 'N/A',
          modele: block.modele || 'N/A',
          heures: `${block.duration}h (${block.startHour}:00-${block.startHour + block.duration}:00)`,
          type: block.type,
          monteur: block.monteur,
          color: block.color, // Passer la couleur du bloc
        }, block.id)}
      >
        <div className="flex items-center gap-1 text-white">
          <TypeIcon className="w-3 h-3" />
          <span className="text-xs font-bold truncate">{block.commande || 'Pause'}</span>
        </div>
        <div className="text-[10px] text-white/80">{block.startHour}h-{block.startHour + block.duration}h</div>
      </div>
    );
  }

  function DayColumn({ day, monteur }: { day: Date; monteur: any }) {
    const blocksForDay = getBlocksForDay(day).filter(b => b.monteur === monteur.name);
    const hours = Array.from({ length: 12 }, (_, i) => i + 7); // 7:00 to 18:00

    const getBlocksForHour = (hour: number) => {
      return blocksForDay.filter(
        b => hour >= b.startHour && hour < b.startHour + b.duration
      );
    };

    const isBlockStart = (block: ScheduleBlock, hour: number) => {
      return block.startHour === hour;
    };

    return (
      <td className="border-r border-b border-slate-200 p-0 overflow-visible">
        <div className="flex flex-col relative overflow-visible">
          {hours.map((hour) => {
            const blocksAtHour = getBlocksForHour(hour);
            const block = blocksAtHour[0];
            const blockStart = block && isBlockStart(block, hour);

            return (
              <HourCell
                key={hour}
                day={day}
                monteur={monteur}
                hour={hour}
                block={block}
                blockStart={blockStart}
                onSelectItem={onSelectItem}
                moveScheduleBlock={moveScheduleBlock}
                addScheduleBlock={addScheduleBlock}
              />
            );
          })}
        </div>
      </td>
    );
  }

  function HourCell({ 
    day, 
    monteur, 
    hour, 
    block, 
    blockStart,
    onSelectItem,
    moveScheduleBlock,
    addScheduleBlock
  }: { 
    day: Date; 
    monteur: any; 
    hour: number;
    block?: ScheduleBlock;
    blockStart: boolean;
    onSelectItem: (item: any, blockId: string) => void;
    moveScheduleBlock: (blockId: string, newMonteur: string, newStartHour: number) => void;
    addScheduleBlock: (monteur: string, hour: number, veloData: any, targetDate?: Date) => void;
  }) {
    const [{ isOver }, drop] = useDrop(() => ({
      accept: [DND_ITEM_TYPE, DND_BLOCK_TYPE],
      drop: (item: any) => {
        if (item.type === 'block') {
          moveScheduleBlock(item.blockId, monteur.name, hour);
        } else {
          addScheduleBlock(monteur.name, hour, item, day);
        }
      },
      collect: (monitor) => ({
        isOver: monitor.isOver(),
      }),
    }), [monteur.name, hour, day]);

    const isToday = day.toDateString() === new Date().toDateString();

    return (
      <div
        ref={drop}
        className={`h-[40px] border-b border-slate-100 flex items-center justify-center relative overflow-visible ${
          isOver ? 'bg-blue-200' : isToday ? 'bg-blue-50' : 'bg-white'
        }`}
      >
        {blockStart && block && (
          <div 
            className="absolute top-0 left-0 right-0 pointer-events-auto"
            style={{ height: `${block.duration * 40}px`, zIndex: 50 }}
          >
            <DraggableBlockMini block={block} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="overflow-x-auto overflow-y-auto max-h-[600px]">
        <div className="flex min-w-[1100px]">
          {/* Colonne des heures */}
          <div className="flex-shrink-0 sticky left-0 z-30 bg-white">
            <div className="border-r-2 border-slate-300">
              {/* Header vide pour aligner avec les monteurs */}
              <div className="h-[72px] bg-gradient-to-r from-slate-100 to-slate-200 border-b-2 border-slate-300 flex items-center justify-center px-2">
                <div className="text-xs text-slate-600 font-bold">HEURES</div>
              </div>
              
              {/* Une section de hauteur pour chaque monteur */}
              {monteurs.map((monteur, idx) => (
                <div key={idx} className="border-b border-slate-200">
                  {Array.from({ length: 12 }, (_, i) => i + 7).map((hour) => (
                    <div 
                      key={hour}
                      className="h-[40px] border-b border-slate-100 flex items-center justify-center px-3 bg-slate-50"
                    >
                      <span className="text-[14px] font-bold" style={{ color: 'oklch(0.21 0.034 264.665)' }}>{hour}h</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Table principale */}
          <div className="flex-1 overflow-visible">
            <table className="w-full border-collapse" style={{ overflow: 'visible' }}>
              <thead>
                <tr className="bg-gradient-to-r from-slate-100 to-slate-200">
                  <th className="border-r border-slate-300 p-3 text-left w-32">
                    <div className="text-xs text-slate-600 font-bold">MONTEURS</div>
                  </th>
                  {weekDays.map((day, idx) => {
                    const isToday = day.toDateString() === new Date().toDateString();
                    return (
                      <th 
                        key={idx} 
                        className={`border-r border-slate-300 p-3 text-center min-w-[120px] ${ 
                          isToday ? 'bg-blue-100' : ''
                        }`}
                      >
                        <div className={`text-xs font-bold ${
                          isToday ? 'text-blue-600' : 'text-slate-600'
                        }`}>
                          {formatDay(day)}
                        </div>
                        <div className={`text-lg font-bold ${
                          isToday ? 'text-blue-700' : 'text-slate-800'
                        }`}>
                          {day.getDate()}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody style={{ overflow: 'visible' }}>
                {monteurs.map((monteur, monteurIdx) => (
                  <tr key={monteurIdx} style={{ overflow: 'visible' }}>
                    <td className="border-r border-slate-300 p-3 bg-gradient-to-r from-slate-50 to-white sticky left-0 z-10">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${monteur.color} flex items-center justify-center shadow-md`}>
                          <span className="text-sm">{monteur.avatar}</span>
                        </div>
                        <div className="text-xs font-bold text-slate-700">{monteur.name}</div>
                      </div>
                    </td>
                    {weekDays.map((day, dayIdx) => (
                      <DayColumn key={dayIdx} day={day} monteur={monteur} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}