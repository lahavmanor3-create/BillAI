import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { GripVertical, LayoutDashboard } from 'lucide-react';
import { toast } from 'sonner';
import { checkDashboardCustomization } from '@/components/achievements/achievementChecker';

interface Widget {
  id: string;
  enabled: boolean;
  order: number;
}

interface AvailableWidget {
  id: string;
  name: string;
  description: string;
}

const AVAILABLE_WIDGETS: AvailableWidget[] = [
  { id: 'bills-list', name: 'Bills List', description: 'View and manage all your bills' },
  { id: 'savings-alerts', name: 'Savings Alerts', description: 'Important notifications about potential savings' },
  { id: 'stats', name: 'Dashboard Stats', description: 'Overview of your bills and savings' },
  { id: 'upcoming-bills', name: 'Upcoming Bills', description: 'Bills due soon' },
  { id: 'bill-health', name: 'Bill Health Score', description: 'Overall health of your bills' },
  { id: 'goals', name: 'Goals Tracker', description: 'Track your savings goals' },
  { id: 'negotiation-history', name: 'Negotiation History', description: 'Past negotiation attempts' },
  { id: 'bank-accounts', name: 'Bank Accounts', description: 'Manage payment methods' }
];

export default function DashboardConfigManager() {
  const queryClient = useQueryClient();
  const [localWidgets, setLocalWidgets] = useState<Widget[]>([]);

  const { data: configs = [] } = useQuery({
    queryKey: ['dashboardConfig'],
    queryFn: () => base44.entities.DashboardConfig.list()
  });

  const config = configs[0];

  useEffect(() => {
    if (config?.widgets) {
      setLocalWidgets(config.widgets);
    } else {
      // Set default widgets
      setLocalWidgets(AVAILABLE_WIDGETS.map((w, idx) => ({
        id: w.id,
        enabled: true,
        order: idx
      })));
    }
  }, [config]);

  const saveMutation = useMutation({
    mutationFn: async (widgets: Widget[]) => {
      if (config?.id) {
        return base44.entities.DashboardConfig.update(config.id, { widgets });
      } else {
        return base44.entities.DashboardConfig.create({ widgets });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dashboardConfig'] });
      toast.success('Dashboard layout saved');
    }
  });

  const handleToggleWidget = (widgetId: string) => {
    const updated = localWidgets.map(w =>
      w.id === widgetId ? { ...w, enabled: !w.enabled } : w
    );
    setLocalWidgets(updated);
  };

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(localWidgets);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update order property
    const updated = items.map((item, index) => ({ ...item, order: index }));
    setLocalWidgets(updated);
  };

  const handleSave = async () => {
    saveMutation.mutate(localWidgets);
    await checkDashboardCustomization();
  };

  const handleResetToDefault = () => {
    const defaultWidgets = AVAILABLE_WIDGETS.map((w, idx) => ({
      id: w.id,
      enabled: true,
      order: idx
    }));
    setLocalWidgets(defaultWidgets);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LayoutDashboard className="w-5 h-5" />
          Customize Dashboard
        </CardTitle>
        <CardDescription>
          Choose which widgets to display and arrange them in your preferred order
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="widgets">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="space-y-2"
              >
                {localWidgets.map((widget, index) => {
                  const widgetInfo = AVAILABLE_WIDGETS.find(w => w.id === widget.id);
                  if (!widgetInfo) return null;

                  return (
                    <Draggable key={widget.id} draggableId={widget.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`flex items-center gap-3 p-4 bg-white border rounded-lg ${
                            snapshot.isDragging ? 'shadow-lg' : ''
                          }`}
                        >
                          <div {...provided.dragHandleProps}>
                            <GripVertical className="w-5 h-5 text-slate-400 cursor-grab" />
                          </div>
                          <div className="flex-1">
                            <Label className="text-sm font-medium">{widgetInfo.name}</Label>
                            <p className="text-xs text-slate-500">{widgetInfo.description}</p>
                          </div>
                          <Switch
                            checked={widget.enabled}
                            onCheckedChange={() => handleToggleWidget(widget.id)}
                          />
                        </div>
                      )}
                    </Draggable>
                  );
                })}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        <div className="flex gap-3 pt-4 border-t">
          <Button onClick={handleSave} className="flex-1">
            Save Layout
          </Button>
          <Button onClick={handleResetToDefault} variant="outline">
            Reset to Default
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
