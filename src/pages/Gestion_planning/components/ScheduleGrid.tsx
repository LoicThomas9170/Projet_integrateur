import { useDrop, useDrag } from 'react-dnd';
import { User, Wrench, Bike, Coffee, AlertCircle } from 'lucide-react';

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

interface ScheduleGridProps {
  onSelectItem: (item: any, blockId: string) => void;
  scheduleBlocks: ScheduleBlock[];
  addScheduleBlock: (monteur: string, hour: number, veloData: any, targetDate?: Date) => void;
  moveScheduleBlock: (blockId: string, newMonteur: string, newStartHour: number) => void;
  selectedDate: Date;
}

const DND_ITEM_TYPE = 'VELO';
const DND_BLOCK_TYPE = 'SCHEDULE_BLOCK';

function DraggableBlock({ block, onBlockClick }: any) {
  // Les pauses ne doivent pas être draggables vers la liste de commandes
  // mais peuvent toujours être déplacées dans le planning
  const canDragToCommands = block.type !== 'pause';
  
  const [{ isDragging }, drag] = useDrag(() => ({
    type: DND_BLOCK_TYPE,
    item: { blockId: block.id, type: 'block', canDragToCommands },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }), [block.id, canDragToCommands]);

  const TypeIcon = block.icon;
  
  // Déterminer la couleur de bordure selon le type
  const getBorderColor = () => {
    switch (block.type) {
      case 'montage':
        return 'border-indigo-600';
      case 'reparation':
        return 'border-blue-600';
      case 'pause':
        return 'border-amber-600';
      case 'urgent':
        return 'border-red-600';
      default:
        return 'border-slate-600';
    }
  };

  return (
    <div
      ref={drag}
      className={`absolute top-1 left-1 bottom-1 cursor-move rounded hover:opacity-90 transition-opacity overflow-hidden ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
      style={{
        width: `calc(${block.duration * 100}% - 0.25rem)`,
        zIndex: 50,
        backgroundColor: block.color,
      }}
      onClick={() => onBlockClick(block)}
    >
      <div className="h-full flex items-center px-2 py-1">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 mb-0.5">
            <TypeIcon className="w-4 h-4 text-white flex-shrink-0" />
            <span className="text-sm font-bold text-white truncate">
              {block.type === 'pause' ? 'Pause' : block.commande}
            </span>
          </div>
          <div className="text-xs text-white/90">
            {block.startHour}:00 - {block.startHour + block.duration}:00
          </div>
        </div>
      </div>
    </div>
  );
}

function ScheduleCell({ monteur, hour, block, isBlockStart, onBlockClick, onDrop, onBlockMove }: any) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: [DND_ITEM_TYPE, DND_BLOCK_TYPE],
    drop: (item: any) => {
      if (item.type === 'block') {
        onBlockMove(item.blockId, monteur, hour);
      } else {
        onDrop(monteur, hour, item);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <td
      ref={drop}
      className={`bg-white p-0 relative h-28 border-r border-b border-slate-100 overflow-visible ${
        isOver ? 'bg-blue-100' : ''
      }`}
    >
      {isBlockStart && block && (
        <DraggableBlock block={block} onBlockClick={onBlockClick} />
      )}
    </td>
  );
}

export function ScheduleGrid({ onSelectItem, scheduleBlocks, addScheduleBlock, moveScheduleBlock, selectedDate }: ScheduleGridProps) {
  const monteurs = [
    { name: 'MARC', avatar: '👷', color: 'from-blue-500 to-cyan-500' },
    { name: 'SARAH', avatar: '👷', color: 'from-purple-500 to-pink-500' },
    { name: 'LUC', avatar: '👷', color: 'from-orange-500 to-red-500' },
  ];
  const hours = Array.from({ length: 12 }, (_, i) => i + 7); // 7:00 to 18:00

  const handleBlockClick = (block: ScheduleBlock) => {
    onSelectItem({
      commande: block.commande || 'N/A',
      modele: block.modele || 'N/A',
      heures: `${block.duration}h (${block.startHour}:00-${block.startHour + block.duration}:00)`,
      type: block.type,
      monteur: block.monteur,
      color: block.color, // Passer la couleur du bloc
    }, block.id);
  };

  const handleDrop = (monteur: string, hour: number, veloData: any) => {
    addScheduleBlock(monteur, hour, veloData, selectedDate);
  };

  const handleBlockMove = (blockId: string, monteur: string, hour: number) => {
    moveScheduleBlock(blockId, monteur, hour);
  };

  const getBlocksForCell = (monteurName: string, hour: number) => {
    // Formater la date sans conversion UTC pour éviter les décalages
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const day = String(selectedDate.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    
    return scheduleBlocks.filter(
      (b) => b.date === dateStr && b.monteur === monteurName && hour >= b.startHour && hour < b.startHour + b.duration
    );
  };

  const getIconForBlock = (block: ScheduleBlock) => {
    switch (block.type) {
      case 'montage':
        return Bike;
      case 'reparation':
        return Wrench;
      case 'pause':
        return Coffee;
      case 'urgent':
        return AlertCircle;
      default:
        return Bike;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden">
      <div className="overflow-auto">
        <table className="w-full border-collapse" style={{ overflow: 'visible' }}>
          <thead>
            <tr>
              <th className="bg-slate-50 p-4 sticky left-0 z-20 min-w-[140px] border-b-2 border-r border-slate-300">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <User className="w-4 h-4" />
                  MONTEUR
                </div>
              </th>
              {hours.map((hour) => (
                <th key={hour} className="bg-slate-50 min-w-[80px] border-b-2 border-r border-slate-300" style={{ padding: '12px 0px' }}>
                  <div className="text-center font-bold text-[14px]" style={{ color: 'oklch(0.21 0.034 264.665)' }}>
                    {hour}h
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody style={{ overflow: 'visible' }}>
            {monteurs.map((monteur, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-slate-50/50 transition-colors" style={{ overflow: 'visible' }}>
                <td className="bg-white sticky left-0 z-10 p-0 border-r-2 border-slate-200">
                  <div className="flex flex-col items-center justify-center h-28 gap-2 p-3">
                    <div className={`w-12 h-12 rounded bg-slate-600 flex items-center justify-center text-xl`}>
                      {monteur.avatar}
                    </div>
                    <div className="font-semibold text-sm text-slate-700">{monteur.name}</div>
                  </div>
                </td>
                {hours.map((hour) => {
                  const blocks = getBlocksForCell(monteur.name, hour);
                  const block = blocks[0];
                  const isBlockStart = block && block.startHour === hour;

                  // Add icon to block if it doesn't have one
                  if (block && !block.icon) {
                    block.icon = getIconForBlock(block);
                  }

                  return (
                    <ScheduleCell
                      key={hour}
                      monteur={monteur.name}
                      hour={hour}
                      block={block}
                      isBlockStart={isBlockStart}
                      onBlockClick={handleBlockClick}
                      onDrop={handleDrop}
                      onBlockMove={handleBlockMove}
                    />
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}